import * as shared from './shared.mjs';
const { ROOT, readFileSync, writePage } = shared;
export function generateMaphraGrowthzPage() {
  writePage('MaphraGrowthz/Index.html', readFileSync(join(ROOT, 'src', 'MaphraGrowthz', 'Index.html'), 'utf8'));
}
