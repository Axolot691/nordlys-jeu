// Remplit modele.html : node fabrique.mjs <version> <dossier des deux zips>  -> index.html et version.json
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
const [version, dir] = process.argv.slice(2), info = n => { const b = readFileSync(`${dir}/NORDLYS-${n}.zip`); return [Math.round(b.length / 1e6), createHash('sha256').update(b).digest('hex')]; };
const [twin, swin] = info('Windows'), [tmac, smac] = info('Mac'), v = { version, twin, swin, tmac, smac, base: `https://github.com/Axolot691/nordlys-jeu/releases/download/v${version}` };
writeFileSync('index.html', readFileSync('modele.html', 'utf8').replace(/\{\{(\w+)\}\}/g, (_, k) => { if (!(k in v)) throw new Error(k); return v[k]; }));
writeFileSync('version.json', JSON.stringify({ version, windows: { sha256: swin }, mac: { sha256: smac } }) + '\n');
