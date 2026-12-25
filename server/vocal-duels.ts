/**
 * maphrasquad — duelos vocais "Qual é a melhor para você?"
 *
 * Sempre coloca um vocalista de rock/metal/nu metal na coluna esquerda contra a
 * MAPHRA na coluna direita. Cada conta autenticada registra uma escolha por
 * duelo (`rival` ou `maphra`), exibida no perfil público quando permitido.
 *
 * O store recebe o banco SQLite por injeção para poder ser testado em memória.
 */
import type BetterSqlite3 from 'better-sqlite3';
import { nowISO } from './db.js';

export type DuelId = string & { readonly __brand: 'DuelId' };
export type DuelUserId = string & { readonly __brand: 'DuelUserId' };
export type VoteCount = number & { readonly __brand: 'VoteCount' };
export type PercentValue = number & { readonly __brand: 'PercentValue' };
export type DuelOrder = number & { readonly __brand: 'DuelOrder' };

export type DuelChoice = 'rival' | 'maphra';
export type DuelCategory = 'nu-metal' | 'modern-metal' | 'symphonic-metal' | 'metalcore' | 'rock-metal';

export interface VocalDuelDefinition {
  readonly id: DuelId;
  readonly order: DuelOrder;
  readonly rivalName: string;
  readonly band: string;
  readonly category: DuelCategory;
  readonly stylePt: string;
  readonly styleEn: string;
  readonly country: string;
}

export interface VocalDuelView extends VocalDuelDefinition {
  readonly rivalVotes: VoteCount;
  readonly maphraVotes: VoteCount;
  readonly totalVotes: VoteCount;
  readonly rivalPercent: PercentValue;
  readonly maphraPercent: PercentValue;
  readonly myChoice: DuelChoice | null;
}

export interface VocalDuelSummary {
  readonly totalDuels: number;
  readonly totalVotes: VoteCount;
  readonly maphraVotes: VoteCount;
  readonly rivalVotes: VoteCount;
  readonly myVotes: VoteCount;
}

export interface VocalDuelPayload {
  readonly summary: VocalDuelSummary;
  readonly duels: readonly VocalDuelView[];
}

export interface ProfileDuelPick {
  readonly duelId: DuelId;
  readonly order: DuelOrder;
  readonly rivalName: string;
  readonly band: string;
  readonly category: DuelCategory;
  readonly choice: DuelChoice;
  readonly updatedAt: string;
}

export interface ProfileDuelPicksSummary {
  readonly total: VoteCount;
  readonly maphraCount: VoteCount;
  readonly rivalCount: VoteCount;
  readonly items: readonly ProfileDuelPick[];
}

export interface VocalDuelStore {
  list(userId: DuelUserId | null): VocalDuelPayload;
  vote(userId: DuelUserId, duelId: DuelId, choice: DuelChoice): { duel: VocalDuelView; summary: VocalDuelSummary };
  clearVote(userId: DuelUserId, duelId: DuelId): { duel: VocalDuelView; summary: VocalDuelSummary };
  profilePicks(userId: DuelUserId): ProfileDuelPicksSummary;
}

function asDuelId(raw: string): DuelId {
  return raw as DuelId;
}

function asDuelOrder(raw: number): DuelOrder {
  return raw as DuelOrder;
}

function asVoteCount(raw: number): VoteCount {
  return raw as VoteCount;
}

function asPercent(raw: number): PercentValue {
  return raw as PercentValue;
}

export function asDuelUserId(raw: string): DuelUserId {
  return raw.trim() as DuelUserId;
}

export const DUEL_CHOICES: readonly DuelChoice[] = ['rival', 'maphra'];

export function isDuelChoice(value: unknown): value is DuelChoice {
  return typeof value === 'string' && (DUEL_CHOICES as readonly string[]).includes(value);
}

