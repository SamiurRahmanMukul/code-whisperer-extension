# 📖 Code Whisperer - Complete Usage Guide

This comprehensive guide covers all features and best practices for using the Code Whisperer extension effectively.

## 🚀 Getting Started

### 1. Installation & First Setup

1. **Install the Extension**

   ```bash
   # Install from VSIX file
   code --install-extension code-whisperer-0.0.1.vsix
   ```

2. **Open the Activity Bar Interface**

   - Look for the **🧠 brain icon** in VS Code's Activity Bar (left sidebar)
   - Click it to open the Code Whisperer panel

3. **Initial Scan**
   - Open a TypeScript/JavaScript project
   - Click **"🔄 Rescan Project"** in the Control Panel
   - Wait for the scan to complete (watch the progress in the status bar)

## 🎛️ Activity Bar Interface Guide

### Control Panel (Main Dashboard)

**Location**: Top section of the Code Whisperer sidebar

**Features**:

- **📊 Live Statistics**: Shows real-time counts of patterns found

  - Imports: Number of unique import patterns
  - Functions: Number of function call patterns
  - Styles: Number of styling patterns
  - Files: Scanned vs total files

- **⚙️ Extension Toggle**: Enable/disable the extension

  - Green indicator = Active
  - Red indicator = Disabled

- **🎚️ Quick Settings**:

  - **Suggestion Threshold**: Slider (10%-100%)
    - Higher = Fewer, more confident suggestions
    - Lower = More suggestions, including less certain ones
  - **Auto Scan Toggle**: Enable/disable automatic scanning on startup

- **🔧 Action Buttons**:
  - **🔄 Rescan Project**: Manually trigger a full project scan
  - **📤 Export Patterns**: Save patterns to share with team
  - **📥 Import Patterns**: Load patterns from team file
  - **⚙️ Open Settings**: Access full VS Code settings

### Knowledge Base View

**Purpose**: Displays the most common patterns found in your codebase

**What You'll See**:

- **Top Imports**: Most frequently used import statements
- **Popular Functions**: Most called functions and methods
- **Common Styles**: Styling patterns (CSS-in-JS, utility classes)
- **Usage Statistics**: How often each pattern appears

**How to Use**:

- Review patterns to understand your team's conventions
- Identify inconsistencies in your codebase
- Use as reference when writing new code

### Recent Suggestions Tree

**Purpose**: Shows the last 20 pattern suggestions organized by type

**Features**:

- **Categorized View**: Groups by Import, Function, Style suggestions
- **Confidence Levels**: Shows percentage confidence for each suggestion
- **Quick Actions**:
  - Click any suggestion to apply it
  - Right-click for more options
- **Toolbar Actions**:
  - **🔄 Refresh**: Update the suggestion list
  - **🗑️ Clear**: Remove all suggestions

**Understanding Suggestions**:

- **Green confidence (80%+)**: High confidence, likely correct
- **Yellow confidence (60-79%)**: Medium confidence, review before applying
- **Red confidence (<60%)**: Low confidence, use caution

### Preferences Tree

**Purpose**: Interactive settings management

**How to Use**:

- Click any setting to edit it
- **Boolean settings**: Choose true/false from dropdown
- **Number settings**: Enter value with validation
- Changes apply immediately

**Available Settings**:

- **Extension Enabled**: Turn extension on/off
- **Suggestion Threshold**: Minimum confidence for showing suggestions
- **Auto Scan**: Scan workspace automatically on startup
- **Scan Depth**: Maximum directory levels to scan (1-10)

## 💡 Suggestion System

### How Suggestions Appear

1. **Lightbulb (Code Actions)**

   - Appears when you write code that differs from common patterns
   - Click the lightbulb or press `Ctrl+.` (Cmd+. on Mac)
   - Select from suggested alternatives

2. **Ghost Text (Inline Completions)**

   - Appears as gray text while typing
   - Press `Tab` to accept, `Esc` to dismiss
   - Shows most likely completion based on patterns

