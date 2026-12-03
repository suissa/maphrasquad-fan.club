const fs = require('fs');
const path = require('path');

const repoDist = path.resolve(__dirname, '../dist');
const parentDir = path.resolve(__dirname, '../../purecore-one-decorator-4-all');
const parentDist = path.join(parentDir, 'dist');

if (fs.existsSync(parentDir)) {
  if (!fs.existsSync(parentDist)) fs.mkdirSync(parentDist, { recursive: true });
  fs.copyFileSync(path.join(repoDist, 'index.js'), path.join(parentDist, 'index.js'));
  fs.copyFileSync(path.join(repoDist, 'index.d.ts'), path.join(parentDist, 'index.d.ts'));
}
