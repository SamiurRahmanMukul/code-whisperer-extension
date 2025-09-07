import * as vscode from "vscode";
import { KnowledgeBaseManager } from "./knowledgeBase";

export class KnowledgeBaseWebviewProvider implements vscode.WebviewViewProvider {
  public static readonly viewType = "codeWhisperer.knowledgeBaseView";

  private _view?: vscode.WebviewView;
  private kbManager: KnowledgeBaseManager;

  constructor(private readonly _extensionUri: vscode.Uri, kbManager: KnowledgeBaseManager) {
    this.kbManager = kbManager;
  }

  public resolveWebviewView(webviewView: vscode.WebviewView, context: vscode.WebviewViewResolveContext, _token: vscode.CancellationToken) {
    this._view = webviewView;

    webviewView.webview.options = {
      enableScripts: true,
      localResourceRoots: [this._extensionUri],
    };

    webviewView.webview.html = this._getHtmlForWebview(webviewView.webview);

    webviewView.webview.onDidReceiveMessage((data) => {
      switch (data.type) {
        case "refresh":
          this.refresh();
          break;
        case "export":
          this.exportKnowledgeBase();
          break;
        case "clear":
          this.clearKnowledgeBase();
          break;
      }
    });

    this.refresh();
  }

  public refresh() {
    if (this._view) {
      const kb = this.kbManager.getKnowledgeBase();
      this._view.webview.postMessage({ type: "update", data: kb });
    }
  }

  private async exportKnowledgeBase() {
    const uri = await vscode.window.showSaveDialog({
      defaultUri: vscode.Uri.file("team-patterns.json"),
      filters: {
        "JSON files": ["json"],
      },
    });

    if (uri) {
      await this.kbManager.exportToFile(uri.fsPath);
    }
  }

  private async clearKnowledgeBase() {
    const result = await vscode.window.showWarningMessage("Are you sure you want to clear the knowledge base? This action cannot be undone.", "Yes, Clear", "Cancel");

    if (result === "Yes, Clear") {
      this.kbManager.clear();
      await this.kbManager.save();
      this.refresh();
      vscode.window.showInformationMessage("Knowledge base cleared successfully");
    }
  }