3. **Hover Information**
   - Hover over code to see pattern information
   - Shows usage statistics and alternatives
   - Provides context about why a pattern is suggested

### Types of Suggestions

#### Import Suggestions

```typescript
// You write:
import React from "react";

// Extension suggests (if team uses):
import * as React from "react"; // 85% confidence
```

#### Function Call Suggestions

```typescript
// You write:
console.log(data);

// Extension suggests (if team prefers):
logger.info(data); // 92% confidence
```

#### Styling Suggestions

```typescript
// You write:
<div className="button">

// Extension suggests (if team uses styled-components):
<StyledButton>  // 78% confidence
```

## 🔧 Commands & Shortcuts

### Command Palette Commands

Access via `Ctrl+Shift+P` (Cmd+Shift+P on Mac):

- **`Code Whisperer: Rescan Project`**

  - Scans entire workspace for patterns
  - Use after major refactors or adding new code

- **`Code Whisperer: Show Knowledge Base`**

  - Opens the knowledge base webview
  - Shows detailed pattern analysis

- **`Code Whisperer: Export Team Patterns`**

  - Saves patterns to `team-patterns.json`
  - Share this file with your team

- **`Code Whisperer: Import Team Patterns`**

  - Loads patterns from a file
  - Merges with existing patterns

- **`Code Whisperer: Toggle Suggestions`**
  - Quickly enable/disable suggestions
  - Useful for temporary focus work

### Keyboard Shortcuts

- **`Ctrl+.`** (Cmd+. on Mac): Open code actions (lightbulb)
- **`Tab`**: Accept inline completion
- **`Esc`**: Dismiss inline completion

## 🤝 Team Collaboration

### Setting Up Team Patterns

1. **Designate a Pattern Maintainer**

   - Usually a senior developer or tech lead
   - Responsible for curating and sharing patterns

2. **Initial Pattern Export**

   ```bash
   # In VS Code Command Palette
   > Code Whisperer: Export Team Patterns
   # Save as team-patterns.json in project root
   ```

3. **Version Control Integration**

   ```bash
   # Add to git
   git add team-patterns.json
   git commit -m "Add Code Whisperer team patterns"
   git push
   ```

4. **Team Member Setup**

   ```bash
   # Each team member runs:
   > Code Whisperer: Import Team Patterns
   # Select the team-patterns.json file
   ```

### Pattern Maintenance Workflow

**Monthly Pattern Review**:

1. Export current patterns
2. Review for outdated or incorrect patterns
3. Clean up and update
4. Share updated file with team

**After Major Refactors**:

1. Run full project rescan
2. Export new patterns
3. Update team file if significant changes

## ⚙️ Configuration & Settings

### VS Code Settings

Access via `File > Preferences > Settings` or `Ctrl+,`:

```json
{
  "codeWhisperer.enabled": true,
  "codeWhisperer.suggestionThreshold": 0.7,
  "codeWhisperer.autoScan": true,
  "codeWhisperer.scanDepth": 5
}
```

### Setting Descriptions

- **`enabled`**: Master switch for the extension
- **`suggestionThreshold`**: Confidence level (0.1-1.0)
  - 0.1 = Show all suggestions (noisy)
  - 0.5 = Balanced (recommended for learning)
  - 0.8 = Only high-confidence suggestions
  - 1.0 = Only perfect matches (rare)
- **`autoScan`**: Scan workspace on startup
- **`scanDepth`**: Directory levels to scan (1-10)
  - Lower = Faster scans, might miss patterns
  - Higher = Thorough scans, slower performance

### Workspace vs User Settings

**User Settings** (Global):

```json
{
  "codeWhisperer.enabled": true,
  "codeWhisperer.autoScan": true
}
```

**Workspace Settings** (Project-specific):

```json
{
  "codeWhisperer.suggestionThreshold": 0.8,
  "codeWhisperer.scanDepth": 3
}
```

## 🎯 Best Practices

### For Individual Developers

