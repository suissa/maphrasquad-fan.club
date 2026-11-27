import fs from "node:fs";
const p = "D:/www/Freelas/_____suissadev/Maphra/kob-clip/build.mjs";
let s = fs.readFileSync(p, "utf8");
const MAP = {
  "12.0": "makeup-zoomc", "18.0": "singer-zoomc", "30.3": "anime-gothic-wide",
  "38.0": "anime-gothic-zoomr", "46.0": "cathedral-zoomc", "60.0": "makeup-zooml",
  "65.8": "cathedral-zoomr", "76.0": "singer-zoomr", "84.0": "anime-gothic-zoomc",
  "105.0": "makeup-zoomc", "113.0": "anime-gothic-zoomr", "120.0": "singer-zoomr",
  "127.0": "cathedral-zoomc", "137.1": "cemetery-zoomr", "142.3": "singer-zoomr",
  "149.5": "anime-gothic-zoomr", "153.0": "cemetery-zoomc", "160.0": "anime-cantora-wide",
  "168.0": "anime-cantora-zoomc", "186.0": "makeup-zooml", "193.0": "cemetery-zoomr",
};
let n = 0;
s = s.replace(/start: ([\d.]+), dur: ([\d.]+), img: "([^"]+)"/g, (m, st, du, img) => {
  if (MAP[st]) { n++; return 'start: ' + st + ', dur: ' + du + ', img: "' + MAP[st] + '"'; }
  return m;
});
fs.writeFileSync(p, s);
console.log("patched", n, "shots");
