# 📦 Installing Code Whisperer Extension

## 🚀 Quick Installation

### Method 1: Install from VSIX (Recommended for Testing)

1. **Locate the package file**: `code-whisperer-0.0.1.vsix` (3.7MB)

2. **Install via VS Code Command Line**:

   ```bash
   code --install-extension code-whisperer-0.0.1.vsix
   ```

3. **Or install via VS Code UI**:

   - Open VS Code
   - Press `Ctrl+Shift+P` (or `Cmd+Shift+P` on Mac)
   - Type "Extensions: Install from VSIX"
   - Select the `code-whisperer-0.0.1.vsix` file
   - Click "Install"

4. **Restart VS Code** when prompted

### Method 2: Development Mode (For Contributors)

1. **Clone and build**:

   ```bash
   git clone <repository-url>
   cd code-whisperer
   npm install
   npm run compile
   ```

2. **Open in VS Code**:

   ```bash
   code .
   ```

3. **Launch Extension Development Host**:
   - Press `F5` or go to `Run > Start Debugging`
   - A new VS Code window opens with the extension loaded

## ✅ Verify Installation

1. **Check Extensions List**:

   - Go to Extensions view (`Ctrl+Shift+X`)
   - Search for "Code Whisperer"
   - Should show as installed with the Code Whisperer logo

2. **Test Commands**:

   - Press `Ctrl+Shift+P`
   - Type "Code Whisperer"
   - You should see commands like:
     - "Code Whisperer: Rescan Project"
     - "Code Whisperer: Show Knowledge Base"
     - "Code Whisperer: Export Team Patterns"

3. **Check Sidebar Panel**:
   - Look for "Code Whisperer" panel in the Explorer sidebar
   - Should show when you have a workspace open

## 🎯 First Use

1. **Open a TypeScript/JavaScript project**
2. **Run initial scan**:
   - `Ctrl+Shift+P` → "Code Whisperer: Rescan Project"
   - Wait for scan to complete
3. **Start coding** - suggestions will appear as you type!

## ⚙️ Configuration

Access settings via `File > Preferences > Settings` and search for "Code Whisperer":

- **Enable/Disable**: `codeWhisperer.enabled`
- **Suggestion Threshold**: `codeWhisperer.suggestionThreshold` (0.1-1.0)
- **Auto Scan**: `codeWhisperer.autoScan`
- **Scan Depth**: `codeWhisperer.scanDepth`

## 🔧 Troubleshooting

### Extension Not Loading

- Check VS Code version (requires 1.103.0+)
- Restart VS Code completely
- Check Output panel for errors

### No Suggestions Appearing

- Ensure you're in a TypeScript/JavaScript file
- Run "Code Whisperer: Rescan Project"
- Check if extension is enabled in settings
- Lower the suggestion threshold

### Performance Issues

- Reduce scan depth in settings
- Add exclusion patterns for large directories
- Disable auto-scan for very large projects

## 🗑️ Uninstallation

### Via VS Code UI

1. Go to Extensions view (`Ctrl+Shift+X`)
2. Find "Code Whisperer"
3. Click the gear icon → "Uninstall"

### Via Command Line

```bash
code --uninstall-extension code-whisperer
```

## 📊 System Requirements

- **VS Code**: 1.103.0 or higher
- **Node.js**: 18+ (for development only)
- **Operating System**: Windows, macOS, or Linux
- **Languages**: TypeScript, JavaScript, TSX, JSX

## 🆘 Support

If you encounter issues:

1. **Check the logs**: VS Code Developer Tools (`Help > Toggle Developer Tools`)
2. **File an issue**: [GitHub Issues](https://github.com/SamiurRahmanMukul/code-whisperer-extension/issues)
3. **Community**: [GitHub Discussions](https://github.com/SamiurRahmanMukul/code-whisperer-extension/discussions)

---

Happy Coding with Code Whisperer! 🤖✨
