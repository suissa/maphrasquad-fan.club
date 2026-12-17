/**
 * Pagina /analytics/ — painel interativo e animado de crescimento do canal
 * oficial @MaphraMusic no YouTube (inscritos por mes + views mensais por video
 * desde o lancamento de cada cover), em Portugues (PT-BR) e Ingles (EN).
 *
 * Todos os numeros vem do snapshot real em `/api/analytics/maphra` (fallback
 * `/data/maphra-analytics.json` no prerender/estatico). Zero dados inventados.
 */
import { useEffect, useMemo, useRef, useState, type ReactElement } from 'react';
import gsap from 'gsap';
import { PageLoader } from '../components/PageLoader.js';
import { loadAnalytics } from '../features/analytics.js';
import { useLang } from '../lib/i18n.js';
import type {
  AnalyticsVideoSeries,
  MaphraAnalyticsSnapshot,
  MonthlyChannelPoint,
} from '../types/analytics.js';

export interface AnalyticsPageProps {
  readonly initial?: MaphraAnalyticsSnapshot | null | undefined;
}

type SubChartMode = 'cumulative' | 'delta';
type VideoAxisMode = 'calendar' | 'since-launch';
type VideoMetricMode = 'cumulative' | 'delta';
type RankingMetric = 'views' | 'avgMonthly' | 'likes';

const SERIES_COLORS: readonly string[] = [
  '#f5f5f7',
  '#c9a7ff',
  '#7ee8fa',
  '#ff8fb1',
  '#a5f3c4',
  '#ffd685',
  '#9eb8ff',
  '#f4a261',
  '#d8b4fe',
  '#94a3b8',
];

const COPY = {
  pt: {
    kicker: 'Dados reais do YouTube',
    title: 'Analytics @MaphraMusic',
    lead: 'Evolução mensal real de inscritos e visualizações de cada cover desde o mês de lançamento.',
    openChannel: 'Abrir @MaphraMusic',
    liveBadge: 'Atualização diária',
    loading: 'Carregando analytics do canal…',
    error: 'Não foi possível carregar os dados de analytics agora.',
    kpiSubscribers: 'Inscritos',
    kpiViews: 'Visualizações totais',
    kpiLikes: 'Curtidas totais',
    kpiVideos: 'Vídeos oficiais',
    kpiAvgPerVideo: 'Média por vídeo',
    kpiSince: 'desde',
    kpiGrowthFrom: 'de',
    kpiLikesRatio: 'taxa de curtidas',
    subTitle: 'Crescimento de inscritos por mês',
    subSubtitle: 'Trajetória real de seguidores do canal @MaphraMusic a partir de snapshots arquivados e coleta diária.',
    modeCumulative: 'Acumulado',
    modeDelta: 'Ganho mensal (Δ)',
    videosTitle: 'Visualizações por vídeo mês a mês',
    videosSubtitle: 'Compare o desempenho de cada cover no calendário real ou alinhado pelo mês de lançamento (M0, M+1, M+2…).',
    axisCalendar: 'Calendário',
    axisSinceLaunch: 'Desde o lançamento',
    selectTop5: 'Top 5',
    selectAll: 'Todos (10)',
    rankingTitle: 'Ritmo mensal e ranking dos covers',
    rankingSubtitle: 'Clique em qualquer cover para isolar sua curva no gráfico mensal acima.',
    rankViews: 'Total de views',
    rankAvgMonthly: 'Média / mês',
    rankLikes: 'Curtidas',
    colRank: '#',
    colCover: 'Cover',
    colBar: 'Proporção',
    colTotal: 'Métrica',
    ofTotal: 'do total',
    ofLeader: 'do líder',
    monthPrefix: 'M+',
    launchMonthLabel: 'M0 (lançamento)',
    videosLive: 'vídeos no ar',
    monthlyGain: 'Ganho no período',
    launchedIn: 'Lançado em',
    monthsUnit: 'meses',
    monthUnit: 'mês',
    perMonth: '/ mês',
    sourceNote: 'Fontes: snapshots históricos reais do @MaphraMusic no Wayback Machine (out/2025–out/2026) combinados com coleta diária do YouTube. Outubro/2026 possui contagem arquivada de inscritos sem quebra por vídeo.',
    updatedAt: 'Última atualização:',
    noSelection: 'Selecione ao menos um vídeo acima para visualizar a curva.',
  },
  en: {
    kicker: 'Real YouTube Data',
    title: '@MaphraMusic Analytics',
    lead: 'Real monthly subscriber growth and per-video view trajectories since each cover launched.',
    openChannel: 'Open @MaphraMusic',
    liveBadge: 'Daily sync',
    loading: 'Loading channel analytics…',
    error: 'Could not load channel analytics right now.',
    kpiSubscribers: 'Subscribers',
    kpiViews: 'Total views',
    kpiLikes: 'Total likes',
    kpiVideos: 'Official videos',
    kpiAvgPerVideo: 'Avg per video',
    kpiSince: 'since',
    kpiGrowthFrom: 'from',
    kpiLikesRatio: 'like rate',
    subTitle: 'Monthly subscriber growth',
    subSubtitle: 'Real @MaphraMusic follower trajectory from archived historical snapshots and daily YouTube sync.',
    modeCumulative: 'Cumulative',
    modeDelta: 'Monthly gain (Δ)',
    videosTitle: 'Video views month by month',
    videosSubtitle: 'Compare every cover on the real calendar or aligned from each video’s launch month (M0, M+1, M+2…).',
    axisCalendar: 'Calendar',
    axisSinceLaunch: 'Since launch',
    selectTop5: 'Top 5',
    selectAll: 'All (10)',
    rankingTitle: 'Monthly velocity & cover ranking',
    rankingSubtitle: 'Click any cover to isolate its trajectory in the monthly chart above.',
    rankViews: 'Total views',
    rankAvgMonthly: 'Avg / month',
    rankLikes: 'Likes',
    colRank: '#',
    colCover: 'Cover',
    colBar: 'Share bar',
    colTotal: 'Metric',
    ofTotal: 'of total',
    ofLeader: 'of #1',
    monthPrefix: 'M+',
    launchMonthLabel: 'M0 (launch)',
    videosLive: 'videos live',
    monthlyGain: 'Period gain',
    launchedIn: 'Launched',
    monthsUnit: 'months',
    monthUnit: 'month',
    perMonth: '/ mo',
    sourceNote: 'Sources: real archived @MaphraMusic snapshots from Wayback Machine (Oct 2025–Oct 2026) merged with daily YouTube sync. Oct 2026 has archived subscribers without per-video view breakdown.',
    updatedAt: 'Last updated:',
    noSelection: 'Select at least one video above to inspect its curve.',
  },
} as const;

