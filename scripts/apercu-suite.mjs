// Aperçu local de la landing telle qu'elle sera quand la suite (Connect, Media) sera en ligne :
// badges « Disponible » et boutons de connexion pointés vers l'app d'essai locale (npm run suite:essai dans genz-brain).
// Usage : node scripts/apercu-suite.mjs [port]   (3100 par défaut)
import { spawn } from 'node:child_process'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const racine = join(dirname(fileURLToPath(import.meta.url)), '..')
const port = process.argv[2] || '3100'
const env = {
  ...process.env,
  NEXT_PUBLIC_SUITE_LIVE: '1',
  NEXT_PUBLIC_BRAIN_URL: process.env.NEXT_PUBLIC_BRAIN_URL || 'http://localhost:3090',
}
const next = join(racine, 'node_modules', 'next', 'dist', 'bin', 'next')
spawn(process.execPath, [next, 'dev', '-p', port], { stdio: 'inherit', env, cwd: racine }).on('exit', (code) => process.exit(code ?? 0))
