import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const PROJ = path.dirname(fileURLToPath(import.meta.url));
const DURATION = 201.72;
const FPS = 30;

/* ---------------- audio data -> JS module ---------------- */
const audio = JSON.parse(fs.readFileSync(path.join(PROJ, "audio-data.json"), "utf8"));
const frames = audio.frames.map((f) => ({
  r: Math.round(f.rms * 1000) / 1000,
  b: f.bands.map((v) => Math.round(v * 1000) / 1000),
}));
fs.writeFileSync(
  path.join(PROJ, "media", "audio-data.js"),
  "window.__AUDIO_DATA = " + JSON.stringify({ fps: audio.fps, totalFrames: audio.totalFrames, frames }) + ";\n"
);

/* ---------------- shot list ---------------- */
const M = {
  driftL: { from: { scale: 1.08, x: 70 }, to: { scale: 1.17, x: -70 } },
  driftR: { from: { scale: 1.08, x: -70 }, to: { scale: 1.17, x: 70 } },
  pushIn: { from: { scale: 1.03 }, to: { scale: 1.18 } },
  pushOut: { from: { scale: 1.2 }, to: { scale: 1.05 } },
  rise: { from: { scale: 1.12, y: 80 }, to: { scale: 1.19, y: -80 } },
  orbit: { from: { scale: 1.07, x: -80, rotation: -1.5 }, to: { scale: 1.16, x: 80, rotation: 1.5 } },
  tilt: { from: { scale: 1.06, rotationY: -10 }, to: { scale: 1.17, rotationY: -2 }, persp: 1200 },
  breathe: { from: { scale: 1.04, y: -30, rotation: -0.7 }, to: { scale: 1.11, y: 30, rotation: 0.7 } },
  sink: { from: { scale: 1.16, y: -70 }, to: { scale: 1.09, y: 60 } },
  punch: { from: { scale: 1.26 }, to: { scale: 1.05 }, fast: true },
};

const shots = [
  { start: 0, dur: 4.6, card: "title" },
  { start: 4.6, dur: 7.4, img: "makeup-wide", motion: "driftL", label: "Maphra", from: "left", tint: "150, 100, 244" },
  { start: 12.0, dur: 6.0, img: "makeup-zoomc", motion: "pushIn", label: "Doomed", from: "below", tint: "160, 96, 238" },
  { start: 18.0, dur: 7.1, img: "singer-zoomc", motion: "driftR", label: "Circle With Me", from: "right", tint: "138, 92, 236" },
  { start: 25.1, dur: 5.2, card: "word", word: "Kill" },
  { start: 30.3, dur: 7.7, img: "anime-gothic-wide", motion: "rise", label: "Doomed", from: "left", ghost: "Doomed", tint: "146, 100, 240" },
  { start: 38.0, dur: 8.0, img: "anime-gothic-zoomr", motion: "orbit", label: "Maphra", from: "below", ghost: "Kill", tint: "150, 96, 240" },
  { start: 46.0, dur: 7.0, img: "cathedral-zoomc", motion: "tilt", label: "Kill or be Killed", from: "right", ghost: "Killed", tint: "158, 104, 242" },
  { start: 53.0, dur: 7.0, img: "singer-wide", motion: "driftL", label: "Maphra", from: "right", tint: "144, 96, 238" },
  { start: 60.0, dur: 5.8, img: "makeup-zooml", motion: "breathe", label: "Doomed", from: "below", tint: "150, 100, 244" },
  { start: 65.8, dur: 1.8, img: "cathedral-zoomr", motion: "punch", title: "Kill or be Killed", hit: true, tint: "164, 108, 246" },
  { start: 67.6, dur: 8.4, img: "cathedral-wide", motion: "pushOut", label: "Maphra", from: "left", ghost: "Kill", tint: "150, 98, 240" },
  { start: 76.0, dur: 8.0, img: "singer-zoomr", motion: "rise", label: "Kill or be Killed", from: "right", tint: "146, 92, 236" },
  { start: 84.0, dur: 7.5, img: "anime-gothic-zoomc", motion: "driftL", label: "Doomed", from: "below", ghost: "Killed", tint: "152, 100, 242" },
  { start: 91.5, dur: 5.0, card: "word", word: "Be" },
  { start: 96.5, dur: 8.5, img: "cemetery-wide", motion: "driftR", label: "Doomed", from: "left", tint: "142, 94, 236" },
  { start: 105.0, dur: 8.0, img: "makeup-zoomc", motion: "pushIn", label: "Maphra", from: "right", tint: "150, 100, 244" },
  { start: 113.0, dur: 7.0, img: "anime-gothic-zoomr", motion: "orbit", label: "Circle With Me", from: "left", ghost: "Kill", tint: "146, 98, 240" },
  { start: 120.0, dur: 7.0, img: "singer-zoomr", motion: "tilt", label: "Kill or be Killed", from: "below", tint: "154, 98, 242" },
  { start: 127.0, dur: 5.0, img: "cathedral-zoomc", motion: "pushIn", label: "Doomed", from: "right", tint: "158, 104, 242" },
  { start: 132.0, dur: 5.1, card: "word", word: "Doomed" },
  { start: 137.1, dur: 2.2, img: "cemetery-zoomr", motion: "punch", title: "Kill", hit: true, tint: "136, 86, 232" },
  { start: 139.3, dur: 3.0, img: "makeup-wide", motion: "sink", label: "Doomed", from: "left", tint: "150, 100, 244" },
  { start: 142.3, dur: 3.2, img: "singer-zoomr", motion: "punch", hit: true, tint: "144, 92, 236" },
  { start: 145.5, dur: 4.0, img: "cathedral-wide", motion: "driftL", label: "Kill or be Killed", from: "right", ghost: "Killed", tint: "152, 100, 242" },
  { start: 149.5, dur: 3.5, img: "anime-gothic-zoomr", motion: "punch", hit: true, tint: "146, 98, 240" },
  { start: 153.0, dur: 4.0, img: "cemetery-zoomc", motion: "pushIn", label: "Doomed", from: "below", tint: "140, 92, 234" },
  { start: 157.0, dur: 3.0, card: "word", word: "Killed" },
  { start: 160.0, dur: 8.0, img: "anime-cantora-wide", motion: "rise", label: "Doomed", from: "left", ghost: "Doomed", tint: "150, 104, 240", dim: 0.46 },
  { start: 168.0, dur: 8.5, img: "anime-cantora-zoomc", motion: "driftR", label: "Maphra", from: "right", tint: "148, 100, 238", dim: 0.5 },
  { start: 176.5, dur: 2.0, img: "cathedral-wide", motion: "punch", title: "Kill or be Killed", hit: true, tint: "164, 108, 246" },
  { start: 178.5, dur: 7.5, img: "singer-wide", motion: "driftL", label: "Maphra", from: "below", ghost: "Kill", tint: "144, 94, 236" },
  { start: 186.0, dur: 7.0, img: "makeup-zooml", motion: "pushIn", label: "Kill or be Killed", from: "right", tint: "152, 100, 244" },
  { start: 193.0, dur: 3.4, img: "cemetery-zoomr", motion: "orbit", label: "Doomed", from: "left", tint: "138, 90, 234" },
  { start: 196.4, dur: 5.32, card: "end" },
];