function formatCompact(value: number, lang: 'pt' | 'en'): string {
  return new Intl.NumberFormat(lang === 'pt' ? 'pt-BR' : 'en-US', {
    notation: 'compact',
    maximumFractionDigits: value >= 1_000_000 ? 2 : 1,
  }).format(value);
}

function formatFull(value: number, lang: 'pt' | 'en'): string {
  return new Intl.NumberFormat(lang === 'pt' ? 'pt-BR' : 'en-US').format(Math.round(value));
}

function formatMonthLabel(monthKey: string, lang: 'pt' | 'en'): string {
  const [year, month] = monthKey.split('-').map(Number);
  if (!year || !month) return monthKey;
  const date = new Date(Date.UTC(year, month - 1, 15));
  return new Intl.DateTimeFormat(lang === 'pt' ? 'pt-BR' : 'en-US', {
    month: 'short',
    year: '2-digit',
    timeZone: 'UTC',
  })
    .format(date)
    .replace('.', '');
}

function formatFullDate(iso: string, lang: 'pt' | 'en'): string {
  const d = new Date(iso.length === 10 ? `${iso}T12:00:00Z` : iso);
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat(lang === 'pt' ? 'pt-BR' : 'en-US', {
    dateStyle: 'medium',
    timeZone: 'UTC',
  }).format(d);
}

function buildSmoothPath(points: ReadonlyArray<{ x: number; y: number }>): string {
  if (points.length === 0) return '';
  if (points.length === 1) return `M ${points[0]!.x.toFixed(1)} ${points[0]!.y.toFixed(1)}`;
  let d = `M ${points[0]!.x.toFixed(1)} ${points[0]!.y.toFixed(1)}`;
  for (let i = 1; i < points.length; i += 1) {
    const prev = points[i - 1]!;
    const curr = points[i]!;
    const cx = ((prev.x + curr.x) / 2).toFixed(1);
    d += ` C ${cx} ${prev.y.toFixed(1)}, ${cx} ${curr.y.toFixed(1)}, ${curr.x.toFixed(1)} ${curr.y.toFixed(1)}`;
  }
  return d;
}