1. **Start with Lower Threshold**

   - Begin with 0.5-0.6 to see more suggestions
   - Learn your team's patterns
   - Gradually increase to 0.7-0.8

2. **Regular Scans**

   - Rescan after pulling major changes
   - Rescan after adding new dependencies
   - Weekly rescans for active projects

3. **Review Suggestions**
   - Don't blindly accept all suggestions
   - Understand why a pattern is suggested
   - Ask team members about unfamiliar patterns

### For Teams

1. **Establish Pattern Guidelines**

   - Document preferred patterns in team wiki
   - Regular pattern review meetings
   - Consistent code review standards

2. **Onboarding New Members**

   - Import team patterns on day one
   - Lower threshold initially for learning
   - Pair programming with pattern explanations

3. **Pattern Evolution**
   - Update patterns when adopting new libraries
   - Deprecate old patterns gradually
   - Communicate pattern changes to team

## 🐛 Troubleshooting

### Common Issues

**Extension Not Working**:

1. Check if extension is enabled in Activity Bar
2. Verify workspace has TypeScript/JavaScript files
3. Try manual rescan
4. Check VS Code version compatibility (1.74.0+)

**No Suggestions Appearing**:

1. Lower suggestion threshold
2. Ensure auto-scan is enabled
3. Check if files are being scanned (Activity Bar stats)
4. Verify file types are supported

**Performance Issues**:

1. Reduce scan depth
2. Exclude large directories (node_modules)
3. Increase suggestion threshold
4. Disable auto-scan for large projects

**Incorrect Suggestions**:

1. Use "Don't show again" for false positives
2. Adjust suggestion threshold
3. Review and clean team patterns
4. Report issues to extension maintainer

### Debug Information

**Check Extension Status**:

1. Open Activity Bar panel
2. Look at statistics (files scanned)
3. Check if knowledge base has patterns
4. Verify settings in Preferences tree

**Reset Extension**:

1. Disable extension
2. Delete `.vscode/code-whisperer-kb.json`
3. Re-enable extension
4. Run full rescan

## 📊 Understanding the Knowledge Base

### File Structure

```path
.vscode/
└── code-whisperer-kb.json    # Local pattern database
```

### Pattern Types Tracked

1. **Import Patterns**

   - Default vs named imports
   - Import aliases and paths
   - Library preferences

2. **Function Patterns**

   - Function call signatures
   - Method chaining patterns
   - Error handling approaches

3. **Style Patterns**
   - CSS-in-JS vs CSS modules
   - Utility class usage
   - Component styling approaches

### Pattern Confidence Calculation

- **Frequency**: How often pattern appears
- **Consistency**: How consistently it's used
- **Recency**: When pattern was last seen
- **Context**: Where pattern is used

## 🎓 Advanced Usage

### Custom Pattern Recognition

The extension learns from:

- Import statements and their usage
- Function calls and method chains
- Component patterns and props
- Styling approaches and class names
- Error handling patterns
- API call patterns

### Integration with Development Workflow

1. **Code Reviews**

   - Use pattern suggestions in PR comments
   - Reference team patterns in feedback
   - Update patterns based on review discussions

2. **Refactoring**

   - Use suggestions to identify inconsistencies
   - Apply patterns consistently across codebase
   - Export patterns after major refactors

3. **Documentation**
   - Export patterns as team style guide
   - Include pattern rationale in docs
   - Update documentation with pattern changes

## 🔮 Tips for Maximum Effectiveness

1. **Start Small**: Begin with one project, learn the patterns
2. **Be Patient**: Let the extension learn your codebase over time
3. **Stay Consistent**: Apply suggestions consistently
4. **Communicate**: Share insights with your team
5. **Iterate**: Regularly review and update patterns
6. **Trust but Verify**: Review suggestions before applying
7. **Customize**: Adjust settings based on your workflow
8. **Share Knowledge**: Export and import team patterns regularly

---

Happy Coding with Code Whisperer! 🧠✨

_For more help, check the other documentation files or open an issue on GitHub._
