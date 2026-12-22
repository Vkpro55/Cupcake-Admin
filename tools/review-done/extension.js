const vscode = require('vscode')
const fs = require('node:fs')
const path = require('node:path')

const CODE = /\.(ts|tsx|js|jsx|mjs|cjs)$/

// open-diff.sh lists each proposed file in .review/proposal.list. When you close the last proposal
// diff, this writes the changed ones to .review/proposal.done; Claude's wait-review.sh is watching
// for that file and wakes Claude in the chat. Closing the tabs is the signal: no timer guesses it.
function activate(context) {
  context.subscriptions.push(vscode.window.tabGroups.onDidChangeTabs(onTabsChanged))
}

function onTabsChanged(event) {
  const root = vscode.workspace.workspaceFolders?.[0]?.uri.fsPath
  if (!root || !event.closed.some(isProposalDiff)) return
  if (openTabs().some(isProposalDiff)) return
  finishReview(root)
}

// open-diff.sh always puts the proposal, written under …/propose/, on the left.
function isProposalDiff(tab) {
  return (
    tab.input instanceof vscode.TabInputTextDiff &&
    tab.input.original.fsPath.split(/[\\/]/).includes('propose')
  )
}

function openTabs() {
  return vscode.window.tabGroups.all.flatMap((group) => group.tabs)
}

function finishReview(root) {
  const list = path.join(root, '.review', 'proposal.list')
  // Closing several tabs at once can fire this twice; the first call already used the list.
  if (!fs.existsSync(list)) return
  const files = fs.readFileSync(list, 'utf8').split(/\r?\n/).filter(Boolean)
  const lines = files.filter((file) => isChanged(root, file)).map((file) => `changed: ${file}\n`)
  const done = path.join(root, '.review', 'proposal.done')
  // Temp file + rename: wait-review.sh never reads a half-written file.
  fs.writeFileSync(`${done}.tmp`, lines.join(''))
  fs.renameSync(`${done}.tmp`, done)
  fs.rmSync(list)
}

// Code only: /check reviews code, and its snapshot holds only code.
// An empty file is a new file you took nothing into: nothing to check.
function isChanged(root, file) {
  const current = path.join(root, file)
  if (!CODE.test(file) || !fs.existsSync(current) || fs.statSync(current).size === 0) return false
  const copy = path.join(root, '.review', 'snapshot', file)
  if (!fs.existsSync(copy)) return true
  return withLf(current) !== withLf(copy)
}

// A CRLF <-> LF switch alone is not a change worth checking (same rule as snapshot.sh).
function withLf(file) {
  return fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n')
}

module.exports = { activate }