/* shots that crossfade with the next one; the rest are hard cuts */
const XFADE = new Set([0, 1, 2, 3, 5, 6, 7, 8, 9, 11, 12, 13, 15, 16, 17, 18, 19, 28, 29, 30, 31, 32]);
const XF = 0.55;

/* beat hits (flash + exposure) */
const HITS = [65.9, 71.5, 79.6, 84.4, 90.2, 104.5, 121.4, 137.15, 142.4, 145.0, 149.6, 157.1, 176.6, 186.8, 191.2];

/* ---------------- CSS ---------------- */
const css = `
@font-face { font-family: "Blackletter"; src: url("assets/fonts/BLACEB__.TTF") format("truetype"); font-weight: 400; font-style: normal; font-display: block; }
@font-face { font-family: "BlackletterAlt"; src: url("assets/fonts/Blacklettersh.ttf") format("truetype"); font-weight: 400; font-style: normal; font-display: block; }

:root {
  --void: #05030a;
  --violet-deep: #2a1247;
  --amethyst: #8f6ad1;
  --violet-glow: #b892ff;
  --bone: #efe7fb;
  --ash: #b9a7d6;
}

* { margin: 0; padding: 0; box-sizing: border-box; }
html, body { margin: 0; width: 1920px; height: 1080px; overflow: hidden; background: var(--void); }

#root { position: relative; width: 100%; height: 100%; overflow: hidden; background: var(--void); font-family: sans-serif; }

.clip { position: absolute; inset: 0; overflow: hidden; }
.scene { position: absolute; inset: 0; }

.bg { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; will-change: transform; }

.void-bg {
  position: absolute; inset: 0;
  background:
    radial-gradient(120% 80% at 50% 18%, rgba(75, 42, 122, 0.55) 0%, rgba(42, 18, 71, 0.26) 42%, rgba(5, 3, 10, 0) 78%),
    linear-gradient(180deg, #0a0614 0%, #05030a 62%, #05030a 100%);
}

.grade {
  position: absolute; inset: 0;
  background: radial-gradient(120% 98% at 50% 4%, rgba(var(--tint, 150, 100, 244), 0.60) 0%, rgba(86, 38, 140, 0.40) 50%, rgba(34, 14, 60, 0.26) 100%);
  mix-blend-mode: color;
  opacity: 0.54;
  will-change: opacity;
}

.scrim {
  position: absolute; inset: 0;
  background:
    linear-gradient(180deg, rgba(5, 3, 10, 0.78) 0%, rgba(5, 3, 10, 0.10) 26%, rgba(5, 3, 10, 0.14) 58%, rgba(5, 3, 10, 0.90) 100%),
    radial-gradient(70% 60% at 50% 50%, rgba(5, 3, 10, 0) 40%, rgba(5, 3, 10, 0.58) 100%);
}

.fore {
  position: absolute; top: 0; height: 100%; width: 44%;
  will-change: transform;
}
.fore-left { left: 0; background: linear-gradient(90deg, rgba(5, 3, 10, 0.97) 0%, rgba(5, 3, 10, 0.72) 34%, rgba(5, 3, 10, 0) 100%); }
.fore-right { right: 0; background: linear-gradient(270deg, rgba(5, 3, 10, 0.97) 0%, rgba(5, 3, 10, 0.72) 34%, rgba(5, 3, 10, 0) 100%); }

.ghost-wrap { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; overflow: hidden; }
.ghost {
  font-family: "Blackletter"; font-size: 520px; line-height: 0.8;
  color: var(--bone); opacity: 0.07; white-space: nowrap;
  will-change: transform;
}

.stage { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 22px; text-align: center; }

.display {
  font-family: "Blackletter"; color: var(--bone); line-height: 1.02; letter-spacing: 0.01em;
  text-shadow: 0 0 26px rgba(143, 106, 209, 0.6), 0 0 78px rgba(42, 18, 71, 0.9), 0 2px 0 rgba(5, 3, 10, 0.65);
}
.display .ch { display: inline-block; will-change: transform, opacity; }
.display .sp { display: inline-block; }
.title-xl { font-size: 138px; }
.title-lg { font-size: 112px; }
.title-md { font-size: 82px; }

.label {
  position: absolute; left: 104px; bottom: 88px;
  font-family: sans-serif; font-size: 28px; font-weight: 600; letter-spacing: 0.38em; text-transform: uppercase;
  color: var(--ash); text-shadow: 0 0 18px rgba(5, 3, 10, 0.92);
  will-change: transform, opacity;
}
.label.right { left: auto; right: 104px; }

.tag {
  position: absolute; right: 104px; bottom: 88px;
  font-family: sans-serif; font-size: 28px; font-weight: 500; letter-spacing: 0.26em; text-transform: uppercase;
  color: rgba(185, 167, 214, 0.78);
  will-change: transform, opacity;
}

.rule { width: 420px; height: 1px; background: linear-gradient(90deg, rgba(184, 146, 255, 0) 0%, rgba(184, 146, 255, 0.9) 50%, rgba(184, 146, 255, 0) 100%); will-change: transform, opacity; }

.streak { position: absolute; left: 50%; top: 50%; width: 1500px; height: 3px; margin-left: -750px; margin-top: -1.5px;
  background: linear-gradient(90deg, rgba(184, 146, 255, 0) 0%, rgba(184, 146, 255, 0.95) 42%, rgba(245, 238, 255, 1) 50%, rgba(184, 146, 255, 0.95) 58%, rgba(184, 146, 255, 0) 100%);
  box-shadow: 0 0 70px rgba(143, 106, 209, 0.95), 0 0 180px rgba(84, 40, 138, 0.7);
  will-change: transform, opacity; }
.streak-halo { position: absolute; left: 50%; top: 50%; width: 1560px; height: 340px; margin-left: -780px; margin-top: -170px;
  background: radial-gradient(46% 50% at 50% 50%, rgba(143, 106, 209, 0.36) 0%, rgba(42, 18, 71, 0.12) 55%, rgba(5, 3, 10, 0) 78%);
  will-change: transform, opacity; }

.wordmark { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 20px; }

/* global moving layers */
.vignette { position: absolute; inset: 0; pointer-events: none; z-index: 40;
  background: radial-gradient(72% 62% at 50% 48%, rgba(5, 3, 10, 0) 40%, rgba(5, 3, 10, 0.9) 100%); }
.grain { position: absolute; inset: 0; pointer-events: none; z-index: 41; opacity: 0.055; mix-blend-mode: overlay;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='260' height='260'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>"); }
.grain-b { position: absolute; inset: 0; pointer-events: none; z-index: 41; opacity: 0.03; mix-blend-mode: overlay;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='340' height='340'><filter id='m'><feTurbulence type='fractalNoise' baseFrequency='0.6' numOctaves='4' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23m)'/></svg>"); }
.fog { position: absolute; left: -25%; top: -25%; width: 150%; height: 150%; pointer-events: none; z-index: 36;
  background: radial-gradient(38% 26% at 22% 68%, rgba(143, 106, 209, 0.18) 0%, rgba(5, 3, 10, 0) 70%),
              radial-gradient(44% 30% at 74% 38%, rgba(75, 42, 122, 0.22) 0%, rgba(5, 3, 10, 0) 72%);
  will-change: transform; }
.shaft { position: absolute; left: -30%; top: -60%; width: 70%; height: 220%; pointer-events: none; z-index: 37;
  background: linear-gradient(90deg, rgba(184, 146, 255, 0) 0%, rgba(184, 146, 255, 0.16) 45%, rgba(245, 238, 255, 0.24) 52%, rgba(184, 146, 255, 0.10) 60%, rgba(184, 146, 255, 0) 100%);
  filter: blur(18px); will-change: transform, opacity; }
.shaft-b { position: absolute; left: 20%; top: -70%; width: 60%; height: 240%; pointer-events: none; z-index: 37;
  background: linear-gradient(90deg, rgba(184, 146, 255, 0) 0%, rgba(184, 146, 255, 0.12) 46%, rgba(245, 238, 255, 0.18) 53%, rgba(184, 146, 255, 0.08) 60%, rgba(184, 146, 255, 0) 100%);
  filter: blur(26px); will-change: transform, opacity; }
.bloom { position: absolute; left: 50%; top: 52%; width: 1200px; height: 1200px; margin: -600px 0 0 -600px; pointer-events: none; z-index: 35;
  background: radial-gradient(circle, rgba(184, 146, 255, 0.16) 0%, rgba(75, 42, 122, 0.08) 45%, rgba(5, 3, 10, 0) 70%);
  will-change: transform, opacity; }
.flash { position: absolute; inset: 0; pointer-events: none; z-index: 45; opacity: 0;
  background: radial-gradient(46% 46% at 50% 46%, rgba(245, 238, 255, 0.92) 0%, rgba(184, 146, 255, 0.45) 42%, rgba(5, 3, 10, 0) 74%); }
.exposure { position: absolute; inset: 0; pointer-events: none; z-index: 44; opacity: 0;
  background: radial-gradient(80% 70% at 50% 50%, rgba(184, 146, 255, 0.55) 0%, rgba(75, 42, 122, 0.25) 55%, rgba(5, 3, 10, 0) 100%); }

#embers { position: absolute; inset: 0; pointer-events: none; z-index: 42; }
.ember { position: absolute; left: 0; top: 0; border-radius: 50%; opacity: 0;
  background: radial-gradient(circle, rgba(233, 222, 255, 0.95) 0%, rgba(184, 146, 255, 0.55) 45%, rgba(75, 42, 122, 0) 75%);
  will-change: transform, opacity; }
.spark-stage { position: absolute; left: 50%; top: 50%; width: 0; height: 0; z-index: 30; }
.spark { position: absolute; left: 0; top: 0; border-radius: 50%; opacity: 0; will-change: transform, opacity; }
`;

