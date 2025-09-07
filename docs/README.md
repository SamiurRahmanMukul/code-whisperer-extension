# 📚 Code Whisperer Documentation

<p align="center">
  <img src="../assets/logo.png" alt="Code Whisperer Logo" width="96" height="96">
</p>

Welcome to the comprehensive documentation for Code Whisperer - the VS Code extension that helps teams learn from their own codebase patterns.

## 📖 Documentation Index

### 🚀 Getting Started

- **[⚡ Quick Start Guide](QUICK_START.md)** - Get up and running in minutes
- **[📦 Installation Guide](INSTALL.md)** - How to install and configure the extension
- **[🔨 Build Instructions](BUILD.md)** - Complete build process documentation

### 🛠️ Development & Contributing

- **[🛠️ Development Guide](DEVELOPMENT.md)** - Architecture, contributing, and advanced topics
- **[🔨 Build Scripts Guide](BUILD_SCRIPTS.md)** - Detailed build script documentation

## 📋 Quick Reference

### Build Commands

```bash
# Quick build
npm run build

# Clean build
npm run build:clean

# Fast build (skip tests)
npm run build:fast

# Cross-platform
./build.sh        # Linux/macOS
build.bat         # Windows
node build.js     # Any platform
```

### Installation

```bash
# Install from package
code --install-extension code-whisperer-0.0.1.vsix

# Test in development
code .  # Open VS Code
# Press F5 to launch Extension Development Host
```

### Key Features

- 🔍 **Pattern Detection** - Automatically scans codebase for team patterns
- 💡 **Smart Suggestions** - Real-time suggestions while coding
- 📊 **Knowledge Dashboard** - Visual overview of team patterns
- 🔄 **Team Sync** - Export/import patterns for team sharing

## 🎯 Documentation by Role

### For Developers

1. [Quick Start](QUICK_START.md) - Get building immediately
2. [Installation Guide](INSTALL.md) - Install and test the extension
3. [Development Guide](DEVELOPMENT.md) - Understand the architecture

### For Contributors

1. [Development Guide](DEVELOPMENT.md) - Architecture and code structure
2. [Build Scripts Guide](BUILD_SCRIPTS.md) - Build system details
3. [Build Instructions](BUILD.md) - Complete build documentation

### For Team Leads

1. [Installation Guide](INSTALL.md) - Deploy to team
2. [Quick Start](QUICK_START.md) - Get team up to speed
3. [Development Guide](DEVELOPMENT.md) - Understand capabilities

## 🔗 External Resources

- **[Main README](../README.md)** - Project overview and features
- **[Package.json](../package.json)** - Extension manifest and scripts
- **[License](../LICENSE)** - MIT License details

## 📊 Documentation Structure

```path
docs/
├── README.md           # This index file
├── QUICK_START.md      # Fast setup guide
├── INSTALL.md          # Installation instructions
├── BUILD.md            # Complete build guide
├── BUILD_SCRIPTS.md    # Build scripts documentation
└── DEVELOPMENT.md      # Architecture & contributing
```

## 🆘 Need Help?

- **Quick Issues**: Check [Quick Start](QUICK_START.md) troubleshooting
- **Build Problems**: See [Build Instructions](BUILD.md) troubleshooting
- **Development Questions**: Read [Development Guide](DEVELOPMENT.md)
- **Installation Issues**: Check [Installation Guide](INSTALL.md)

## 🔄 Keep Documentation Updated

When making changes to the extension:

1. **Update relevant docs** when adding features
2. **Test build instructions** after changes
3. **Update version numbers** in examples
4. **Keep screenshots current** (if any)

---

Happy coding with Code Whisperer! 🤖✨
