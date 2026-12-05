import * as shared from './shared.mjs';
const { ROOT, readFileSync, writePage, join } = shared;
export function generateMaphraGrowthzPage() {
  writePage('MaphraGrowthz/Index.html', readFileSync(join(ROOT, 'src', 'MaphraGrowthz', 'Index.html'), 'utf8'));
}