/* ---------------- markup ---------------- */
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const labelHtml = (s) => esc(s);
const splitTitle = (t) => t.split("").map((c) => c === " " ? '<span class="sp">&nbsp;</span>' : '<span class="ch">' + c + "</span>").join("");

/* per-shot unique asset copies (each shot is its own "take") */
shots.forEach((s, i) => {
  if (!s.img) return;
  const src = path.join(PROJ, "assets", "img", s.img + ".jpg");
  const dst = path.join(PROJ, "assets", "img", s.img + "-s" + i + ".jpg");
  fs.copyFileSync(src, dst);
});

let sections = "";
shots.forEach((s, i) => {
  const id = "sh" + i;
  const next = shots[i + 1];
  const extendsIntoNext = XFADE.has(i) && next;
  const dur = s.dur + (extendsIntoNext ? XF : 0);
  const start = s.start;
  if (s.card === "title") {
    sections += `
    <section class="clip" id="${id}" data-start="${start}" data-duration="${dur}" data-track-index="${i}">
      <div class="scene" id="${id}-in">
        <div class="void-bg"></div>
        <div class="streak-halo" id="${id}-halo"></div>
        <div class="streak" id="${id}-streak"></div>
        <div class="spark-stage" id="${id}-spark"></div>
        <div class="wordmark">
          <h1 class="display title-xl" id="${id}-title">Kill or be Killed</h1>
          <p class="display title-md" id="${id}-artist">Maphra</p>
          <div class="rule" id="${id}-rule"></div>
          <p class="tag" id="${id}-tag" style="position: static; letter-spacing: 0.26em;">COVER OF JUTES</p>
        </div>
      </div>
    </section>`;
  } else if (s.card === "word") {
    sections += `
    <section class="clip" id="${id}" data-start="${start}" data-duration="${dur}" data-track-index="${i}">
      <div class="scene" id="${id}-in">
        <div class="void-bg"></div>
        <div class="streak-halo" id="${id}-halo"></div>
        <div class="streak" id="${id}-streak"></div>
        <div class="wordmark">
          <h1 class="display title-xl" id="${id}-word">${esc(s.word)}</h1>
        </div>
      </div>
    </section>`;
  } else if (s.card === "end") {
    sections += `
    <section class="clip" id="${id}" data-start="${start}" data-duration="${dur}" data-track-index="${i}">
      <div class="scene" id="${id}-in">
        <div class="void-bg"></div>
        <div class="streak-halo" id="${id}-halo"></div>
        <div class="spark-stage" id="${id}-spark"></div>
        <div class="wordmark">
          <h1 class="display title-xl" id="${id}-word">Maphra</h1>
          <div class="rule" id="${id}-rule"></div>
          <p class="tag" id="${id}-tag" style="position: static; letter-spacing: 0.26em;">KILL OR BE KILLED &middot; COVER OF JUTES</p>
        </div>
      </div>
    </section>`;
  } else {
    const assetName = s.img + "-s" + i;
    const fore = i % 2 === 0 ? "fore-left" : "fore-right";
    const labelSide = s.from === "right" ? "label right" : "label";
    sections += `
    <section class="clip" id="${id}" data-start="${start}" data-duration="${dur}" data-track-index="${i}">
      <div class="scene" id="${id}-in">
        <img class="bg" id="${id}-bg" src="assets/img/${assetName}.jpg" alt="" />
        <div class="grade" style="--tint: ${s.tint || "150, 100, 244"}"></div>
        <div class="scrim"></div>
        <div class="fore ${fore}" id="${id}-fore"></div>
        ${s.ghost ? '<div class="ghost-wrap"><div class="ghost" id="' + id + '-ghost">' + esc(s.ghost) + "</div></div>" : ""}
        ${s.label ? '<div class="' + labelSide + '" id="' + id + '-label">' + labelHtml(s.label) + "</div>" : ""}
        ${s.hit ? '<div class="spark-stage" id="' + id + '-spark"></div>' : ""}
        ${s.title ? '<div class="stage"><h2 class="display title-lg" id="' + id + '-title">' + splitTitle(s.title) + "</h2></div>" : ""}
      </div>
    </section>`;
  }
});

