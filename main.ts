// When the Mountain Calls — hand-in program (Node 22, stdlib only).
// Copies game/ + screenshots/ beside this file into the output directory and
// writes dossier.json with the vendored make.fun game library, unchanged.
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';

const root = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate's caps for this bounty (mirrored so the dossier matches byte for byte).
const GATE = {
  text_max_bytes: 163840,
  screenshots_max: 4,
  screenshot_max_bytes: 262144,
  game_max_files: 993,
  game_max_bytes: 50331648,
  path_max_bytes: 1000,
};

function stage(name: string, required: boolean): void {
  const src = join(root, name);
  if (!existsSync(src)) {
    if (required) throw new Error(`missing ${name}/ beside main.ts`);
    return;
  }
  cpSync(src, join(out, name), { recursive: true, force: true });
}

function main(): void {
  mkdirSync(out, { recursive: true });
  stage('game', true); // the game itself is never optional
  stage('screenshots', false); // judge sheet; absence is a gate refusal, not a crash
  try {
    const dossier = buildDossier(out, GATE);
    const dossierPath = join(out, 'dossier.json');
    writeFileSync(dossierPath, dossier);
    console.log(`Mountain staged in ${out} (dossier.json ${dossier.length} bytes)`);
  } catch (err) {
    if (err instanceof DossierError) {
      console.error(`dossier refused: ${err.message}`);
      process.exitCode = 1;
      return;
    }
    throw err;
  }
}

main();
