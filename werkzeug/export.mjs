// Baut aus dem Quellordner des Trainers die Inhaltsdatei. node werkzeug/export.mjs <Quellordner> <Zielordner außerhalb des Repos>
import fs from 'node:fs';
import path from 'node:path';
const [src, out] = process.argv.slice(2);
if (!src || !out) throw new Error('Aufruf: node werkzeug/export.mjs <Quellordner> <Zielordner>');
const read = f => fs.readFileSync(path.join(src, f), 'utf8');
const html = read('index.html');
const css = html.match(/<style>([\s\S]*?)<\/style>/)[1];
const rest = html.slice(html.indexOf('<body>') + 6, html.lastIndexOf('</body>'));
const scripts = [], re = /<script(?:\s+src="([^"]+)")?>([\s\S]*?)<\/script>/g;
for (const [, file, inline] of rest.matchAll(re)) scripts.push([file || 'inline', file ? read(file) : inline]);
const body = rest.replace(re, '').replace(/<!--[\s\S]*?-->/g, '').trim();
const stand = new Date(Math.max(...['index.html', ...scripts.map(s => s[0]).filter(n => n !== 'inline')].map(f => fs.statSync(path.join(src, f)).mtimeMs))).toISOString().slice(0, 10);
fs.mkdirSync(out, { recursive: true });
const file = path.join(out, 'ekg-trainer-inhalte.txt');
fs.writeFileSync(file, JSON.stringify({ app: 'ekg-trainer', stand, css, body, scripts }));
console.log(file, stand, scripts.length, 'Skripte', fs.statSync(file).size, 'Bytes');