/* ---------------- timeline ---------------- */
const tlLines = [];
shots.forEach((s, i) => {
  const id = "sh" + i;
  const next = shots[i + 1];
  const xfadeOut = XFADE.has(i) && next;
  const m = M[s.motion] || M.driftL;

  if (s.card) {
    if (i !== 0) {
      tlLines.push(`      tl.fromTo("#${id}-in", { opacity: 0 }, { opacity: 1, duration: ${XF.toFixed(2)}, ease: "power2.out" }, ${s.start.toFixed(2)});`);
    }
    if (s.card === "title") {
      tlLines.push(`      tl.fromTo("#${id}-rule", { scaleX: 0.2 }, { scaleX: 1, duration: 1.2, ease: "expo.out" }, ${(s.start + 0.25).toFixed(2)});`);
      tlLines.push(`      tl.fromTo("#${id}-title .ch:first-child", { scale: 1.12, filter: "blur(5px)" }, { scale: 1, filter: "blur(0px)", duration: 0.75, ease: "power3.out" }, ${(s.start + 0.08).toFixed(2)});`);
      tlLines.push(`      tl.fromTo("#${id}-title .ch:not(:first-child)", { opacity: 0, y: 54, scale: 1.25, filter: "blur(12px)" }, { opacity: 1, y: 0, scale: 1, filter: "blur(0px)", duration: 0.85, ease: "power4.out", stagger: 0.05 }, ${(s.start + 0.42).toFixed(2)});`);
      tlLines.push(`      tl.fromTo("#${id}-artist .ch", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.9, ease: "back.out(1.7)", stagger: 0.045 }, ${(s.start + 2.3).toFixed(2)});`);
      tlLines.push(`      tl.fromTo("#${id}-tag", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.9, ease: "circ.out" }, ${(s.start + 3.0).toFixed(2)});`);
    } else if (s.card === "word") {
      tlLines.push(`      tl.fromTo("#${id}-word .ch", { opacity: 0, scale: 1.9, y: -40, filter: "blur(16px)" }, { opacity: 1, scale: 1, y: 0, filter: "blur(0px)", duration: 0.5, ease: "back.out(2.4)", stagger: 0.05 }, ${(s.start + 0.18).toFixed(2)});`);
    } else {
      tlLines.push(`      tl.fromTo("#${id}-word .ch", { opacity: 0, y: 40, filter: "blur(10px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.0, ease: "power3.out", stagger: 0.075 }, ${(s.start + 0.4).toFixed(2)});`);
      tlLines.push(`      tl.fromTo("#${id}-rule", { scaleX: 0.25 }, { scaleX: 1, duration: 1.1, ease: "expo.out" }, ${(s.start + 1.1).toFixed(2)});`);
      tlLines.push(`      tl.fromTo("#${id}-tag", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.9, ease: "circ.out" }, ${(s.start + 1.5).toFixed(2)});`);
    }
    const haloIn = s.card === "end" ? 0.1 : 0.15;
    tlLines.push(`      tl.fromTo("#${id}-halo", { scaleX: 0.15, opacity: 0 }, { scaleX: 1, opacity: 1, duration: 1.3, ease: "power3.out" }, ${(s.start + haloIn).toFixed(2)});`);
    tlLines.push(`      tl.fromTo("#${id}-streak", { scaleX: 0, opacity: 0 }, { scaleX: 1, opacity: 1, duration: 1.0, ease: "expo.out" }, ${(s.start + haloIn).toFixed(2)});`);
    tlLines.push(`      tl.to("#${id}-streak", { opacity: 0, duration: 1.1, ease: "power2.in" }, ${(s.start + s.dur - 1.3).toFixed(2)});`);
    tlLines.push(`      tl.to("#${id}-halo", { opacity: 0, duration: 1.2, ease: "power2.in" }, ${(s.start + s.dur - 1.3).toFixed(2)});`);
    if (xfadeOut) {
      tlLines.push(`      tl.to("#${id}-in", { opacity: 0, duration: ${XF.toFixed(2)}, ease: "power2.inOut" }, ${(s.start + s.dur).toFixed(2)});`);
    }
    return;
  }

  /* photo shot */
  const ent = xfadeOut ? s.start : s.start;
  if (xfadeOut) {
    tlLines.push(`      tl.fromTo("#${id}-in", { opacity: 0 }, { opacity: 1, duration: ${XF.toFixed(2)}, ease: "power2.out" }, ${ent.toFixed(2)});`);
  }
  if (m.persp) {
    tlLines.push(`      tl.set("#${id}-bg", { transformPerspective: ${m.persp} });`);
  }
  if (m.fast) {
    tlLines.push(`      tl.fromTo("#${id}-bg", ${JSON.stringify(m.from)}, ${JSON.stringify(m.to)}, { duration: 0.55, ease: "expo.out", immediateRender: false }, ${ent.toFixed(2)});`);
    tlLines.push(`      tl.to("#${id}-bg", { scale: 1.14, x: 40, duration: ${(s.dur - 0.55).toFixed(2)}, ease: "none" }, ${(ent + 0.55).toFixed(2)});`);
  } else {
    tlLines.push(`      tl.fromTo("#${id}-bg", ${JSON.stringify(m.from)}, ${JSON.stringify(m.to)}, { duration: ${s.dur.toFixed(2)}, ease: "none" }, ${ent.toFixed(2)});`);
  }
  /* parallax foreground */
  const dir = i % 2 === 0 ? 1 : -1;
  tlLines.push(`      tl.fromTo("#${id}-fore", { x: ${dir * 70} }, { x: ${dir * -70}, duration: ${s.dur.toFixed(2)}, ease: "none" }, ${ent.toFixed(2)});`);
  if (s.ghost) {
    tlLines.push(`      tl.fromTo("#${id}-ghost", { x: 160, rotation: -3 }, { x: -160, rotation: 3, duration: ${s.dur.toFixed(2)}, ease: "none" }, ${ent.toFixed(2)});`);
  }
  if (s.label) {
    const EASES = ["expo.out", "back.out(1.6)", "power4.out", "circ.out", "elastic.out(1, 0.6)"];
    const ease = EASES[i % EASES.length];
    const offs = { left: { x: -60, y: 0 }, right: { x: 60, y: 0 }, below: { x: 0, y: 46 } };
    const o = offs[s.from] || offs.left;
    const delay = 0.16 + (i % 3) * 0.12;
    tlLines.push(`      tl.fromTo("#${id}-label", { opacity: 0, x: ${o.x}, y: ${o.y}, filter: "blur(6px)" }, { opacity: 1, x: 0, y: 0, filter: "blur(0px)", duration: 0.62, ease: "${ease}" }, ${(ent + delay).toFixed(2)});`);
  }
  if (s.title) {
    tlLines.push(`      tl.fromTo("#${id}-title .ch", { opacity: 0, scale: 2.1, y: -46, filter: "blur(16px)" }, { opacity: 1, scale: 1, y: 0, filter: "blur(0px)", duration: 0.52, ease: "back.out(2.6)", stagger: 0.03 }, ${(ent + 0.06).toFixed(2)});`);
  }
  if (s.hit) {
    tlLines.push(`      tl.fromTo("#${id}-in", { scale: 1.06 }, { scale: 1, duration: 0.5, ease: "expo.out" }, ${ent.toFixed(2)});`);
  }
  if (xfadeOut) {
    tlLines.push(`      tl.to("#${id}-in", { opacity: 0, duration: ${XF.toFixed(2)}, ease: "power2.inOut" }, ${(s.start + s.dur).toFixed(2)});`);
  }
});

