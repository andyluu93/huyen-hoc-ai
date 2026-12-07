#!/usr/bin/env node
// Junction-safe launcher: resolves the real path of this skill folder, then runs the repo CLI.
// Usage: node "<skill dir>/chay.js" [lich|bat-tu|tu-vi|kinh-dich] --flags...
import { realpathSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const MAC_DINH = 'kinh-dich';
const CHO_PHEP = ['lich', 'bat-tu', 'tu-vi', 'kinh-dich'];
const args = process.argv.slice(2);
const mon = CHO_PHEP.includes(args[0]) ? args.shift() : MAC_DINH;
const here = dirname(realpathSync(fileURLToPath(import.meta.url)));
const cli = join(here, '..', '..', 'cli', `${mon}.js`);
const r = spawnSync(process.execPath, [cli, ...args], { stdio: 'inherit' });
process.exit(r.status ?? 1);