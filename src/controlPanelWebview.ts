import * as vscode from "vscode";
import { KnowledgeBaseManager } from "./knowledgeBase";
import { ExtensionConfig } from "./types";

export class ControlPanelWebviewProvider implements vscode.WebviewViewProvider {
  public static readonly viewType = "codeWhisperer.controlPanel";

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
        case "toggleExtension":
          this.toggleExtension();
          break;
        case "rescanProject":
          vscode.commands.executeCommand("codeWhisperer.rescanProject");
          break;
        case "exportPatterns":
          vscode.commands.executeCommand("codeWhisperer.exportTeamPatterns");
          break;
        case "importPatterns":
          vscode.commands.executeCommand("codeWhisperer.importTeamPatterns");
          break;
        case "updateSetting":
          this.updateSetting(data.setting, data.value);
          break;
        case "openSettings":
          vscode.commands.executeCommand("workbench.action.openSettings", "codeWhisperer");
          break;
      }
    });

    this.refresh();
  }

  public refresh() {
    if (this._view) {
      const config = this.getConfiguration();
      const kb = this.kbManager.getKnowledgeBase();
      this._view.webview.postMessage({
        type: "update",
        data: {
          config,
          stats: {
            totalImports: Object.keys(kb.imports).length,
            totalFunctions: Object.keys(kb.functions).length,
            totalStyles: Object.keys(kb.styles).length,
            scannedFiles: kb.metadata.scannedFiles,
            totalFiles: kb.metadata.totalFiles,
            lastUpdated: kb.lastUpdated,
          },
        },
      });
    }
  }

  private async toggleExtension() {
    const config = vscode.workspace.getConfiguration("codeWhisperer");
    const currentEnabled = config.get<boolean>("enabled", true);
    await config.update("enabled", !currentEnabled, vscode.ConfigurationTarget.Workspace);

    const status = !currentEnabled ? "enabled" : "disabled";
    vscode.window.showInformationMessage(`Code Whisperer ${status}`);
    this.refresh();
  }

  private async updateSetting(setting: string, value: any) {
    const config = vscode.workspace.getConfiguration("codeWhisperer");
    await config.update(setting, value, vscode.ConfigurationTarget.Workspace);
    this.refresh();
  }

  private getConfiguration(): ExtensionConfig {
    const config = vscode.workspace.getConfiguration("codeWhisperer");
    return {
      enabled: config.get<boolean>("enabled", true),
      suggestionThreshold: config.get<number>("suggestionThreshold", 0.7),
      autoScan: config.get<boolean>("autoScan", true),
      scanDepth: config.get<number>("scanDepth", 5),
    };
  }

  private _getHtmlForWebview(webview: vscode.Webview) {
    const nonce = getNonce();

    return `<!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src ${webview.cspSource} 'unsafe-inline'; script-src 'nonce-${nonce}';">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Code Whisperer Control Panel</title>
        <style>
          body {
            font-family: var(--vscode-font-family);
            font-size: var(--vscode-font-size);
            color: var(--vscode-foreground);
            background-color: var(--vscode-editor-background);
            padding: 16px;
            margin: 0;
          }

          .header {
            display: flex;
            align-items: center;
            margin-bottom: 20px;
            padding-bottom: 12px;
            border-bottom: 1px solid var(--vscode-panel-border);
          }

          .logo {
            width: 32px;
            height: 32px;
            margin-right: 12px;
            background: var(--vscode-button-background);
            border-radius: 4px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 16px;
          }

          .title {
            font-size: 16px;
            font-weight: 600;
            margin: 0;
          }

          .section {
            margin-bottom: 24px;
          }

          .section-title {
            font-size: 14px;
            font-weight: 600;
            margin-bottom: 12px;
            color: var(--vscode-foreground);
          }

          .control-group {
            margin-bottom: 16px;
          }

          .control-row {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 8px;
          }

          .control-label {
            font-size: 13px;
            color: var(--vscode-foreground);
          }

          .toggle-switch {
            position: relative;
            width: 40px;
            height: 20px;
            background: var(--vscode-input-background);
            border: 1px solid var(--vscode-input-border);
            border-radius: 10px;
            cursor: pointer;
            transition: all 0.2s;
          }

          .toggle-switch.active {
            background: var(--vscode-button-background);
          }

          .toggle-switch::after {
            content: '';
            position: absolute;
            width: 16px;
            height: 16px;
            background: var(--vscode-foreground);
            border-radius: 50%;
            top: 1px;
            left: 1px;
            transition: all 0.2s;
          }

          .toggle-switch.active::after {
            left: 21px;
          }

          .btn {
            background: var(--vscode-button-background);
            color: var(--vscode-button-foreground);
            border: none;
            padding: 8px 16px;
            border-radius: 4px;
            cursor: pointer;
            font-size: 12px;
            margin: 4px 4px 4px 0;
            width: 100%;
          }

          .btn:hover {
            background: var(--vscode-button-hoverBackground);
          }

          .btn-secondary {
            background: var(--vscode-input-background);
            color: var(--vscode-foreground);
            border: 1px solid var(--vscode-input-border);
          }

          .btn-secondary:hover {
            background: var(--vscode-list-hoverBackground);
          }

          .stats-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 8px;
            margin-bottom: 16px;
          }

          .stat-card {
            background: var(--vscode-input-background);
            border: 1px solid var(--vscode-input-border);
            border-radius: 4px;
            padding: 12px;
            text-align: center;
          }

          .stat-number {
            font-size: 18px;
            font-weight: 600;
            color: var(--vscode-charts-blue);
            margin-bottom: 4px;
          }

          .stat-label {
            font-size: 11px;
            color: var(--vscode-descriptionForeground);
          }

          .slider-container {
            margin-top: 8px;
          }

          .slider {
            width: 100%;
            height: 4px;
            background: var(--vscode-input-background);
            border-radius: 2px;
            outline: none;
            -webkit-appearance: none;
          }

          .slider::-webkit-slider-thumb {
            -webkit-appearance: none;
            width: 16px;
            height: 16px;
            background: var(--vscode-button-background);
            border-radius: 50%;
            cursor: pointer;
          }

          .slider-value {
            font-size: 11px;
            color: var(--vscode-descriptionForeground);
            text-align: right;
            margin-top: 4px;
          }

          .status-indicator {
            display: inline-block;
            width: 8px;
            height: 8px;
            border-radius: 50%;
            margin-right: 8px;
          }

          .status-active {
            background: var(--vscode-charts-green);
          }

          .status-inactive {
            background: var(--vscode-charts-red);
          }
        </style>
      </head>
      <body>
        <div class="header">
          <div class="logo">🧠</div>
          <h1 class="title">Code Whisperer</h1>
        </div>

        <div class="section">
          <div class="section-title">
            <span id="status-indicator" class="status-indicator"></span>
            Extension Status
          </div>
          <div class="control-row">
            <span class="control-label">Enable Code Whisperer</span>
            <div id="enable-toggle" class="toggle-switch">
            </div>
          </div>
        </div>

        <div class="section">
          <div class="section-title">📊 Statistics</div>
          <div class="stats-grid">
            <div class="stat-card">
              <div id="imports-count" class="stat-number">0</div>
              <div class="stat-label">Imports</div>
            </div>
            <div class="stat-card">
              <div id="functions-count" class="stat-number">0</div>
              <div class="stat-label">Functions</div>
            </div>
            <div class="stat-card">
              <div id="styles-count" class="stat-number">0</div>
              <div class="stat-label">Styles</div>
            </div>
            <div class="stat-card">
              <div id="files-count" class="stat-number">0/0</div>
              <div class="stat-label">Files Scanned</div>
            </div>
          </div>
        </div>

        <div class="section">
          <div class="section-title">⚙️ Quick Settings</div>
          
          <div class="control-group">
            <div class="control-label">Suggestion Threshold</div>
            <div class="slider-container">
              <input type="range" id="threshold-slider" class="slider" min="0.1" max="1" step="0.1" value="0.7">
              <div id="threshold-value" class="slider-value">70%</div>
            </div>
          </div>

          <div class="control-row">
            <span class="control-label">Auto Scan on Startup</span>
            <div id="autoscan-toggle" class="toggle-switch">
            </div>
          </div>
        </div>

        <div class="section">
          <div class="section-title">🔧 Actions</div>
          <button id="rescan-btn" class="btn">🔄 Rescan Project</button>
          <button id="export-btn" class="btn btn-secondary">📤 Export Patterns</button>
          <button id="import-btn" class="btn btn-secondary">📥 Import Patterns</button>
          <button id="settings-btn" class="btn btn-secondary">⚙️ Open Settings</button>
        </div>

        <script nonce="${nonce}">
          const vscode = acquireVsCodeApi();
          let currentConfig = {};

          // Event listeners
          document.getElementById('enable-toggle').addEventListener('click', () => {
            vscode.postMessage({ type: 'toggleExtension' });
          });

          document.getElementById('autoscan-toggle').addEventListener('click', () => {
            vscode.postMessage({ 
              type: 'updateSetting', 
              setting: 'autoScan', 
              value: !currentConfig.autoScan 
            });
          });

          document.getElementById('threshold-slider').addEventListener('input', (e) => {
            const value = parseFloat(e.target.value);
            document.getElementById('threshold-value').textContent = Math.round(value * 100) + '%';
            vscode.postMessage({ 
              type: 'updateSetting', 
              setting: 'suggestionThreshold', 
              value: value 
            });
          });

          document.getElementById('rescan-btn').addEventListener('click', () => {
            vscode.postMessage({ type: 'rescanProject' });
          });

          document.getElementById('export-btn').addEventListener('click', () => {
            vscode.postMessage({ type: 'exportPatterns' });
          });

          document.getElementById('import-btn').addEventListener('click', () => {
            vscode.postMessage({ type: 'importPatterns' });
          });

          document.getElementById('settings-btn').addEventListener('click', () => {
            vscode.postMessage({ type: 'openSettings' });
          });

          // Handle messages from extension
          window.addEventListener('message', event => {
            const message = event.data;
            if (message.type === 'update') {
              updateUI(message.data);
            }
          });

          function updateUI(data) {
            currentConfig = data.config;
            const stats = data.stats;

            // Update status indicator
            const statusIndicator = document.getElementById('status-indicator');
            statusIndicator.className = 'status-indicator ' + (data.config.enabled ? 'status-active' : 'status-inactive');

            // Update toggles
            const enableToggle = document.getElementById('enable-toggle');
            enableToggle.className = 'toggle-switch' + (data.config.enabled ? ' active' : '');

            const autoScanToggle = document.getElementById('autoscan-toggle');
            autoScanToggle.className = 'toggle-switch' + (data.config.autoScan ? ' active' : '');

            // Update threshold slider
            const thresholdSlider = document.getElementById('threshold-slider');
            thresholdSlider.value = data.config.suggestionThreshold;
            document.getElementById('threshold-value').textContent = Math.round(data.config.suggestionThreshold * 100) + '%';

            // Update statistics
            document.getElementById('imports-count').textContent = stats.totalImports;
            document.getElementById('functions-count').textContent = stats.totalFunctions;
            document.getElementById('styles-count').textContent = stats.totalStyles;
            document.getElementById('files-count').textContent = stats.scannedFiles + '/' + stats.totalFiles;
          }
        </script>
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