  private _getHtmlForWebview(webview: vscode.Webview) {
    const styleResetUri = webview.asWebviewUri(vscode.Uri.joinPath(this._extensionUri, "media", "reset.css"));
    const styleVSCodeUri = webview.asWebviewUri(vscode.Uri.joinPath(this._extensionUri, "media", "vscode.css"));
    const styleMainUri = webview.asWebviewUri(vscode.Uri.joinPath(this._extensionUri, "media", "main.css"));

    const nonce = getNonce();

    return `<!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src ${webview.cspSource}; script-src 'nonce-${nonce}';">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Code Whisperer Knowledge Base</title>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🤖 Code Whisperer Knowledge Base</h1>
            <div class="actions">
              <button id="refresh-btn" class="btn">🔄 Refresh</button>
              <button id="export-btn" class="btn">📤 Export</button>
              <button id="clear-btn" class="btn btn-danger">🗑️ Clear</button>
            </div>
          </div>

          <div id="loading" class="loading">
            <p>Loading knowledge base...</p>
          </div>

          <div id="content" class="content" style="display: none;">
            <div class="stats">
              <div class="stat-card">
                <h3>📊 Statistics</h3>
                <div id="stats-content"></div>
              </div>
            </div>

            <div class="sections">
              <div class="section">
                <h2>📦 Top Imports</h2>
                <div id="imports-list" class="pattern-list"></div>
              </div>

              <div class="section">
                <h2>🔧 Top Functions</h2>
                <div id="functions-list" class="pattern-list"></div>
              </div>

              <div class="section">
                <h2>🎨 Code Styles</h2>
                <div id="styles-list" class="pattern-list"></div>
              </div>
            </div>
          </div>
        </div>

        <script nonce="${nonce}">
          const vscode = acquireVsCodeApi();

          document.getElementById('refresh-btn').addEventListener('click', () => {
            vscode.postMessage({ type: 'refresh' });
          });

          document.getElementById('export-btn').addEventListener('click', () => {
            vscode.postMessage({ type: 'export' });
          });

          document.getElementById('clear-btn').addEventListener('click', () => {
            vscode.postMessage({ type: 'clear' });
          });

          window.addEventListener('message', event => {
            const message = event.data;
            if (message.type === 'update') {
              updateContent(message.data);
            }
          });

          function updateContent(kb) {
            document.getElementById('loading').style.display = 'none';
            document.getElementById('content').style.display = 'block';

            // Update statistics
            const statsContent = document.getElementById('stats-content');
            const totalImports = Object.keys(kb.imports).length;
            const totalFunctions = Object.keys(kb.functions).length;
            const totalStyles = Object.keys(kb.styles).length;
            const lastUpdated = new Date(kb.lastUpdated).toLocaleString();

            statsContent.innerHTML = \`
              <p><strong>Total Imports:</strong> \${totalImports}</p>
              <p><strong>Total Functions:</strong> \${totalFunctions}</p>
              <p><strong>Code Styles:</strong> \${totalStyles}</p>
              <p><strong>Files Scanned:</strong> \${kb.metadata.scannedFiles} / \${kb.metadata.totalFiles}</p>
              <p><strong>Last Updated:</strong> \${lastUpdated}</p>
            \`;

            // Update imports
            const importsList = document.getElementById('imports-list');
            const topImports = Object.values(kb.imports)
              .sort((a, b) => b.count - a.count)
              .slice(0, 10);
            
            importsList.innerHTML = topImports.map(imp => \`
              <div class="pattern-item">
                <div class="pattern-name">\${imp.specifier}</div>
                <div class="pattern-source">from '\${imp.source}'</div>
                <div class="pattern-count">\${imp.count} uses</div>
              </div>
            \`).join('');

            // Update functions
            const functionsList = document.getElementById('functions-list');
            const topFunctions = Object.values(kb.functions)
              .sort((a, b) => b.count - a.count)
              .slice(0, 10);
            
            functionsList.innerHTML = topFunctions.map(func => \`
              <div class="pattern-item">
                <div class="pattern-name">\${func.name}</div>
                <div class="pattern-count">\${func.count} uses</div>
              </div>
            \`).join('');

            // Update styles
            const stylesList = document.getElementById('styles-list');
            const topStyles = Object.values(kb.styles)
              .sort((a, b) => b.count - a.count)
              .slice(0, 10);
            
            stylesList.innerHTML = topStyles.map(style => \`
              <div class="pattern-item">
                <div class="pattern-name">\${style.category}: \${style.pattern}</div>
                <div class="pattern-count">\${style.count} uses</div>
                <div class="pattern-examples">
                  \${style.examples.slice(0, 2).map(ex => \`<code>\${ex.substring(0, 50)}...</code>\`).join('')}
                </div>
              </div>
            \`).join('');
          }
        </script>

        <style>
          .container {
            padding: 20px;
            font-family: var(--vscode-font-family);
          }

          .header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 20px;
            border-bottom: 1px solid var(--vscode-panel-border);
            padding-bottom: 15px;
          }

          .header h1 {
            margin: 0;
            font-size: 1.5em;
            color: var(--vscode-foreground);
          }

          .actions {
            display: flex;
            gap: 10px;
          }

          .btn {
            padding: 8px 16px;
            background: var(--vscode-button-background);
            color: var(--vscode-button-foreground);
            border: none;
            border-radius: 4px;
            cursor: pointer;
            font-size: 12px;
          }

          .btn:hover {
            background: var(--vscode-button-hoverBackground);
          }

          .btn-danger {
            background: var(--vscode-errorForeground);
            color: var(--vscode-editor-background);
          }

          .loading {
            text-align: center;
            padding: 40px;
            color: var(--vscode-descriptionForeground);
          }

          .stats {
            margin-bottom: 30px;
          }

          .stat-card {
            background: var(--vscode-editor-background);
            border: 1px solid var(--vscode-panel-border);
            border-radius: 6px;
            padding: 15px;
          }

          .stat-card h3 {
            margin: 0 0 10px 0;
            color: var(--vscode-foreground);
          }

          .sections {
            display: grid;
            gap: 20px;
          }

          .section h2 {
            margin: 0 0 15px 0;
            color: var(--vscode-foreground);
            font-size: 1.2em;
          }

          .pattern-list {
            display: grid;
            gap: 8px;
          }

          .pattern-item {
            background: var(--vscode-editor-background);
            border: 1px solid var(--vscode-panel-border);
            border-radius: 4px;
            padding: 12px;
          }

          .pattern-name {
            font-weight: bold;
            color: var(--vscode-foreground);
            margin-bottom: 4px;
          }

          .pattern-source {
            font-size: 0.9em;
            color: var(--vscode-descriptionForeground);
            margin-bottom: 4px;
          }

          .pattern-count {
            font-size: 0.8em;
            color: var(--vscode-charts-blue);
            font-weight: bold;
          }

          .pattern-examples {
            margin-top: 8px;
          }

          .pattern-examples code {
            display: block;
            background: var(--vscode-textCodeBlock-background);
            padding: 4px 8px;
            border-radius: 3px;
            font-size: 0.8em;
            margin: 2px 0;
            color: var(--vscode-textPreformat-foreground);
          }
        </style>
      </body>
      </html>`;
  }
}

function getNonce() {
  let text = "";
  const possible = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  for (let i = 0; i < 32; i++) {
    text += possible.charAt(Math.floor(Math.random() * possible.length));
  }
  return text;
}