/* hits: flash + exposure */
HITS.forEach((t) => {
  tlLines.push(`      tl.fromTo("#flash", { opacity: 0 }, { opacity: 0.5, duration: 0.04, ease: "none", immediateRender: false }, ${t.toFixed(2)});`);
  tlLines.push(`      tl.to("#flash", { opacity: 0, duration: 0.6, ease: "power2.out" }, ${(t + 0.05).toFixed(2)});`);
});

/* ---------------- html ---------------- */
const html = `<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1920, height=1080" />
    <title>MAPHRA — Kill or be Killed (cover de Jutes) — v2</title>
    <script src="assets/js/gsap.min.js"></script>
    <script src="media/audio-data.js"></script>
    <style>
${css}
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="${DURATION}" data-width="1920" data-height="1080" data-fps="${FPS}">
${sections}
      <div class="bloom" id="bloom"></div>
      <div class="fog" id="fog-a"></div>
      <div class="fog" id="fog-b" style="opacity: 0.34;"></div>
      <div class="shaft" id="shaft-a"></div>
      <div class="shaft-b" id="shaft-b"></div>
      <div id="embers"></div>
      <div class="exposure" id="exposure"></div>
      <div class="flash" id="flash"></div>
      <div class="grain" id="grain-a"></div>
      <div class="grain-b" id="grain-b"></div>
      <div class="vignette" id="vignette"></div>
      <audio id="track" src="media/track.mp3" data-start="0" data-duration="${DURATION}" data-track-index="99" data-volume="1"></audio>
    </div>
    <script>
      const DURATION = ${DURATION};
      const tl = gsap.timeline({ paused: true });

      const prand = (n) => {
        const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
        return x - Math.floor(x);
      };

      /* deterministic split for blackletter titles */
      document.querySelectorAll(".display .ch, .display .sp").forEach(() => {});
      document.querySelectorAll(".display").forEach((el) => {
        if (el.querySelector(".ch")) return;
        const text = el.textContent.replace(/\s+/g, " ").trim();
        el.textContent = "";
        for (const ch of text) {
          const span = document.createElement("span");
          if (ch === " ") { span.className = "sp"; span.innerHTML = "&nbsp;"; }
          else { span.className = "ch"; span.textContent = ch; }
          span.setAttribute("data-layout-allow-occlusion", "");
          el.appendChild(span);
        }
      });
      document.querySelectorAll(".label, .tag, .rule, .ghost, .void-bg").forEach((el) => {
        el.setAttribute("data-layout-allow-occlusion", "");
      });
      document.getElementById("vignette").setAttribute("data-layout-allow-occlusion", "");
      document.getElementById("flash").setAttribute("data-layout-allow-occlusion", "");
      document.getElementById("exposure").setAttribute("data-layout-allow-occlusion", "");

      /* ---------------- ambers ---------------- */
      const emberHost = document.getElementById("embers");
      for (let i = 0; i < 52; i++) {
        const el = document.createElement("div");
        el.className = "ember";
        const size = 3 + prand(i * 23 + 4) * 6;
        el.style.width = size + "px";
        el.style.height = size + "px";
        emberHost.appendChild(el);
        const dur = 9 + prand(i * 13 + 5) * 13;
        const delay = prand(i * 17 + 3) * (DURATION - dur);
        const reps = Math.max(0, Math.floor((DURATION - delay) / dur) - 1);
        const x0 = prand(i * 29 + 11) * 1920;
        const drift = (prand(i * 31 + 13) * 2 - 1) * 260;
        tl.fromTo(el, { x: x0, y: 1120 }, { x: x0 + drift, y: -100, duration: dur, ease: "none", repeat: reps }, delay);
        tl.fromTo(el, { opacity: 0 }, { opacity: 0.55, duration: dur * 0.4, ease: "sine.inOut", repeat: reps, yoyo: true }, delay);
      }

      /* ---------------- spark bursts ---------------- */
      function burst(stageId, at, count, palette) {
        const stage = document.getElementById(stageId);
        if (!stage) return;
        const parts = [];
        for (let i = 0; i < count; i++) {
          const el = document.createElement("div");
          el.className = "spark";
          const size = 3 + prand(i * 7 + 2) * 6;
          el.style.width = size + "px";
          el.style.height = size + "px";
          el.style.background = palette[i % palette.length];
          stage.appendChild(el);
          const angle = -Math.PI / 2 + (prand(i * 5 + 1) * 2 - 1) * 1.35;
          const speed = 260 + prand(i * 11 + 7) * 560;
          parts.push({ el, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, spin: (prand(i * 3 + 9) * 2 - 1) * 560 });
        }
        const state = { T: 0 };
        const FLIGHT = 1.7, GRAVITY = 900;
        tl.to(state, {
          T: 1, duration: FLIGHT, ease: "none",
          onUpdate() {
            const T = state.T;
            for (const p of parts) {
              const x = p.vx * T * FLIGHT;
              const y = p.vy * T * FLIGHT + 0.5 * GRAVITY * T * T * FLIGHT;
              const fade = T > 0.68 ? Math.max(0, 1 - (T - 0.68) / 0.32) : 1;
              p.el.style.transform = "translate(" + x + "px," + y + "px) rotate(" + p.spin * T * FLIGHT + "deg)";
              p.el.style.opacity = String(fade);
            }
          },
        }, at);
      }
      burst("sh0-spark", 0.9, 46, ["#efe7fb", "#b892ff", "#8f6ad1"]);
      burst("sh10-spark", 65.9, 54, ["#efe7fb", "#b892ff", "#8f6ad1"]);
      burst("sh21-spark", 137.3, 60, ["#efe7fb", "#b892ff", "#8f6ad1"]);
      burst("sh23-spark", 145.0, 58, ["#efe7fb", "#b892ff", "#8f6ad1"]);
      burst("sh25-spark", 149.6, 50, ["#efe7fb", "#b892ff"]);
      burst("sh30-spark", 176.7, 66, ["#efe7fb", "#b892ff", "#8f6ad1"]);
      burst("sh34-spark", 197.2, 40, ["#efe7fb", "#b892ff"]);

      /* ---------------- shot choreography ---------------- */
${tlLines.join("\n")}

      /* ---------------- global moving layers ---------------- */
      tl.to("#fog-a", { x: 240, y: -60, duration: DURATION, ease: "none" }, 0);
      tl.to("#fog-b", { x: -260, y: 80, duration: DURATION, ease: "none" }, 0);
      tl.to("#shaft-a", { x: 1500, rotation: 9, duration: 9.5, ease: "sine.inOut", repeat: 20, yoyo: true }, 0);
      tl.to("#shaft-a", { y: 120, duration: 7.5, ease: "sine.inOut", repeat: 26, yoyo: true }, 0);
      tl.to("#shaft-b", { x: -1400, rotation: -12, duration: 11.5, ease: "sine.inOut", repeat: 16, yoyo: true }, 0);
      tl.to("#shaft-b", { y: -160, duration: 8.5, ease: "sine.inOut", repeat: 23, yoyo: true }, 0);
      tl.to("#bloom", { scale: 1.22, rotation: 12, duration: 12, ease: "sine.inOut", repeat: 15, yoyo: true }, 0);
      tl.fromTo("#grain-b", { opacity: 0.015 }, { opacity: 0.055, duration: 2.3, ease: "steps(6)", repeat: 43, yoyo: true }, 0);

      /* ---------------- audio reactive layer (pure function of time) ---------------- */
      const AUDIO = window.__AUDIO_DATA;
      const bloom = document.getElementById("bloom");
      const shaftA = document.getElementById("shaft-a");
      const shaftB = document.getElementById("shaft-b");
      const fogA = document.getElementById("fog-a");
      const fogB = document.getElementById("fog-b");
      const grainA = document.getElementById("grain-a");
      const exposure = document.getElementById("exposure");
      const vignette = document.getElementById("vignette");

      function applyReactive(t) {
        if (!AUDIO) return;
        const idx = Math.max(0, Math.min(AUDIO.totalFrames - 1, Math.round(t * AUDIO.fps)));
        const f = AUDIO.frames[idx];
        if (!f) return;
        const b = f.b;
        const bass = (b[0] + b[1] + b[2]) / 3;
        const mid = (b[5] + b[6] + b[7] + b[8]) / 4;
        const tre = (b[12] + b[13] + b[14] + b[15]) / 4;
        bloom.style.opacity = (0.28 + bass * 0.85).toFixed(3);
        shaftA.style.opacity = (0.16 + bass * 0.55).toFixed(3);
        shaftB.style.opacity = (0.10 + tre * 0.50).toFixed(3);
        fogA.style.opacity = (0.30 + mid * 0.40).toFixed(3);
        fogB.style.opacity = (0.18 + bass * 0.30).toFixed(3);
        grainA.style.opacity = (0.035 + tre * 0.085).toFixed(3);
        exposure.style.opacity = Math.max(0, (f.r - 0.16) * 0.55).toFixed(3);
        vignette.style.opacity = (0.72 + bass * 0.28).toFixed(3);
      }

      const reactState = { t: 0 };
      tl.to(reactState, { t: 1, duration: DURATION, ease: "none", onUpdate: () => applyReactive(tl.time()) }, 0);
      applyReactive(0);

      window.__timelines["main"] = tl;
      tl.seek(0);
    </script>
  </body>
</html>
`;

fs.writeFileSync(path.join(PROJ, "index.html"), html);
console.log("wrote index.html", html.length, "bytes;", shots.length, "shots; audio frames", audio.totalFrames);
