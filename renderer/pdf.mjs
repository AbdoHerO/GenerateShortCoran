// Print a local HTML file to an A4 PDF with the same browser the renderer uses.
// node renderer/pdf.mjs <in.html> <out.pdf>
import { launchBrowser } from './browser.mjs';
import { pathToFileURL } from 'node:url';
import path from 'node:path';

const [inp, out] = process.argv.slice(2);
const browser = await launchBrowser();
const page = await browser.newPage();
await page.goto(pathToFileURL(path.resolve(inp)).href);
await page.evaluate(() => document.fonts.ready);
await page.pdf({ path: out, format: 'A4', printBackground: true, margin: { top: '8mm', bottom: '8mm', left: '8mm', right: '8mm' } });
await browser.close();
console.log(out);
