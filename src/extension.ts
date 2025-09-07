import * as vscode from "vscode";
import { ControlPanelWebviewProvider } from "./controlPanelWebview";
import { KnowledgeBaseManager } from "./knowledgeBase";
import { KnowledgeBaseWebviewProvider } from "./knowledgeBaseWebview";
import { PatternCollector } from "./patternCollector";
import { PatternDetector } from "./patternDetector";
import { HoverProvider, InlineCompletionProvider, SuggestionProvider } from "./suggestionProvider";
import { PreferencesTreeProvider, SuggestionsTreeProvider } from "./suggestionsTreeProvider";
import { ExtensionConfig, ScanOptions } from "./types";

let kbManager: KnowledgeBaseManager;
let patternCollector: PatternCollector;
let patternDetector: PatternDetector;
let suggestionProvider: SuggestionProvider;
let inlineCompletionProvider: InlineCompletionProvider;
let hoverProvider: HoverProvider;
let knowledgeBaseWebviewProvider: KnowledgeBaseWebviewProvider;
let controlPanelWebviewProvider: ControlPanelWebviewProvider;
let suggestionsTreeProvider: SuggestionsTreeProvider;
let preferencesTreeProvider: PreferencesTreeProvider;

export async function activate(context: vscode.ExtensionContext) {
  console.log("Code Whisperer extension is now active!");

  // Get workspace root
  const workspaceRoot = vscode.workspace.workspaceFolders?.[0]?.uri.fsPath;
  if (!workspaceRoot) {
    vscode.window.showErrorMessage("Code Whisperer requires an open workspace");
    return;
  }

  // Initialize core components
  kbManager = new KnowledgeBaseManager(workspaceRoot);
  patternCollector = new PatternCollector(kbManager, workspaceRoot);

  // Load existing knowledge base
  await kbManager.load();

  // Get configuration
  const config = getConfiguration();
  patternDetector = new PatternDetector(kbManager, config);

  // Initialize UI providers
  suggestionProvider = new SuggestionProvider();
  inlineCompletionProvider = new InlineCompletionProvider();
  hoverProvider = new HoverProvider();
  knowledgeBaseWebviewProvider = new KnowledgeBaseWebviewProvider(context.extensionUri, kbManager);
  controlPanelWebviewProvider = new ControlPanelWebviewProvider(context.extensionUri, kbManager);
  suggestionsTreeProvider = new SuggestionsTreeProvider();
  preferencesTreeProvider = new PreferencesTreeProvider();

  // Register providers
  const supportedLanguages = ["typescript", "javascript", "typescriptreact", "javascriptreact"];

  context.subscriptions.push(
    vscode.languages.registerCodeActionsProvider(supportedLanguages, suggestionProvider, {
      providedCodeActionKinds: SuggestionProvider.providedCodeActionKinds,
    }),
    vscode.languages.registerInlineCompletionItemProvider(supportedLanguages, inlineCompletionProvider),
    vscode.languages.registerHoverProvider(supportedLanguages, hoverProvider),
    vscode.window.registerWebviewViewProvider("codeWhisperer.knowledgeBaseView", knowledgeBaseWebviewProvider),
    vscode.window.registerWebviewViewProvider("codeWhisperer.controlPanel", controlPanelWebviewProvider),
    vscode.window.registerTreeDataProvider("codeWhisperer.suggestions", suggestionsTreeProvider),
    vscode.window.registerTreeDataProvider("codeWhisperer.preferences", preferencesTreeProvider)
  );

  // Register commands
  registerCommands(context);

  // Set up event listeners
  setupEventListeners(context);

  // Auto-scan on startup if enabled
  if (config.autoScan) {
    setTimeout(() => {
      vscode.commands.executeCommand("codeWhisperer.rescanProject");
    }, 2000); // Delay to let workspace fully load
  }

  vscode.window.showInformationMessage("🤖 Code Whisperer is ready to help you learn from your team's patterns!");
}

