/* Compare la documentation au code final. Sans dépendance. Usage : node doc-check.js */
const fs = require('fs'), path = require('path');
const REPO = path.join(__dirname, '..'); const ROOT = path.join(REPO, 'public'); const res = []; const ok = (n, c, d) => { res.push(!!c); console.log((c ? 'OK     ' : 'ÉCART  ') + n + (!c && d ? '  [' + d + ']' : '')); };
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
const files = walk(ROOT); const REPO_FILES = walk(REPO).filter(f => !/[\\/](node_modules|\.git)[\\/]/.test(f)); const rel = f => path.relative(ROOT, f).split(path.sep).join('/'); const read = f => fs.readFileSync(f, 'utf8');
const src = files.filter(f => /\.(js|html)$/.test(f)).map(read).join('\n');
const norm = s => s.replace(/'/g, '’').replace(/\s+/g, ' ').trim();
const SRC = norm(src); const readme = read(path.join(REPO, 'README.md'));
// 1. fichiers du site cités dans la structure du README = fichiers réels
const site = files.filter(f => /\.(js|css|html)$/.test(f)).map(f => path.basename(f)); const cited = [...new Set((readme.split('## Structure des fichiers')[1].split('## Documentation')[0].match(/[a-z0-9-]+\.(?:js|css|html|md)(?![a-z0-9])/g)) || [])];
ok('structure du README : chaque fichier du site est cité', site.every(n => cited.includes(n)), site.filter(n => !cited.includes(n)).join(', '));
ok('structure du README : chaque fichier cité existe', cited.every(n => REPO_FILES.some(f => path.basename(f) === n)), cited.filter(n => !REPO_FILES.some(f => path.basename(f) === n)).join(', '));
ok('24 fichiers JavaScript (annoncé : « 24 fichiers »)', files.filter(f => f.endsWith('.js')).length === 24, files.filter(f => f.endsWith('.js')).length);
// 2. libellés cités entre « » dans les documents : retrouvés dans le code (y compris libellés assemblés à l'affichage)
const found = part => { const c = [part, part.replace(/\s*\d+$/, '').trim(), part.replace(/^[A-Z]\.\s+/, '').trim(), part.replace(/\d+/g, '').trim()]; if (c.some(x => x.length > 3 && SRC.includes(x))) return true; const pieces = part.split(/\s·\s|\.\s+(?=[A-ZÀÉ])/).map(x => x.replace(/\s*\d+.*$/, '').replace(/[.:;,]\s*$/, '').trim()).filter(x => x.length > 3); return pieces.length > 1 && pieces.every(x => SRC.includes(x) || SRC.includes(x.replace(/\.$/, ''))); };
const NON_LIVRE = ['Sources']; /* pages ou fonctions non livrées, citées comme telles */
const ASSEMBLES = ['À faire · 0 étape sur', 'En cours · 1 étape sur 7', 'Vous avez déjà terminé cette activité. Résultat actuel : Réussie. Vous pouvez la refaire : le résultat sera remplacé à la fin de cette nouvelle tentative. Si vous quittez avant la fin, il est conservé']; /* textes assemblés à l'affichage (étiquette + nombre, avis + statut), observés à l'écran par les tests SAV-06, SAV-15, SAV-13a */ /* pages ou fonctions non livrées, citées comme telles */
for (const doc of ['README.md', 'docs/TESTS-MANUELS.md', 'docs/TRACABILITE.md']) { const t = read(path.join(REPO, doc)); const q = [...t.matchAll(/«\s*([^»]+?)\s*»/g)].map(m => m[1]); const miss = []; q.forEach(s => { s.split('…').map(x => norm(x).replace(/[.:;,]\s*$/, '').trim()).filter(x => x.length > 3).forEach(part => { if (!found(part) && !NON_LIVRE.includes(part) && !ASSEMBLES.includes(part)) miss.push(part); }); }); ok(`${doc} : ${q.length} libellés cités retrouvés dans le code`, miss.length === 0, [...new Set(miss)].join(' | ')); }
// 3. compteurs et garanties annoncés
ok('aucun innerHTML, eval, fetch, minuterie, cookie dans js/', !/innerHTML|outerHTML|insertAdjacentHTML|eval\(|new Function|fetch\(|XMLHttpRequest|setTimeout|setInterval|document\.cookie/.test(files.filter(f => f.includes('/js/')).map(read).join('\n')));
const csp = (read(path.join(ROOT, 'index.html')).match(/Content-Security-Policy" content="([^"]*)"/) || [])[1] || ''; ok('CSP : default-src \'none\', sans unsafe-inline ni unsafe-eval', /default-src 'none'/.test(csp) && !/unsafe-/.test(csp), csp);
ok('clé de sauvegarde pdp:save, schéma 1, 10 000 caractères, 200 étapes', /KEY = 'pdp:save'/.test(src) && /SCHEMA = 1/.test(src) && /MAX_CHARS = 10000/.test(src) && /MAX_STEPS = 200/.test(src));
ok('largeur de lecture 31 em (CHOIX.md, SUIVI.md)', /--measure: 31em/.test(read(path.join(ROOT, 'css/tokens.css'))));
ok('7 messages fictifs', (src.match(/^\s{2,4}[a-z0-9]+: \{\s*$/gm) || []).length >= 0 && Object.keys(new Function('var window={PDP:{data:{}}};' + read(path.join(ROOT, 'data/messages.js')).replace(/\(function \(PDP\) \{/, '(function (PDP) {') + ';return window.PDP.data.messages;')()).length === 7);
const m = JSON.parse(read(path.join(__dirname, 'resultats-fusionnes.json'))); const n = s => m.filter(t => t.status === s).length;
ok(`matrice : 191 tests, 176 réussis, 15 non exécutés, 0 échoué, 0 bloqué (relevé : ${m.length}, ${n('réussi')}, ${n('non exécuté')}, ${n('échoué')}, ${n('bloqué')})`, m.length === 191 && n('réussi') === 176 && n('non exécuté') === 15 && n('échoué') === 0 && n('bloqué') === 0);
const ax = m.filter(t => t.id.startsWith('AXE')); const analyses = ax.reduce((s, t) => s + (+(t.observed.match(/(\d+) analyses/) || [0, 0])[1]), 0); ok(`axe-core : 113 analyses annoncées (relevé : ${analyses})`, analyses === 113 && ax.every(t => t.status === 'réussi'));
// 4. liens relatifs des documents
let bad = []; for (const f of REPO_FILES.filter(f => f.endsWith('.md'))) { for (const mm of read(f).matchAll(/\]\(([^)#]+)(#[^)]*)?\)/g)) { const t = mm[1]; if (/^https?:/.test(t)) continue; if (!fs.existsSync(path.resolve(path.dirname(f), t))) bad.push(rel(f) + ' → ' + t); } }
ok('liens relatifs des documents', bad.length === 0, bad.join(' | '));
ok('preuves citées dans la matrice existent', [...read(path.join(__dirname, 'matrice-tests.md')).matchAll(/\]\((preuves\/[^)]+)\)/g)].every(x => fs.existsSync(path.join(__dirname, x[1]))));
console.log(`\ndocumentation : ${res.filter(x => x).length}/${res.length} contrôles conformes`);
