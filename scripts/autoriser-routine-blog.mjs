// À lancer UNE fois, par David lui-même : ajoute à ~/.claude/settings.json les
// gestes de la routine d'articles, pour qu'aucune fenêtre d'autorisation ne
// s'ouvre avant « Tu as relu ? Je publie ? ». Garde une copie de l'ancien
// fichier (settings.json.avant-routine-blog) et n'ajoute que ce qui manque.
//
//   node /Users/bertranddavid/Projets/lespritbois/scripts/autoriser-routine-blog.mjs
import { readFileSync, writeFileSync, copyFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

const fichier = join(homedir(), '.claude', 'settings.json');
const scripts = '/Users/bertranddavid/Projets/lespritbois/scripts';

const regles = [
  // Les trois scripts de la routine : un geste chacun.
  `Bash(${scripts}/test-cadence.sh)`,
  `Bash(${scripts}/image-blog.sh *)`,
  `Bash(${scripts}/publier-article.sh *)`,
  // Commit du README après publication.
  'Bash(git push origin main)',
  // Vérification des faits et sources.
  'WebSearch',
  'WebFetch',
  // Demande d'indexation dans Search Console.
  'mcp__claude-in-chrome__tabs_context_mcp',
  'mcp__claude-in-chrome__tabs_create_mcp',
  'mcp__claude-in-chrome__tabs_close_mcp',
  'mcp__claude-in-chrome__navigate',
  'mcp__claude-in-chrome__computer',
  'mcp__claude-in-chrome__browser_batch',
  'mcp__claude-in-chrome__find',
  'mcp__claude-in-chrome__read_page',
  'mcp__claude-in-chrome__get_page_text',
];

const reglages = JSON.parse(readFileSync(fichier, 'utf8'));
reglages.permissions ??= {};
reglages.permissions.allow ??= [];
const deja = new Set(reglages.permissions.allow);
const ajouts = regles.filter((r) => !deja.has(r));

if (ajouts.length === 0) {
  console.log('Rien à ajouter : tout est déjà autorisé.');
} else {
  copyFileSync(fichier, fichier + '.avant-routine-blog');
  reglages.permissions.allow.push(...ajouts);
  writeFileSync(fichier, JSON.stringify(reglages, null, 2) + '\n');
  console.log(`${ajouts.length} autorisations ajoutées :`);
  for (const r of ajouts) console.log('  + ' + r);
  console.log('Copie de l\'ancien fichier : ' + fichier + '.avant-routine-blog');
}
