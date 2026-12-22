# vscode

## onDidChangeTabs

version: engine ^1.150.0 (the API comes from the running VS Code, not node_modules)

**Does:** `vscode.window.tabGroups.onDidChangeTabs(listener)`: calls the listener whenever tabs open, close or change.

**Input:** a listener that gets a `TabChangeEvent` with `opened`, `closed` and `changed` arrays of tabs.

**Output:** a `Disposable`; push it to `context.subscriptions` so it stops when the extension does.

**Gotcha:** one action can fire it more than once (closing several tabs), so the listener must be safe to run twice.

## TabInputTextDiff

version: engine ^1.150.0 (the API comes from the running VS Code, not node_modules)

**Does:** the `input` of a tab that shows a diff of two text files.

**Input:** check it with `tab.input instanceof vscode.TabInputTextDiff`.

**Output:** `original` (the left file) and `modified` (the right file), both `Uri`s; `.fsPath` gives the disk path.

**Gotcha:** other diff tabs (git changes, merge views) are the same class, so tell yours apart by the paths.

## workspaceFolders

version: engine ^1.150.0 (the API comes from the running VS Code, not node_modules)

**Does:** `vscode.workspace.workspaceFolders`: the folders open in this window.

**Input:** none; it's a property.

**Output:** an array of `WorkspaceFolder` (`uri.fsPath` is the disk path), or `undefined` when no folder is open.

**Gotcha:** a multi-root workspace has several; `[0]` is only the first.
