// Adds a contract card (Does / Input / Output / Gotcha) to the hover of a library
// function. Cards live in contracts/<package>.md. A missing card is written on
// request by `claude -p`, which reads the package's code in node_modules.
const vscode = require('vscode')
const { spawn } = require('node:child_process')
const fs = require('node:fs')
const path = require('node:path')

const WRITE_COMMAND = 'contractHover.writeCard'
const LANGUAGES = ['typescript', 'typescriptreact', 'javascript', 'javascriptreact']
// Built-ins (sort, fetch, Date) resolve to TypeScript's lib files, whose own hover already documents them.
const SKIPPED_PACKAGES = new Set(['typescript'])
const TIMEOUT_MS = 180_000

// "pkg:name" of cards being written right now, so a second click doesn't start a second run.
const writing = new Set()

function activate(context) {
  context.subscriptions.push(
    vscode.languages.registerHoverProvider(LANGUAGES, { provideHover }),
    vscode.commands.registerCommand(WRITE_COMMAND, writeCard),
  )
}

async function provideHover(document, position) {
  const range = document.getWordRangeAtPosition(position)
  const folder = vscode.workspace.getWorkspaceFolder(document.uri)
  if (!range || !folder) return null
  const pkg = await packageOf(document.uri, position)
  if (!pkg || SKIPPED_PACKAGES.has(pkg)) return null

  const target = { root: folder.uri.fsPath, pkg, name: document.getText(range) }
  const markdown = new vscode.MarkdownString(hoverText(target))
  markdown.isTrusted = { enabledCommands: [WRITE_COMMAND] }
  return new vscode.Hover(markdown, range)
}

function hoverText(target) {
  const card = readCard(target)
  if (card) return cardText(card, target)
  if (writing.has(keyOf(target))) {
    return `⏳ Writing card for \`${target.name}\`… you'll get a popup when it's ready.`
  }
  const args = encodeURIComponent(JSON.stringify([target]))
  return `No card for \`${target.name}\` (${target.pkg}) yet. [Write card](command:${WRITE_COMMAND}?${args})`
}

function cardText(card, target) {
  const installed = installedVersion(target)
  const isStale = installed !== null && installed !== card.version
  const warning = isStale
    ? `⚠️ Written for ${target.pkg}@${card.version}, installed ${installed}. Card may be stale.\n\n`
    : ''
  return `${warning}**Card: ${target.name}** · ${target.pkg}@${card.version}\n\n${card.body}`
}

// Asks TypeScript where the word is defined; only definitions inside node_modules get cards.
async function packageOf(uri, position) {
  const locations = await vscode.commands.executeCommand(
    'vscode.executeDefinitionProvider',
    uri,
    position,
  )
  const first = locations?.[0]
  if (!first) return null
  return packageFromPath((first.targetUri ?? first.uri).fsPath)
}

// .../node_modules/.pnpm/x/node_modules/@types/react/index.d.ts → "react"
function packageFromPath(file) {
  const parts = file.split(/[\\/]/)
  const at = parts.lastIndexOf('node_modules')
  if (at === -1) return null
  const first = parts[at + 1]
  const name = first.startsWith('@') ? `${first}/${parts[at + 2]}` : first
  return withoutTypesScope(name)
}

// @types/react → react, @types/babel__core → @babel/core
function withoutTypesScope(name) {
  if (!name.startsWith('@types/')) return name
  const bare = name.slice('@types/'.length)
  return bare.includes('__') ? `@${bare.replace('__', '/')}` : bare
}

function cardFile({ root, pkg }) {
  return path.join(root, 'contracts', `${pkg.replace('/', '__')}.md`)
}

function readCard(target) {
  const file = cardFile(target)
  if (!fs.existsSync(file)) return null
  const sections = fs.readFileSync(file, 'utf8').split(/^## /m).slice(1)
  const section = sections.find((s) => s.split(/\r?\n/, 1)[0].trim() === target.name)
  if (!section) return null
  const version = /^version: *(.+)$/m.exec(section)?.[1].trim() ?? '?'
  const body = section
    .replace(/^.*\r?\n/, '')
    .replace(/^version:.*$/m, '')
    .trim()
  return { version, body }
}

function installedVersion({ root, pkg }) {
  const file = path.join(root, 'node_modules', pkg, 'package.json')
  if (!fs.existsSync(file)) return null
  return JSON.parse(fs.readFileSync(file, 'utf8')).version ?? null
}

function keyOf({ pkg, name }) {
  return `${pkg}:${name}`
}

function writeCard(target) {
  const key = keyOf(target)
  if (writing.has(key) || readCard(target)) return
  writing.add(key)
  const version = installedVersion(target) ?? 'unknown'
  const run = runClaude(promptFor(target, version), target.root)
    .then((body) => {
      saveCard(target, version, body)
      void vscode.window.showInformationMessage(`Card for ${target.name} is ready. Hover it again.`)
    })
    .catch((error) => {
      void vscode.window.showWarningMessage(`Card for ${target.name} failed: ${error.message}`)
    })
    .finally(() => writing.delete(key))
  vscode.window.setStatusBarMessage(`$(sync~spin) Writing card for ${target.name}…`, run)
}

function promptFor({ pkg, name }, version) {
  return [
    `Write a contract card for \`${name}\` from the npm package \`${pkg}\` (installed: ${version}).`,
    `Read its type definitions and source under node_modules/${pkg} (and node_modules/@types if the types live there). Base every claim on that code, not on memory.`,
    'Reply with ONLY these four paragraphs in markdown, no heading, nothing before or after:',
    '**Does:** <one sentence, plain words>',
    '**Input:** <what each argument expects; what happens with empty or invalid input>',
    '**Output:** <what it returns; a new value or the same object; can it be null/undefined or throw>',
    '**Gotcha:** <the mistake people make with it, and what to do instead>',
  ].join('\n\n')
}

// Read-only on purpose: Claude can look at node_modules but cannot edit files or run commands.
function runClaude(prompt, cwd) {
  return new Promise((resolve, reject) => {
    const child = spawn('claude', ['-p', '--tools', 'Read,Grep,Glob'], { cwd, timeout: TIMEOUT_MS })
    let out = ''
    let err = ''
    child.stdout.on('data', (chunk) => (out += chunk))
    child.stderr.on('data', (chunk) => (err += chunk))
    child.on('error', reject)
    child.on('close', (code) => {
      const start = out.indexOf('**Does:**')
      if (code === 0 && start !== -1) return resolve(out.slice(start).trim())
      reject(new Error(err.trim() || `claude exited with ${code} and printed no card`))
    })
    child.stdin.end(prompt)
  })
}

function saveCard(target, version, body) {
  const file = cardFile(target)
  fs.mkdirSync(path.dirname(file), { recursive: true })
  const header = fs.existsSync(file) ? '' : `# ${target.pkg}\n`
  fs.appendFileSync(file, `${header}\n## ${target.name}\n\nversion: ${version}\n\n${body}\n`)
}

module.exports = { activate }
