import fs from 'node:fs';
import path from 'node:path';

const inputPath = path.join(process.cwd(), 'style.css');
const outputPath = path.join(process.cwd(), 'style.min.css');

const css = fs.readFileSync(inputPath, 'utf8');
const minified = css
  .replace(/\/\*[\s\S]*?\*\//g, '')
  .replace(/\s+/g, ' ')
  .replace(/\s*([{}:;,>~+])\s*/g, '$1')
  .replace(/;}/g, '}')
  .trim();

fs.writeFileSync(outputPath, minified + '\n', 'utf8');
console.log(`Minified style.css (${css.length} B) -> style.min.css (${minified.length} B)`);
