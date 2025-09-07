import * as vscode from "vscode";
import { PatternSuggestion } from "./types";

export class SuggestionsTreeProvider implements vscode.TreeDataProvider<SuggestionItem> {
  private _onDidChangeTreeData: vscode.EventEmitter<SuggestionItem | undefined | null | void> = new vscode.EventEmitter<SuggestionItem | undefined | null | void>();
  readonly onDidChangeTreeData: vscode.Event<SuggestionItem | undefined | null | void> = this._onDidChangeTreeData.event;

  private suggestions: PatternSuggestion[] = [];

  constructor() {}

  refresh(): void {
    this._onDidChangeTreeData.fire();
  }

  updateSuggestions(suggestions: PatternSuggestion[]): void {
    this.suggestions = suggestions.slice(0, 20); // Keep last 20 suggestions
    this.refresh();
  }

  getTreeItem(element: SuggestionItem): vscode.TreeItem {
    return element;
  }

  getChildren(element?: SuggestionItem): Thenable<SuggestionItem[]> {
    if (!element) {
      // Root level - show suggestion categories
      const categories = this.groupSuggestionsByType();
      return Promise.resolve(Object.keys(categories).map((type) => new SuggestionCategoryItem(type, categories[type])));
    } else if (element instanceof SuggestionCategoryItem) {
      // Category level - show suggestions in this category
      return Promise.resolve(element.suggestions.map((suggestion, index) => new SuggestionDetailItem(suggestion, index)));
    }
    return Promise.resolve([]);
  }

  private groupSuggestionsByType(): { [key: string]: PatternSuggestion[] } {
    const groups: { [key: string]: PatternSuggestion[] } = {};

    this.suggestions.forEach((suggestion) => {
      if (!groups[suggestion.type]) {
        groups[suggestion.type] = [];
      }
      groups[suggestion.type].push(suggestion);
    });

    return groups;
  }

  clearSuggestions(): void {
    this.suggestions = [];
    this.refresh();
  }
}

abstract class SuggestionItem extends vscode.TreeItem {
  constructor(public readonly label: string, public readonly collapsibleState: vscode.TreeItemCollapsibleState) {
    super(label, collapsibleState);
  }
}

class SuggestionCategoryItem extends SuggestionItem {
  constructor(public readonly type: string, public readonly suggestions: PatternSuggestion[]) {
    super(`${type.charAt(0).toUpperCase() + type.slice(1)} (${suggestions.length})`, vscode.TreeItemCollapsibleState.Expanded);

    this.tooltip = `${suggestions.length} ${type} suggestions`;
    this.contextValue = "suggestionCategory";

    // Set icon based on type
    switch (type) {
      case "import":
        this.iconPath = new vscode.ThemeIcon("package");
        break;
      case "function":
        this.iconPath = new vscode.ThemeIcon("symbol-function");
        break;
      case "style":
        this.iconPath = new vscode.ThemeIcon("paintcan");
        break;
      default:
        this.iconPath = new vscode.ThemeIcon("lightbulb");
    }
  }
}

class SuggestionDetailItem extends SuggestionItem {
  constructor(public readonly suggestion: PatternSuggestion, public readonly index: number) {
    super(`${suggestion.current} → ${suggestion.suggested}`, vscode.TreeItemCollapsibleState.None);

    this.description = `${Math.round(suggestion.confidence * 100)}%`;
    this.tooltip = new vscode.MarkdownString(`
**Suggestion**: ${suggestion.suggested}  
**Current**: ${suggestion.current}  
**Confidence**: ${Math.round(suggestion.confidence * 100)}%  
**Reason**: ${suggestion.reason}
    `);

    this.contextValue = "suggestionDetail";
    this.iconPath = new vscode.ThemeIcon("lightbulb");

    // Add command to apply suggestion
    this.command = {
      command: "codeWhisperer.applySuggestionFromTree",
      title: "Apply Suggestion",
      arguments: [suggestion],
    };
  }
}

export class PreferencesTreeProvider implements vscode.TreeDataProvider<PreferenceItem> {
  private _onDidChangeTreeData: vscode.EventEmitter<PreferenceItem | undefined | null | void> = new vscode.EventEmitter<PreferenceItem | undefined | null | void>();
  readonly onDidChangeTreeData: vscode.Event<PreferenceItem | undefined | null | void> = this._onDidChangeTreeData.event;

  constructor() {}

  refresh(): void {
    this._onDidChangeTreeData.fire();
  }

  getTreeItem(element: PreferenceItem): vscode.TreeItem {
    return element;
  }

  getChildren(element?: PreferenceItem): Thenable<PreferenceItem[]> {
    if (!element) {
      return Promise.resolve([new PreferenceItem("enabled", "Extension Enabled", "boolean"), new PreferenceItem("suggestionThreshold", "Suggestion Threshold", "number"), new PreferenceItem("autoScan", "Auto Scan", "boolean"), new PreferenceItem("scanDepth", "Scan Depth", "number")]);
    }
    return Promise.resolve([]);
  }
}

class PreferenceItem extends vscode.TreeItem {
  constructor(public readonly key: string, public readonly displayName: string, public readonly type: string) {
    super(displayName, vscode.TreeItemCollapsibleState.None);

    const config = vscode.workspace.getConfiguration("codeWhisperer");
    const value = config.get(key);

    this.description = String(value);
    this.tooltip = `${displayName}: ${value}`;
    this.contextValue = "preference";

    // Set icon based on type
    switch (type) {
      case "boolean":
        this.iconPath = new vscode.ThemeIcon(value ? "check" : "x");
        break;
      case "number":
        this.iconPath = new vscode.ThemeIcon("symbol-numeric");
        break;
      default:
        this.iconPath = new vscode.ThemeIcon("gear");
    }

    // Add command to edit preference
    this.command = {
      command: "codeWhisperer.editPreference",
      title: "Edit Preference",
      arguments: [key, displayName, type, value],
    };
  }
}