function registerCommands(context: vscode.ExtensionContext) {
  // Rescan project command
  const rescanCommand = vscode.commands.registerCommand("codeWhisperer.rescanProject", async () => {
    const config = getConfiguration();
    const scanOptions: ScanOptions = {
      maxDepth: config.scanDepth,
      excludePatterns: ["**/node_modules/**", "**/dist/**", "**/build/**", "**/out/**", "**/.git/**", "**/*.d.ts"],
      includePatterns: [],
      fileTypes: ["ts", "tsx", "js", "jsx"],
    };

    await patternCollector.scanWorkspace(scanOptions);
    knowledgeBaseWebviewProvider.refresh();
  });

  // Show knowledge base command
  const showKBCommand = vscode.commands.registerCommand("codeWhisperer.showKnowledgeBase", () => {
    vscode.commands.executeCommand("workbench.view.extension.codeWhisperer");
  });

  // Export team patterns command
  const exportCommand = vscode.commands.registerCommand("codeWhisperer.exportTeamPatterns", async () => {
    const uri = await vscode.window.showSaveDialog({
      defaultUri: vscode.Uri.file("team-patterns.json"),
      filters: {
        "JSON files": ["json"],
      },
    });

    if (uri) {
      await kbManager.exportToFile(uri.fsPath);
    }
  });

  // Import team patterns command
  const importCommand = vscode.commands.registerCommand("codeWhisperer.importTeamPatterns", async () => {
    const uri = await vscode.window.showOpenDialog({
      canSelectFiles: true,
      canSelectFolders: false,
      canSelectMany: false,
      filters: {
        "JSON files": ["json"],
      },
    });

    if (uri && uri[0]) {
      await kbManager.importFromFile(uri[0].fsPath);
      knowledgeBaseWebviewProvider.refresh();
    }
  });

  // Toggle suggestions command
  const toggleCommand = vscode.commands.registerCommand("codeWhisperer.toggleSuggestions", async () => {
    const config = vscode.workspace.getConfiguration("codeWhisperer");
    const currentEnabled = config.get<boolean>("enabled", true);
    await config.update("enabled", !currentEnabled, vscode.ConfigurationTarget.Workspace);

    const status = !currentEnabled ? "enabled" : "disabled";
    vscode.window.showInformationMessage(`Code Whisperer suggestions ${status}`);
  });

  // Apply suggestion command
  const applySuggestionCommand = vscode.commands.registerCommand("codeWhisperer.applySuggestion", async (suggestion) => {
    const editor = vscode.window.activeTextEditor;
    if (editor && suggestion) {
      const range = new vscode.Range(suggestion.range.start.line, suggestion.range.start.character, suggestion.range.end.line, suggestion.range.end.character);

      await editor.edit((editBuilder) => {
        editBuilder.replace(range, suggestion.suggested);
      });

      vscode.window.showInformationMessage("✅ Code Whisperer suggestion applied!");
    }
  });

  // Ignore suggestion command
  const ignoreSuggestionCommand = vscode.commands.registerCommand("codeWhisperer.ignoreSuggestion", (suggestion) => {
    // For now, just clear the suggestion for this session
    // In the future, we could maintain an ignore list
    vscode.window.showInformationMessage("Suggestion ignored for this session");
  });

  // Disable suggestion type command
  const disableSuggestionTypeCommand = vscode.commands.registerCommand("codeWhisperer.disableSuggestionType", (suggestion) => {
    // For now, just show a message
    // In the future, we could maintain a permanent ignore list
    vscode.window.showInformationMessage(`${suggestion.type} suggestions disabled for this session`);
  });

  // Apply suggestion from tree view
  const applySuggestionFromTreeCommand = vscode.commands.registerCommand("codeWhisperer.applySuggestionFromTree", async (suggestion) => {
    vscode.window.showInformationMessage(`Applied suggestion: ${suggestion.current} → ${suggestion.suggested}`);
  });

  // Edit preference command
  const editPreferenceCommand = vscode.commands.registerCommand("codeWhisperer.editPreference", async (key: string, displayName: string, type: string, currentValue: any) => {
    let newValue: any;

    if (type === "boolean") {
      const options = ["true", "false"];
      const selected = await vscode.window.showQuickPick(options, {
        placeHolder: `Select value for ${displayName}`,
      });
      if (selected !== undefined) {
        newValue = selected === "true";
      }
    } else if (type === "number") {
      const input = await vscode.window.showInputBox({
        prompt: `Enter value for ${displayName}`,
        value: String(currentValue),
        validateInput: (value) => {
          const num = parseFloat(value);
          if (isNaN(num)) {
            return "Please enter a valid number";
          }
          if (key === "suggestionThreshold" && (num < 0.1 || num > 1)) {
            return "Suggestion threshold must be between 0.1 and 1.0";
          }
          if (key === "scanDepth" && (num < 1 || num > 10)) {
            return "Scan depth must be between 1 and 10";
          }
          return null;
        },
      });
      if (input !== undefined) {
        newValue = parseFloat(input);
      }
    }

    if (newValue !== undefined) {
      const config = vscode.workspace.getConfiguration("codeWhisperer");
      await config.update(key, newValue, vscode.ConfigurationTarget.Workspace);
      preferencesTreeProvider.refresh();
      controlPanelWebviewProvider.refresh();
      vscode.window.showInformationMessage(`Updated ${displayName} to ${newValue}`);
    }
  });

  // Refresh suggestions command
  const refreshSuggestionsCommand = vscode.commands.registerCommand("codeWhisperer.refreshSuggestions", () => {
    suggestionsTreeProvider.refresh();
  });

  // Clear suggestions command
  const clearSuggestionsCommand = vscode.commands.registerCommand("codeWhisperer.clearSuggestions", () => {
    suggestionsTreeProvider.clearSuggestions();
    vscode.window.showInformationMessage("Suggestions cleared");
  });

  context.subscriptions.push(rescanCommand, showKBCommand, exportCommand, importCommand, toggleCommand, applySuggestionCommand, ignoreSuggestionCommand, disableSuggestionTypeCommand, applySuggestionFromTreeCommand, editPreferenceCommand, refreshSuggestionsCommand, clearSuggestionsCommand);
}

