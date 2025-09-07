# 🤖 Code Whisperer - Silent Knowledge Sharing

<p align="center">
  <img src="assets/logo.png" alt="Code Whisperer Logo" width="128" height="128">
</p>

**Help developers learn best practices from their own team's codebase** by detecting coding patterns and suggesting consistent alternatives directly in VS Code.

## 🎯 What It Does

Code Whisperer analyzes your team's codebase to understand common patterns and suggests improvements when you deviate from established practices. It's like having a senior developer looking over your shoulder, but without the interruption!

### Key Features

- **🔍 Pattern Detection**: Automatically scans your codebase to identify common imports, functions, and coding styles
- **💡 Smart Suggestions**: Real-time suggestions when you use less common patterns
- **📊 Knowledge Base**: Visual dashboard showing your team's most used patterns
- **🔄 Team Sync**: Export/import pattern knowledge to share across team members
- **⚙️ Configurable**: Adjust suggestion sensitivity and scanning behavior

## 🚀 Getting Started

### Installation

1. Open VS Code
2. Go to Extensions (Ctrl+Shift+X)
3. Search for "Code Whisperer"
4. Click Install

### First Use

1. **Open a workspace** with TypeScript/JavaScript files
2. **Wait for auto-scan** (or run `Ctrl+Shift+P` → "Code Whisperer: Rescan Project")
3. **Start coding** - suggestions will appear as you type!

## 📖 How It Works

### Pattern Collection

Code Whisperer scans your codebase and builds a knowledge base of:

- **Import patterns** (e.g., `axiosInstance` vs `fetch`)
- **Function usage** (custom hooks, utilities)
- **Code styles** (error handling, async patterns)

### Real-time Suggestions

While you code, the extension:

1. Analyzes what you're typing
2. Compares against team patterns
3. Shows suggestions via:
   - 💡 **Lightbulb quick fixes**
   - 👻 **Inline ghost text**
   - 🎯 **Hover information**

### Example Suggestions

```typescript
// You type:
fetch('/api/users')

// Code Whisperer suggests:
💡 Use axiosInstance (85% team preference)
// Reason: This repo mostly uses axiosInstance for API calls (used 32 vs 5 times)
```

## 🎮 Commands

Access via Command Palette (`Ctrl+Shift+P`):

- **`Code Whisperer: Rescan Project`** - Rebuild pattern knowledge base
- **`Code Whisperer: Show Knowledge Base`** - View team patterns dashboard
- **`Code Whisperer: Export Team Patterns`** - Save patterns to share with team
- **`Code Whisperer: Import Team Patterns`** - Load shared team patterns
- **`Code Whisperer: Toggle Suggestions`** - Enable/disable suggestions

## ⚙️ Configuration

Configure via VS Code Settings (`Ctrl+,`):

```json
{
  "codeWhisperer.enabled": true,
  "codeWhisperer.suggestionThreshold": 0.7,
  "codeWhisperer.autoScan": true,
  "codeWhisperer.scanDepth": 5
}
```

### Settings Explained

- **`enabled`**: Turn suggestions on/off
- **`suggestionThreshold`**: Confidence level needed to show suggestions (0.1-1.0)
- **`autoScan`**: Automatically scan workspace on startup
- **`scanDepth`**: Maximum directory depth to scan

## 📊 Knowledge Base Dashboard

The sidebar panel shows:

- **📈 Statistics**: Files scanned, patterns found
- **📦 Top Imports**: Most used import patterns
- **🔧 Top Functions**: Most called functions
- **🎨 Code Styles**: Common coding patterns

## 🤝 Team Collaboration

### Sharing Patterns

1. **Export**: `Code Whisperer: Export Team Patterns`
2. **Commit**: Add `team-patterns.json` to your repo
3. **Import**: Team members run `Code Whisperer: Import Team Patterns`

### Best Practices

- **Regular scans**: Run after major refactors
- **Team sync**: Share patterns monthly
- **Threshold tuning**: Adjust based on team preferences
- **Ignore patterns**: Use "Don't show again" for false positives

## 🛠️ Supported Languages

- TypeScript (`.ts`, `.tsx`)
- JavaScript (`.js`, `.jsx`)

## 🎯 Use Cases

### For Junior Developers

- Learn team conventions automatically
- Discover preferred libraries and patterns
- Reduce code review feedback cycles

### For Senior Developers

- Enforce consistency without manual reviews
- Share knowledge passively
- Onboard new team members faster

### For Teams

- Maintain consistent codebases
- Reduce pattern drift over time
- Document implicit knowledge

## 🔧 Troubleshooting

### No Suggestions Appearing?

1. Check if extension is enabled: `Code Whisperer: Toggle Suggestions`
2. Lower suggestion threshold in settings
3. Ensure you're working in a supported file type
4. Run `Code Whisperer: Rescan Project`

### Performance Issues?

1. Reduce `scanDepth` in settings
2. Add exclusion patterns for large directories
3. Disable `autoScan` for very large projects

### Incorrect Suggestions?

1. Use "Don't show again" for persistent false positives
2. Adjust `suggestionThreshold` to be more selective
3. Re-scan after major codebase changes

## 📈 Roadmap

- **🎯 Multi-language support** (Python, Java, etc.)
- **🤖 AI-powered explanations** for pattern preferences
- **📋 Team consensus mode** for marking preferred patterns
- **🔄 Cross-repo learning** for organization-wide patterns
- **📱 Project type awareness** (frontend vs backend patterns)

## 📚 Documentation

For detailed information, see our comprehensive documentation:

- **[📖 Complete Documentation](docs/)** - All guides and references
- **[🔨 Build Instructions](docs/BUILD.md)** - Detailed build process
- **[⚡ Quick Start](docs/QUICK_START.md)** - Get building in minutes
- **[📦 Installation Guide](docs/INSTALL.md)** - How to install and use
- **[🛠️ Development Guide](docs/DEVELOPMENT.md)** - Architecture and contributing

## 🤝 Contributing

We welcome contributions! Please see our [Development Guide](docs/DEVELOPMENT.md) for details.

## 📄 License

MIT License - see [LICENSE](LICENSE) file for details.

## 🙋‍♂️ Support

- **Issues**: [GitHub Issues](https://github.com/SamiurRahmanMukul/code-whisperer-extension/issues)
- **Discussions**: [GitHub Discussions](https://github.com/SamiurRahmanMukul/code-whisperer-extension/discussions)
- **Email**: <support@code-whisperer.dev>

---

Made with ❤️ for better code collaboration