const RAW_DUELS: ReadonlyArray<{
  readonly id: string;
  readonly rivalName: string;
  readonly band: string;
  readonly category: DuelCategory;
  readonly stylePt: string;
  readonly styleEn: string;
  readonly country: string;
}> = [
  // Primeiros duelos obrigatorios solicitados pelo usuario
  {
    id: 'chester-bennington',
    rivalName: 'Chester Bennington',
    band: 'Linkin Park',
    category: 'nu-metal',
    stylePt: 'Nu Metal / Rock Alternativo',
    styleEn: 'Nu Metal / Alternative Rock',
    country: 'US',
  },
  {
    id: 'emily-armstrong',
    rivalName: 'Emily Armstrong',
    band: 'Linkin Park',
    category: 'nu-metal',
    stylePt: 'Rock Alternativo / Nu Metal',
    styleEn: 'Alternative Rock / Nu Metal',
    country: 'US',
  },
  // Vocalistas citados diretamente pelo usuario
  {
    id: 'nene-royal',
    rivalName: 'Nene Royal',
    band: 'Ozone Band / Miniheart',
    category: 'rock-metal',
    stylePt: 'Rock / Heavy Metal (vencedora AGT 2026)',
    styleEn: 'Rock / Heavy Metal (AGT 2026 Winner)',
    country: 'TH',
  },
  {
    id: 'courtney-laplante',
    rivalName: 'Courtney LaPlante',
    band: 'Spiritbox',
    category: 'metalcore',
    stylePt: 'Metalcore / Metal Progressivo',
    styleEn: 'Metalcore / Progressive Metal',
    country: 'CA',
  },
  {
    id: 'tatiana-shmayluk',
    rivalName: 'Tatiana Shmayluk',
    band: 'Jinjer',
    category: 'modern-metal',
    stylePt: 'Metal Progressivo / Groove Metal',
    styleEn: 'Progressive Metal / Groove Metal',
    country: 'UA',
  },
  {
    id: 'floor-jansen',
    rivalName: 'Floor Jansen',
    band: 'Nightwish',
    category: 'symphonic-metal',
    stylePt: 'Metal Sinfônico',
    styleEn: 'Symphonic Metal',
    country: 'NL',
  },
  {
    id: 'lena-scissorhands',
    rivalName: 'Lena Scissorhands',
    band: 'Infected Rain',
    category: 'nu-metal',
    stylePt: 'Nu Metal / Metalcore',
    styleEn: 'Nu Metal / Metalcore',
    country: 'MD',
  },
  // 12+ icones das maiores bandas de nu metal do mundo
  {
    id: 'corey-taylor',
    rivalName: 'Corey Taylor',
    band: 'Slipknot',
    category: 'nu-metal',
    stylePt: 'Nu Metal',
    styleEn: 'Nu Metal',
    country: 'US',
  },
  {
    id: 'serj-tankian',
    rivalName: 'Serj Tankian',
    band: 'System of a Down',
    category: 'nu-metal',
    stylePt: 'Nu Metal / Metal Alternativo',
    styleEn: 'Nu Metal / Alternative Metal',
    country: 'US',
  },
  {
    id: 'jonathan-davis',
    rivalName: 'Jonathan Davis',
    band: 'Korn',
    category: 'nu-metal',
    stylePt: 'Nu Metal',
    styleEn: 'Nu Metal',
    country: 'US',
  },
  {
    id: 'chad-gray',
    rivalName: 'Chad Gray',
    band: 'Mudvayne',
    category: 'nu-metal',
    stylePt: 'Nu Metal / Math Metal',
    styleEn: 'Nu Metal / Math Metal',
    country: 'US',
  },
  {
    id: 'chino-moreno',
    rivalName: 'Chino Moreno',
    band: 'Deftones',
    category: 'nu-metal',
    stylePt: 'Nu Metal / Metal Alternativo',
    styleEn: 'Nu Metal / Alternative Metal',
    country: 'US',
  },
  {
    id: 'fred-durst',
    rivalName: 'Fred Durst',
    band: 'Limp Bizkit',
    category: 'nu-metal',
    stylePt: 'Nu Metal / Rap Metal',
    styleEn: 'Nu Metal / Rap Metal',
    country: 'US',
  },
  {
    id: 'amy-lee',
    rivalName: 'Amy Lee',
    band: 'Evanescence',
    category: 'nu-metal',
    stylePt: 'Nu Metal / Rock Gótico',
    styleEn: 'Nu Metal / Gothic Rock',
    country: 'US',
  },
  {
    id: 'jacoby-shaddix',
    rivalName: 'Jacoby Shaddix',
    band: 'Papa Roach',
    category: 'nu-metal',
    stylePt: 'Nu Metal / Rock Alternativo',
    styleEn: 'Nu Metal / Alternative Rock',
    country: 'US',
  },
  {
    id: 'david-draiman',
    rivalName: 'David Draiman',
    band: 'Disturbed',
    category: 'nu-metal',
    stylePt: 'Nu Metal / Heavy Metal',
    styleEn: 'Nu Metal / Heavy Metal',
    country: 'US',
  },
  {
    id: 'lajon-witherspoon',
    rivalName: 'Lajon Witherspoon',
    band: 'Sevendust',
    category: 'nu-metal',
    stylePt: 'Nu Metal / Metal Alternativo',
    styleEn: 'Nu Metal / Alternative Metal',
    country: 'US',
  },
  {
    id: 'wayne-static',
    rivalName: 'Wayne Static',
    band: 'Static-X',
    category: 'nu-metal',
    stylePt: 'Nu Metal / Industrial Metal',
    styleEn: 'Nu Metal / Industrial Metal',
    country: 'US',
  },
  {
    id: 'cristina-scabbia',
    rivalName: 'Cristina Scabbia',
    band: 'Lacuna Coil',
    category: 'nu-metal',
    stylePt: 'Metal Gótico / Alternativo',
    styleEn: 'Gothic / Alternative Metal',
    country: 'IT',
  },
  // Mais vocalistas de metal moderno, sinfonico e metalcore
  {
    id: 'alissa-white-gluz',
    rivalName: 'Alissa White-Gluz',
    band: 'Arch Enemy',
    category: 'modern-metal',
    stylePt: 'Melodic Death Metal',
    styleEn: 'Melodic Death Metal',
    country: 'CA',
  },
  {
    id: 'maria-brink',
    rivalName: 'Maria Brink',
    band: 'In This Moment',
    category: 'metalcore',
    stylePt: 'Metalcore / Metal Alternativo',
    styleEn: 'Metalcore / Alternative Metal',
    country: 'US',
  },
  {
    id: 'sharon-den-adel',
    rivalName: 'Sharon den Adel',
    band: 'Within Temptation',
    category: 'symphonic-metal',
    stylePt: 'Metal Sinfônico',
    styleEn: 'Symphonic Metal',
    country: 'NL',
  },
  {
    id: 'tarja-turunen',
    rivalName: 'Tarja Turunen',
    band: 'Tarja (ex-Nightwish)',
    category: 'symphonic-metal',
    stylePt: 'Metal Sinfônico / Lírico',
    styleEn: 'Symphonic / Operatic Metal',
    country: 'FI',
  },
  {
    id: 'simone-simons',
    rivalName: 'Simone Simons',
    band: 'Epica',
    category: 'symphonic-metal',
    stylePt: 'Metal Sinfônico',
    styleEn: 'Symphonic Metal',
    country: 'NL',
  },
  {
    id: 'lzzy-hale',
    rivalName: 'Lzzy Hale',
    band: 'Halestorm',
    category: 'rock-metal',
    stylePt: 'Hard Rock / Heavy Metal',
    styleEn: 'Hard Rock / Heavy Metal',
    country: 'US',
  },
  {
    id: 'elize-ryd',
    rivalName: 'Elize Ryd',
    band: 'Amaranthe',
    category: 'modern-metal',
    stylePt: 'Metal Moderno / Melódico',
    styleEn: 'Modern / Melodic Metal',
    country: 'SE',
  },
  {
    id: 'oliver-sykes',
    rivalName: 'Oliver Sykes',
    band: 'Bring Me The Horizon',
    category: 'metalcore',
    stylePt: 'Metalcore / Rock Alternativo',
    styleEn: 'Metalcore / Alternative Rock',
    country: 'GB',
  },
  {
    id: 'noah-sebastian',
    rivalName: 'Noah Sebastian',
    band: 'Bad Omens',
    category: 'metalcore',
    stylePt: 'Metalcore / Metal Alternativo',
    styleEn: 'Metalcore / Alternative Metal',
    country: 'US',
  },
];