function setupEventListeners(context: vscode.ExtensionContext) {
  // Listen for document changes
  const changeListener = vscode.workspace.onDidChangeTextDocument(async (event) => {
    const document = event.document;

    // Only process supported file types
    if (!["typescript", "javascript", "typescriptreact", "javascriptreact"].includes(document.languageId)) {
      return;
    }

    // Analyze changes for suggestions
    for (const change of event.contentChanges) {
      const suggestions = patternDetector.analyzeChange(document, change);
      if (suggestions.length > 0) {
        updateProviders(document, suggestions);
      }
    }
  });

  // Listen for document open/save events
  const saveListener = vscode.workspace.onDidSaveTextDocument(async (document) => {
    if (["typescript", "javascript", "typescriptreact", "javascriptreact"].includes(document.languageId)) {
      // Re-scan the saved file to update patterns
      await patternCollector.scanSingleFile(document.fileName);
      knowledgeBaseWebviewProvider.refresh();
    }
  });

  // Listen for configuration changes
  const configListener = vscode.workspace.onDidChangeConfiguration((event) => {
    if (event.affectsConfiguration("codeWhisperer")) {
      const config = getConfiguration();
      patternDetector.updateConfig(config);
    }
  });

  // Listen for active editor changes
  const editorChangeListener = vscode.window.onDidChangeActiveTextEditor((editor) => {
    if (editor && ["typescript", "javascript", "typescriptreact", "javascriptreact"].includes(editor.document.languageId)) {
      // Analyze the entire document for suggestions
      const suggestions = patternDetector.analyzeDocument(editor.document);
      updateProviders(editor.document, suggestions);
    }
  });

  context.subscriptions.push(changeListener, saveListener, configListener, editorChangeListener);
}

function updateProviders(document: vscode.TextDocument, suggestions: any[]) {
  suggestionProvider.updateSuggestions(document, suggestions);
  inlineCompletionProvider.updateSuggestions(document, suggestions);
  hoverProvider.updateSuggestions(document, suggestions);
  suggestionsTreeProvider.updateSuggestions(suggestions);
}

function getConfiguration(): ExtensionConfig {
  const config = vscode.workspace.getConfiguration("codeWhisperer");
  return {
    enabled: config.get<boolean>("enabled", true),
    suggestionThreshold: config.get<number>("suggestionThreshold", 0.7),
    autoScan: config.get<boolean>("autoScan", true),
    scanDepth: config.get<number>("scanDepth", 5),
  };
}

export function deactivate() {
  suggestionProvider?.dispose();
}