export function AnalyticsPage({ initial }: AnalyticsPageProps): ReactElement {
  const lang = useLang();
  const copy = COPY[lang];

  const [snapshot, setSnapshot] = useState<MaphraAnalyticsSnapshot | null>(initial ?? null);
  const [loading, setLoading] = useState(initial === undefined || initial === null);
  const [failed, setFailed] = useState(false);

  // Interactive chart states
  const [subMode, setSubMode] = useState<SubChartMode>('cumulative');
  const [hoverSubIdx, setHoverSubIdx] = useState<number | null>(null);

  const [videoAxis, setVideoAxis] = useState<VideoAxisMode>('calendar');
  const [videoMetric, setVideoMetric] = useState<VideoMetricMode>('cumulative');
  const [selectedIds, setSelectedIds] = useState<readonly string[]>(() => {
    const vids = initial?.videos ?? [];
    return [...vids]
      .sort((a, b) => b.currentViews - a.currentViews)
      .slice(0, 5)
      .map((v) => v.id);
  });
  const [hoverVideoSlot, setHoverVideoSlot] = useState<number | null>(null);

  const [rankingMetric, setRankingMetric] = useState<RankingMetric>('views');

  const rootRef = useRef<HTMLElement | null>(null);
  const subChartRef = useRef<SVGSVGElement | null>(null);
  const videoChartRef = useRef<SVGSVGElement | null>(null);
  const barsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let alive = true;
    void loadAnalytics().then((data) => {
      if (!alive) return;
      if (data !== null) {
        setSnapshot(data);
        setSelectedIds((prev) =>
          prev.length > 0
            ? prev
            : [...data.videos]
                .sort((a, b) => b.currentViews - a.currentViews)
                .slice(0, 5)
                .map((v) => v.id),
        );
        setFailed(false);
      } else if (initial === undefined || initial === null) {
        setFailed(true);
      }
      setLoading(false);
    });
    return () => {
      alive = false;
    };
  }, [initial]);

  const videosByViews = useMemo(() => {
    if (!snapshot) return [];
    return [...snapshot.videos].sort((a, b) => b.currentViews - a.currentViews);
  }, [snapshot]);

  const colorById = useMemo(() => {
    const map = new Map<string, string>();
    videosByViews.forEach((v, idx) => {
      map.set(v.id, SERIES_COLORS[idx % SERIES_COLORS.length]!);
    });
    return map;
  }, [videosByViews]);

  const subPoints = useMemo(() => {
    if (!snapshot) return [];
    return snapshot.monthlyChannel.filter((m): m is MonthlyChannelPoint & { subscribers: number } => m.subscribers !== null);
  }, [snapshot]);

  // GSAP entrance animation for KPI cards
  useEffect(() => {
    if (!snapshot || !rootRef.current) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.analytics-kpi',
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.55, stagger: 0.07, ease: 'power3.out', clearProps: 'transform' },
      );
    }, rootRef);
    return () => ctx.revert();
  }, [snapshot]);

  // GSAP draw animation on subscriber chart mode change
  useEffect(() => {
    if (!subChartRef.current) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const svg = subChartRef.current;
    const line = svg.querySelector<SVGPathElement>('[data-anim-line]');
    if (line) {
      const len = line.getTotalLength();
      gsap.fromTo(
        line,
        { strokeDasharray: len, strokeDashoffset: len },
        { strokeDashoffset: 0, duration: 0.9, ease: 'power2.out' },
      );
    }
    const bars = svg.querySelectorAll<SVGRectElement>('[data-anim-bar]');
    if (bars.length > 0) {
      gsap.fromTo(
        bars,
        { scaleY: 0, transformOrigin: 'bottom center' },
        { scaleY: 1, duration: 0.55, stagger: 0.04, ease: 'power3.out' },
      );
    }
  }, [subMode, snapshot]);

  // GSAP draw animation on video chart change
  useEffect(() => {
    if (!videoChartRef.current) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lines = videoChartRef.current.querySelectorAll<SVGPathElement>('[data-video-line]');
    lines.forEach((line, idx) => {
      const len = line.getTotalLength();
      gsap.fromTo(
        line,
        { strokeDasharray: len, strokeDashoffset: len },
        { strokeDashoffset: 0, duration: 0.75, delay: idx * 0.04, ease: 'power2.out' },
      );
    });
  }, [videoAxis, videoMetric, selectedIds, snapshot]);

  // GSAP animation on ranking bars
  useEffect(() => {
    if (!barsRef.current) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const fills = barsRef.current.querySelectorAll<HTMLDivElement>('.analytics-bar-fill');
    gsap.fromTo(
      fills,
      { scaleX: 0 },
      { scaleX: 1, duration: 0.65, stagger: 0.04, ease: 'power3.out' },
    );
  }, [rankingMetric, snapshot]);

  if (loading && snapshot === null) {
    return (
      <section className="analytics-page" data-analytics-page>
        <p className="lead">{copy.loading}</p>
        <PageLoader />
      </section>
    );
  }

  if (snapshot === null) {
    return (
      <section className="analytics-page" data-analytics-page>
        <header className="analytics-head">
          <div>
            <p className="analytics-kicker">{copy.kicker}</p>
            <h1>{copy.title}</h1>
          </div>
        </header>
        <p className="error" role="alert">
          {failed ? copy.error : copy.error}
        </p>
      </section>
    );
  }

  // ---------- KPI derived numbers ----------
  const firstSub = subPoints[0]?.subscribers ?? 0;
  const avgPerVideo = snapshot.channel.videoCount > 0 ? Math.round(snapshot.channel.totalViews / snapshot.channel.videoCount) : 0;
  const likeRate =
    snapshot.channel.totalViews > 0
      ? ((snapshot.channel.totalLikes / snapshot.channel.totalViews) * 100).toFixed(2)
      : '0.00';

  // ---------- Chart 1: Subscribers SVG geometry ----------
  const W = 880;
  const H = 300;
  const PAD = { top: 24, right: 24, bottom: 38, left: 62 };
  const plotW = W - PAD.left - PAD.right;
  const plotH = H - PAD.top - PAD.bottom;

  const subValues = subPoints.map((p) => (subMode === 'cumulative' ? p.subscribers : Math.max(0, p.subscribersDelta ?? 0)));
  const subMax = Math.max(1, ...subValues) * 1.1;
  const subCoords = subPoints.map((p, i) => {
    const x = PAD.left + (subPoints.length > 1 ? (i / (subPoints.length - 1)) * plotW : plotW / 2);
    const val = subValues[i] ?? 0;
    const y = PAD.top + plotH - (val / subMax) * plotH;
    return { x, y, val, point: p };
  });
  const subLinePath = buildSmoothPath(subCoords);
  const subAreaPath =
    subCoords.length > 1
      ? `${subLinePath} L ${subCoords[subCoords.length - 1]!.x.toFixed(1)} ${(PAD.top + plotH).toFixed(1)} L ${subCoords[0]!.x.toFixed(1)} ${(PAD.top + plotH).toFixed(1)} Z`
      : '';
  const activeSub = hoverSubIdx !== null ? subCoords[hoverSubIdx] ?? null : null;

  // ---------- Chart 2: Video Views per Month Since Launch ----------
  const selectedVideos: readonly AnalyticsVideoSeries[] = videosByViews.filter((v) => selectedIds.includes(v.id));

  // Build X slots depending on axis mode
  const calendarMonths = snapshot.monthlyChannel
    .filter((m) => Object.keys(m.videos).length > 0)
    .map((m) => m.month);

  const maxMonthsSinceLaunch = Math.max(
    1,
    ...selectedVideos.flatMap((v) => v.monthly.map((pt) => pt.monthsSinceLaunch)),
  );
  const sinceLaunchSlots = Array.from({ length: maxMonthsSinceLaunch + 1 }, (_, i) => i);

  const xSlots: readonly (string | number)[] = videoAxis === 'calendar' ? calendarMonths : sinceLaunchSlots;

  const videoSeriesCoords = selectedVideos.map((video) => {
    const color = colorById.get(video.id) ?? '#f5f5f7';
    const byKey = new Map<string | number, { val: number; views: number; gain: number | null; month: string; date: string; msl: number }>();
    for (const pt of video.monthly) {
      const key = videoAxis === 'calendar' ? pt.month : pt.monthsSinceLaunch;
      const val = videoMetric === 'cumulative' ? pt.views : Math.max(0, pt.monthlyGain ?? 0);
      byKey.set(key, { val, views: pt.views, gain: pt.monthlyGain, month: pt.month, date: pt.date, msl: pt.monthsSinceLaunch });
    }
    return { video, color, byKey };
  });

  const videoMax =
    Math.max(
      1,
      ...videoSeriesCoords.flatMap((s) => [...s.byKey.values()].map((pt) => pt.val)),
    ) * 1.1;

  const slotToX = (idx: number): number =>
    PAD.left + (xSlots.length > 1 ? (idx / (xSlots.length - 1)) * plotW : plotW / 2);
  const valToY = (val: number): number => PAD.top + plotH - (val / videoMax) * plotH;

  const videoPaths = videoSeriesCoords.map((series) => {
    const pts: Array<{ x: number; y: number; slotIdx: number; val: number; views: number; gain: number | null; month: string }> = [];
    xSlots.forEach((slot, slotIdx) => {
      const hit = series.byKey.get(slot);
      if (hit) {
        pts.push({
          x: slotToX(slotIdx),
          y: valToY(hit.val),
          slotIdx,
          val: hit.val,
          views: hit.views,
          gain: hit.gain,
          month: hit.month,
        });
      }
    });
    return {
      ...series,
      pts,
      path: buildSmoothPath(pts),
    };
  });

  // Active tooltip data for Chart 2
  const activeSlotKey = hoverVideoSlot !== null ? xSlots[hoverVideoSlot] : undefined;
  const activeSlotRows =
    activeSlotKey !== undefined
      ? videoSeriesCoords
          .map((s) => {
            const hit = s.byKey.get(activeSlotKey);
            return hit ? { video: s.video, color: s.color, ...hit } : null;
          })
          .filter((r): r is NonNullable<typeof r> => r !== null)
          .sort((a, b) => b.val - a.val)
      : [];

  // ---------- Chart 3: Ranking bars ----------
  const rankedVideos = [...snapshot.videos].sort((a, b) => {
    if (rankingMetric === 'views') return b.currentViews - a.currentViews;
    if (rankingMetric === 'avgMonthly') return b.avgMonthlyViews - a.avgMonthlyViews;
    return (b.currentLikes ?? 0) - (a.currentLikes ?? 0);
  });
  const rankMax = Math.max(
    1,
    ...rankedVideos.map((v) =>
      rankingMetric === 'views' ? v.currentViews : rankingMetric === 'avgMonthly' ? v.avgMonthlyViews : v.currentLikes ?? 0,
    ),
  );

  const rankTotal = rankedVideos.reduce(
    (sum, v) =>
      sum +
      (rankingMetric === 'views'
        ? v.currentViews
        : rankingMetric === 'avgMonthly'
          ? v.avgMonthlyViews
          : v.currentLikes ?? 0),
    0,
  );

  const toggleVideo = (id: string): void => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const isolateVideo = (id: string): void => {
    setSelectedIds((prev) => (prev.length === 1 && prev[0] === id ? videosByViews.slice(0, 5).map((v) => v.id) : [id]));
  };

  return (
    <section className="analytics-page" data-analytics-page ref={rootRef}>
      <header className="analytics-head">
        <div>
          <p className="analytics-kicker">{copy.kicker}</p>
          <h1>{copy.title}</h1>
          <p className="lead">{copy.lead}</p>
        </div>
        <div className="analytics-head__actions">
          <span className="analytics-badge">
            <span className="analytics-badge__dot" aria-hidden="true" />
            {copy.liveBadge}
          </span>
          <a className="analytics-cta" href={snapshot.channel.url} target="_blank" rel="noopener noreferrer">
            <span>{copy.openChannel}</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </header>

      {/* KPI Strip */}
      <div className="analytics-kpis">
        <article className="analytics-kpi">
          <span className="analytics-kpi__label">{copy.kpiSubscribers}</span>
          <strong className="analytics-kpi__value">{formatCompact(snapshot.channel.subscribers, lang)}</strong>
          <span className="analytics-kpi__sub">
            {copy.kpiGrowthFrom} {formatCompact(firstSub, lang)} ({formatMonthLabel(subPoints[0]?.month ?? '2025-10', lang)})
          </span>
        </article>
        <article className="analytics-kpi">
          <span className="analytics-kpi__label">{copy.kpiViews}</span>
          <strong className="analytics-kpi__value">{formatCompact(snapshot.channel.totalViews, lang)}</strong>
          <span className="analytics-kpi__sub">{formatFull(snapshot.channel.totalViews, lang)}</span>
        </article>
        <article className="analytics-kpi">
          <span className="analytics-kpi__label">{copy.kpiLikes}</span>
          <strong className="analytics-kpi__value">{formatCompact(snapshot.channel.totalLikes, lang)}</strong>
          <span className="analytics-kpi__sub">
            {likeRate}% {copy.kpiLikesRatio}
          </span>
        </article>
        <article className="analytics-kpi">
          <span className="analytics-kpi__label">{copy.kpiVideos}</span>
          <strong className="analytics-kpi__value">{snapshot.channel.videoCount}</strong>
          <span className="analytics-kpi__sub">
            {copy.kpiSince} {formatFullDate(snapshot.channel.joinedAt, lang)}
          </span>
        </article>
        <article className="analytics-kpi">
          <span className="analytics-kpi__label">{copy.kpiAvgPerVideo}</span>
          <strong className="analytics-kpi__value">{formatCompact(avgPerVideo, lang)}</strong>
          <span className="analytics-kpi__sub">{formatFull(avgPerVideo, lang)}</span>
        </article>
      </div>

      {/* Chart 1: Subscribers */}
      <article className="analytics-panel" data-subscribers-chart>
        <div className="analytics-panel__head">
          <div>
            <h2 className="analytics-panel__title">{copy.subTitle}</h2>
            <p className="analytics-panel__sub">{copy.subSubtitle}</p>
          </div>
          <div className="analytics-controls">
            <div className="analytics-toggle" role="group" aria-label={copy.subTitle}>
              <button
                type="button"
                aria-pressed={subMode === 'cumulative'}
                onClick={() => setSubMode('cumulative')}
              >
                {copy.modeCumulative}
              </button>
              <button
                type="button"
                aria-pressed={subMode === 'delta'}
                onClick={() => setSubMode('delta')}
              >
                {copy.modeDelta}
              </button>
            </div>
          </div>
        </div>

        <div className="analytics-chart-wrap" onMouseLeave={() => setHoverSubIdx(null)}>
          <svg
            ref={subChartRef}
            className="analytics-svg"
            viewBox={`0 0 ${W} ${H}`}
            role="img"
            aria-label={copy.subTitle}
          >
            <defs>
              <linearGradient id="maphra-sub-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="rgb(var(--a1, 238, 238, 242))" stopOpacity="0.34" />
                <stop offset="100%" stopColor="rgb(var(--a1, 238, 238, 242))" stopOpacity="0.01" />
              </linearGradient>
            </defs>

            {/* Horizontal gridlines */}
            {[0, 0.25, 0.5, 0.75, 1].map((frac) => {
              const y = PAD.top + plotH * (1 - frac);
              const val = subMax * frac;
              return (
                <g key={frac}>
                  <line x1={PAD.left} x2={W - PAD.right} y1={y} y2={y} className="analytics-grid-line" />
                  <text x={PAD.left - 10} y={y + 4} textAnchor="end" className="analytics-axis-label">
                    {formatCompact(val, lang)}
                  </text>
                </g>
              );
            })}

            {/* X axis labels */}
            {subCoords.map((c, idx) => (
              <text
                key={c.point.month}
                x={c.x}
                y={H - 12}
                textAnchor="middle"
                className="analytics-axis-label"
              >
                {idx % 2 === 0 || idx === subCoords.length - 1 ? formatMonthLabel(c.point.month, lang) : ''}
              </text>
            ))}

            {/* Cumulative Area + Line OR Delta Bars */}
            {subMode === 'cumulative' ? (
              <>
                <path d={subAreaPath} fill="url(#maphra-sub-grad)" />
                <path
                  data-anim-line
                  d={subLinePath}
                  fill="none"
                  stroke="rgb(var(--a1, 238, 238, 242))"
                  strokeWidth={2.6}
                  strokeLinecap="round"
                />
                {subCoords.map((c, idx) => (
                  <circle
                    key={c.point.month}
                    cx={c.x}
                    cy={c.y}
                    r={hoverSubIdx === idx ? 6.5 : 3.8}
                    fill={hoverSubIdx === idx ? '#ffffff' : 'rgb(var(--a1, 238, 238, 242))'}
                    stroke="#0c0c0f"
                    strokeWidth={2}
                  />
                ))}
              </>
            ) : (
              subCoords.map((c, idx) => {
                const barW = Math.max(16, Math.min(44, plotW / subCoords.length - 10));
                const barH = Math.max(2, PAD.top + plotH - c.y);
                return (
                  <rect
                    key={c.point.month}
                    data-anim-bar
                    x={c.x - barW / 2}
                    y={c.y}
                    width={barW}
                    height={barH}
                    rx={5}
                    fill={
                      hoverSubIdx === idx
                        ? '#ffffff'
                        : 'rgba(var(--a1, 238, 238, 242), 0.72)'
                    }
                  />
                );
              })
            )}

            {/* Hover crosshair */}
            {activeSub && (
              <line
                x1={activeSub.x}
                x2={activeSub.x}
                y1={PAD.top}
                y2={PAD.top + plotH}
                className="analytics-crosshair"
              />
            )}

            {/* Invisible interactive hit columns */}
            {subCoords.map((c, idx) => {
              const colW = plotW / Math.max(1, subCoords.length - 1);
              return (
                <rect
                  key={`hit-${c.point.month}`}
                  x={c.x - colW / 2}
                  y={PAD.top}
                  width={colW}
                  height={plotH}
                  fill="transparent"
                  style={{ cursor: 'crosshair' }}
                  onMouseEnter={() => setHoverSubIdx(idx)}
                  onClick={() => setHoverSubIdx(idx)}
                />
              );
            })}
          </svg>

          {activeSub && (
            <div
              className="analytics-tooltip"
              style={{
                left: activeSub.x > W * 0.62 ? undefined : `${Math.min(70, (activeSub.x / W) * 100 + 2)}%`,
                right: activeSub.x > W * 0.62 ? `${Math.min(70, ((W - activeSub.x) / W) * 100 + 2)}%` : undefined,
              }}
            >
              <div className="analytics-tooltip__title">
                <span>{formatMonthLabel(activeSub.point.month, lang)}</span>
                <span>{formatFullDate(activeSub.point.date, lang)}</span>
              </div>
              <div className="analytics-tooltip__row">
                <span className="analytics-tooltip__name">{copy.kpiSubscribers}</span>
                <span className="analytics-tooltip__val">{formatFull(activeSub.point.subscribers, lang)}</span>
              </div>
              {activeSub.point.subscribersDelta !== null && (
                <div className="analytics-tooltip__row">
                  <span className="analytics-tooltip__name">{copy.monthlyGain}</span>
                  <span className="analytics-tooltip__val">
                    +{formatFull(activeSub.point.subscribersDelta, lang)}
                  </span>
                </div>
              )}
              {activeSub.point.videoCount > 0 && (
                <div className="analytics-tooltip__row">
                  <span className="analytics-tooltip__name">{copy.videosLive}</span>
                  <span className="analytics-tooltip__val">{activeSub.point.videoCount}</span>
                </div>
              )}
            </div>
          )}
        </div>
      </article>

      {/* Chart 2: Video Views per Month Since Launch */}
      <article className="analytics-panel" data-videos-chart>
        <div className="analytics-panel__head">
          <div>
            <h2 className="analytics-panel__title">{copy.videosTitle}</h2>
            <p className="analytics-panel__sub">{copy.videosSubtitle}</p>
          </div>
          <div className="analytics-controls">
            <div className="analytics-toggle" role="group" aria-label="Axis">
              <button
                type="button"
                aria-pressed={videoAxis === 'calendar'}
                onClick={() => {
                  setVideoAxis('calendar');
                  setHoverVideoSlot(null);
                }}
              >
                {copy.axisCalendar}
              </button>
              <button
                type="button"
                aria-pressed={videoAxis === 'since-launch'}
                onClick={() => {
                  setVideoAxis('since-launch');
                  setHoverVideoSlot(null);
                }}
              >
                {copy.axisSinceLaunch}
              </button>
            </div>
            <div className="analytics-toggle" role="group" aria-label="Metric">
              <button
                type="button"
                aria-pressed={videoMetric === 'cumulative'}
                onClick={() => setVideoMetric('cumulative')}
              >
                {copy.modeCumulative}
              </button>
              <button
                type="button"
                aria-pressed={videoMetric === 'delta'}
                onClick={() => setVideoMetric('delta')}
              >
                {copy.modeDelta}
              </button>
            </div>
          </div>
        </div>

        {/* Video Filter Pills */}
        <div className="analytics-pills">
          <button
            type="button"
            className="analytics-pill analytics-pill--action"
            onClick={() => setSelectedIds(videosByViews.slice(0, 5).map((v) => v.id))}
          >
            {copy.selectTop5}
          </button>
          <button
            type="button"
            className="analytics-pill analytics-pill--action"
            onClick={() => setSelectedIds(videosByViews.map((v) => v.id))}
          >
            {copy.selectAll}
          </button>
          {videosByViews.map((v) => {
            const active = selectedIds.includes(v.id);
            const color = colorById.get(v.id) ?? '#f5f5f7';
            return (
              <button
                key={v.id}
                type="button"
                className={`analytics-pill ${active ? 'analytics-pill--active' : ''}`}
                aria-pressed={active}
                onClick={() => toggleVideo(v.id)}
              >
                <span className="analytics-pill__swatch" style={{ background: color, opacity: active ? 1 : 0.35 }} />
                <span>{v.shortTitle}</span>
              </button>
            );
          })}
        </div>

        {selectedVideos.length === 0 ? (
          <p className="analytics-panel__sub">{copy.noSelection}</p>
        ) : (
          <div className="analytics-chart-wrap" onMouseLeave={() => setHoverVideoSlot(null)}>
            <svg
              ref={videoChartRef}
              className="analytics-svg"
              viewBox={`0 0 ${W} ${H + 20}`}
              role="img"
              aria-label={copy.videosTitle}
            >
              {/* Horizontal gridlines */}
              {[0, 0.25, 0.5, 0.75, 1].map((frac) => {
                const y = PAD.top + plotH * (1 - frac);
                const val = videoMax * frac;
                return (
                  <g key={frac}>
                    <line x1={PAD.left} x2={W - PAD.right} y1={y} y2={y} className="analytics-grid-line" />
                    <text x={PAD.left - 10} y={y + 4} textAnchor="end" className="analytics-axis-label">
                      {formatCompact(val, lang)}
                    </text>
                  </g>
                );
              })}

              {/* X labels */}
              {xSlots.map((slot, idx) => (
                <text
                  key={String(slot)}
                  x={slotToX(idx)}
                  y={H + 4}
                  textAnchor="middle"
                  className="analytics-axis-label"
                >
                  {typeof slot === 'string'
                    ? formatMonthLabel(slot, lang)
                    : slot === 0
                      ? 'M0'
                      : `${copy.monthPrefix}${slot}`}
                </text>
              ))}

              {/* Video Curves */}
              {videoPaths.map((series) => (
                <g key={series.video.id}>
                  {series.pts.length > 1 && (
                    <path
                      data-video-line
                      d={series.path}
                      fill="none"
                      stroke={series.color}
                      strokeWidth={2.3}
                      strokeLinecap="round"
                      strokeOpacity={0.92}
                    />
                  )}
                  {series.pts.map((pt) => (
                    <circle
                      key={`${series.video.id}-${pt.slotIdx}`}
                      cx={pt.x}
                      cy={pt.y}
                      r={hoverVideoSlot === pt.slotIdx ? 5.5 : 3.2}
                      fill={series.color}
                      stroke="#0c0c0f"
                      strokeWidth={1.6}
                    />
                  ))}
                </g>
              ))}

              {/* Crosshair */}
              {hoverVideoSlot !== null && (
                <line
                  x1={slotToX(hoverVideoSlot)}
                  x2={slotToX(hoverVideoSlot)}
                  y1={PAD.top}
                  y2={PAD.top + plotH}
                  className="analytics-crosshair"
                />
              )}

              {/* Hit columns */}
              {xSlots.map((slot, idx) => {
                const colW = plotW / Math.max(1, xSlots.length - 1);
                return (
                  <rect
                    key={`vhit-${String(slot)}`}
                    x={slotToX(idx) - colW / 2}
                    y={PAD.top}
                    width={colW}
                    height={plotH}
                    fill="transparent"
                    style={{ cursor: 'crosshair' }}
                    onMouseEnter={() => setHoverVideoSlot(idx)}
                    onClick={() => setHoverVideoSlot(idx)}
                  />
                );
              })}
            </svg>

            {hoverVideoSlot !== null && activeSlotRows.length > 0 && (
              <div
                className="analytics-tooltip"
                style={{
                  left:
                    slotToX(hoverVideoSlot) > W * 0.58
                      ? undefined
                      : `${Math.min(68, (slotToX(hoverVideoSlot) / W) * 100 + 2)}%`,
                  right:
                    slotToX(hoverVideoSlot) > W * 0.58
                      ? `${Math.min(68, ((W - slotToX(hoverVideoSlot)) / W) * 100 + 2)}%`
                      : undefined,
                }}
              >
                <div className="analytics-tooltip__title">
                  <span>
                    {typeof activeSlotKey === 'string'
                      ? formatMonthLabel(activeSlotKey, lang)
                      : activeSlotKey === 0
                        ? copy.launchMonthLabel
                        : `${copy.monthPrefix}${activeSlotKey}`}
                  </span>
                  <span>{videoMetric === 'cumulative' ? copy.modeCumulative : copy.modeDelta}</span>
                </div>
                {activeSlotRows.map((row) => (
                  <div className="analytics-tooltip__row" key={row.video.id}>
                    <span className="analytics-tooltip__name">
                      <span className="analytics-pill__swatch" style={{ background: row.color }} />
                      <span>{row.video.shortTitle}</span>
                    </span>
                    <span className="analytics-tooltip__val">
                      {videoMetric === 'delta' ? '+' : ''}
                      {formatCompact(row.val, lang)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </article>

      {/* Chart 3: Cover Ranking & Monthly Velocity */}
      <article className="analytics-panel" data-ranking-chart>
        <div className="analytics-panel__head">
          <div>
            <h2 className="analytics-panel__title">{copy.rankingTitle}</h2>
            <p className="analytics-panel__sub">{copy.rankingSubtitle}</p>
          </div>
          <div className="analytics-controls">
            <div className="analytics-toggle" role="group" aria-label={copy.rankingTitle}>
              <button
                type="button"
                aria-pressed={rankingMetric === 'views'}
                onClick={() => setRankingMetric('views')}
              >
                {copy.rankViews}
              </button>
              <button
                type="button"
                aria-pressed={rankingMetric === 'avgMonthly'}
                onClick={() => setRankingMetric('avgMonthly')}
              >
                {copy.rankAvgMonthly}
              </button>
              <button
                type="button"
                aria-pressed={rankingMetric === 'likes'}
                onClick={() => setRankingMetric('likes')}
              >
                {copy.rankLikes}
              </button>
            </div>
          </div>
        </div>

        <div className="analytics-bars-head" aria-hidden="true">
          <span>{copy.colRank}</span>
          <span>{copy.colCover}</span>
          <span>{copy.colBar}</span>
          <span>{copy.colTotal}</span>
        </div>

        <div className="analytics-bars" ref={barsRef}>
          {rankedVideos.map((v, idx) => {
            const val =
              rankingMetric === 'views'
                ? v.currentViews
                : rankingMetric === 'avgMonthly'
                  ? v.avgMonthlyViews
                  : v.currentLikes ?? 0;
            const pct = Math.max(3, (val / rankMax) * 100);
            const sharePct =
              rankingMetric === 'avgMonthly'
                ? `${Math.round((val / rankMax) * 100)}% ${copy.ofLeader}`
                : `${rankTotal > 0 ? ((val / rankTotal) * 100).toFixed(1) : '0.0'}% ${copy.ofTotal}`;
            const color = colorById.get(v.id) ?? '#f5f5f7';
            const isSolo = selectedIds.length === 1 && selectedIds[0] === v.id;
            return (
              <button
                key={v.id}
                type="button"
                className={`analytics-bar-row ${isSolo ? 'analytics-bar-row--selected' : ''}`}
                onClick={() => isolateVideo(v.id)}
              >
                <span className="analytics-bar-row__rank">{String(idx + 1).padStart(2, '0')}</span>
                <span className="analytics-bar-row__info">
                  {v.thumbnailUrl && (
                    <img
                      className="analytics-bar-row__thumb"
                      src={v.thumbnailUrl}
                      alt={v.shortTitle}
                      loading="lazy"
                      width={56}
                      height={32}
                    />
                  )}
                  <span className="analytics-bar-row__text">
                    <span className="analytics-bar-row__title">{v.shortTitle}</span>
                    <span className="analytics-bar-row__meta">
                      {v.artist} · {copy.launchedIn} {formatMonthLabel(v.launchMonth, lang)} ({v.monthsSinceLaunch}{' '}
                      {v.monthsSinceLaunch === 1 ? copy.monthUnit : copy.monthsUnit})
                    </span>
                  </span>
                </span>
                <span className="analytics-bar-track" aria-hidden="true">
                  <span
                    className="analytics-bar-fill"
                    style={{ width: `${pct.toFixed(1)}%`, background: color }}
                  />
                </span>
                <span className="analytics-bar-row__metric">
                  <span className="analytics-bar-row__value">
                    {formatCompact(val, lang)}
                    {rankingMetric === 'avgMonthly' ? ` ${copy.perMonth}` : ''}
                  </span>
                  <span className="analytics-bar-row__share">{sharePct}</span>
                </span>
              </button>
            );
          })}
        </div>
      </article>

      {/* Methodology & Source Transparency */}
      <footer className="analytics-footnote">
        <span>{copy.sourceNote}</span>
        <span>
          {copy.updatedAt} {formatFullDate(snapshot.generatedAt, lang)}
        </span>
      </footer>
    </section>
  );
}