export const VOCAL_DUELS: readonly VocalDuelDefinition[] = RAW_DUELS.map((item, idx) => ({
  ...item,
  id: asDuelId(item.id),
  order: asDuelOrder(idx + 1),
}));

const DUEL_BY_ID = new Map<string, VocalDuelDefinition>(VOCAL_DUELS.map((duel) => [duel.id, duel]));

export function findDuel(rawId: unknown): DuelId | null {
  if (typeof rawId !== 'string') return null;
  const cleaned = rawId.trim().toLowerCase();
  const hit = DUEL_BY_ID.get(cleaned);
  return hit ? hit.id : null;
}

function toPercent(part: number, total: number): PercentValue {
  if (total <= 0) return asPercent(0);
  return asPercent(Math.round((part / total) * 100));
}

export function createVocalDuelStore(db: BetterSqlite3.Database): VocalDuelStore {
  db.exec(`
    CREATE TABLE IF NOT EXISTS vocal_duel_votes (
      user_id    TEXT NOT NULL,
      duel_id    TEXT NOT NULL,
      choice     TEXT NOT NULL CHECK(choice IN ('rival', 'maphra')),
      updated_at TEXT NOT NULL,
      PRIMARY KEY (user_id, duel_id)
    );
    CREATE INDEX IF NOT EXISTS idx_vocal_duel_votes_duel ON vocal_duel_votes(duel_id);
    CREATE INDEX IF NOT EXISTS idx_vocal_duel_votes_user ON vocal_duel_votes(user_id, updated_at DESC);
  `);

  const stmtCounts = db.prepare(`
    SELECT duel_id, choice, COUNT(*) AS n
    FROM vocal_duel_votes
    GROUP BY duel_id, choice
  `);
  const stmtUserVotes = db.prepare(`
    SELECT duel_id, choice, updated_at
    FROM vocal_duel_votes
    WHERE user_id = ?
  `);
  const stmtUpsert = db.prepare(`
    INSERT INTO vocal_duel_votes (user_id, duel_id, choice, updated_at)
    VALUES (?, ?, ?, ?)
    ON CONFLICT(user_id, duel_id) DO UPDATE SET
      choice = excluded.choice,
      updated_at = excluded.updated_at
  `);
  const stmtDelete = db.prepare(`
    DELETE FROM vocal_duel_votes
    WHERE user_id = ? AND duel_id = ?
  `);

  function buildPayload(userId: DuelUserId | null): VocalDuelPayload {
    const counts = new Map<string, { rival: number; maphra: number }>();
    const rows = stmtCounts.all() as Array<{ duel_id: string; choice: DuelChoice; n: number }>;
    for (const row of rows) {
      const current = counts.get(row.duel_id) ?? { rival: 0, maphra: 0 };
      if (row.choice === 'rival') current.rival += row.n;
      else current.maphra += row.n;
      counts.set(row.duel_id, current);
    }

    const mine = new Map<string, DuelChoice>();
    if (userId) {
      const myRows = stmtUserVotes.all(userId) as Array<{ duel_id: string; choice: DuelChoice; updated_at: string }>;
      for (const row of myRows) {
        if (DUEL_BY_ID.has(row.duel_id)) mine.set(row.duel_id, row.choice);
      }
    }

    let totalVotes = 0;
    let maphraTotal = 0;
    let rivalTotal = 0;
    let myVotes = 0;

    const duels: VocalDuelView[] = VOCAL_DUELS.map((duel) => {
      const tally = counts.get(duel.id) ?? { rival: 0, maphra: 0 };
      const total = tally.rival + tally.maphra;
      const myChoice = mine.get(duel.id) ?? null;
      totalVotes += total;
      maphraTotal += tally.maphra;
      rivalTotal += tally.rival;
      if (myChoice !== null) myVotes += 1;

      return {
        ...duel,
        rivalVotes: asVoteCount(tally.rival),
        maphraVotes: asVoteCount(tally.maphra),
        totalVotes: asVoteCount(total),
        rivalPercent: toPercent(tally.rival, total),
        maphraPercent: toPercent(tally.maphra, total),
        myChoice,
      };
    });

    return {
      summary: {
        totalDuels: VOCAL_DUELS.length,
        totalVotes: asVoteCount(totalVotes),
        maphraVotes: asVoteCount(maphraTotal),
        rivalVotes: asVoteCount(rivalTotal),
        myVotes: asVoteCount(myVotes),
      },
      duels,
    };
  }

  function list(userId: DuelUserId | null): VocalDuelPayload {
    return buildPayload(userId);
  }

  function vote(userId: DuelUserId, duelId: DuelId, choice: DuelChoice): { duel: VocalDuelView; summary: VocalDuelSummary } {
    if (!userId) throw new Error('usuario obrigatorio');
    if (!DUEL_BY_ID.has(duelId)) throw new Error('duelo invalido');
    if (!isDuelChoice(choice)) throw new Error('escolha invalida');
    stmtUpsert.run(userId, duelId, choice, nowISO());
    const payload = buildPayload(userId);
    const duel = payload.duels.find((item) => item.id === duelId);
    if (!duel) throw new Error('duelo nao encontrado');
    return { duel, summary: payload.summary };
  }

  function clearVote(userId: DuelUserId, duelId: DuelId): { duel: VocalDuelView; summary: VocalDuelSummary } {
    if (!userId) throw new Error('usuario obrigatorio');
    if (!DUEL_BY_ID.has(duelId)) throw new Error('duelo invalido');
    stmtDelete.run(userId, duelId);
    const payload = buildPayload(userId);
    const duel = payload.duels.find((item) => item.id === duelId);
    if (!duel) throw new Error('duelo nao encontrado');
    return { duel, summary: payload.summary };
  }

  function profilePicks(userId: DuelUserId): ProfileDuelPicksSummary {
    if (!userId) {
      return {
        total: asVoteCount(0),
        maphraCount: asVoteCount(0),
        rivalCount: asVoteCount(0),
        items: [],
      };
    }
    const rows = stmtUserVotes.all(userId) as Array<{ duel_id: string; choice: DuelChoice; updated_at: string }>;
    const items: ProfileDuelPick[] = [];
    let maphraCount = 0;
    let rivalCount = 0;

    for (const row of rows) {
      const def = DUEL_BY_ID.get(row.duel_id);
      if (!def) continue;
      if (row.choice === 'maphra') maphraCount += 1;
      else rivalCount += 1;
      items.push({
        duelId: def.id,
        order: def.order,
        rivalName: def.rivalName,
        band: def.band,
        category: def.category,
        choice: row.choice,
        updatedAt: row.updated_at,
      });
    }

    items.sort((a, b) => a.order - b.order);

    return {
      total: asVoteCount(items.length),
      maphraCount: asVoteCount(maphraCount),
      rivalCount: asVoteCount(rivalCount),
      items,
    };
  }

  return { list, vote, clearVote, profilePicks };
}
