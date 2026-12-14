// Hooks that run /check after Claude edits code (wired in .claude/settings.json).
//   mark: PostToolUse on Edit|Write|MultiEdit. Remembers that Claude edited a code file this turn.
//   stop: Stop. If Claude edited code this turn, tells Claude to run /check before finishing.
// The marker is deleted before blocking, so the Stop after /check lets Claude finish: no loop.
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, isAbsolute, join, relative, sep } from 'node:path'

const root = process.env.CLAUDE_PROJECT_DIR ?? process.cwd()
const marker = join(root, '.review', 'claude-edited')
const isCode = (path) => /\.(ts|tsx|js|jsx|mjs|cjs)$/.test(path)
// Proposals (.claude/skills/propose) are written outside the project; only edits inside it need /check.
const isInProject = (path) => {
  const rel = relative(root, path)
  return rel !== '' && !isAbsolute(rel) && rel !== '..' && !rel.startsWith(`..${sep}`)
}

const input = JSON.parse(readFileSync(0, 'utf8') || '{}')

if (process.argv[2] === 'mark') {
  const path = input.tool_input?.file_path ?? ''
  if (isCode(path) && isInProject(path)) {
    mkdirSync(dirname(marker), { recursive: true })
    writeFileSync(marker, `${path}\n`, { flag: 'a' })
  }
}

if (process.argv[2] === 'stop' && existsSync(marker)) {
  rmSync(marker)
  const reason =
    'You edited code files this turn. Before finishing, run the check skill ' +
    '(.claude/skills/check/SKILL.md) on the changes and report its one-line result.'
  process.stdout.write(JSON.stringify({ decision: 'block', reason }))
}
