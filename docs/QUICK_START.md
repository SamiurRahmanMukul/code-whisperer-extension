# ⚡ Quick Start - Building Code Whisperer Extension

## 🚀 One-Line Build Commands

Choose your preferred method:

```bash
# Method 1: Direct script (Linux/macOS)
./build.sh

# Method 2: Direct script (Windows)
build.bat

# Method 3: Cross-platform npm
npm run build

# Method 4: Node.js script
node build.js
```

## 🎯 Common Build Scenarios

### First Time Setup

```bash
# Clone and build
git clone https://github.com/SamiurRahmanMukul/code-whisperer-extension.git
cd code-whisperer-extension
npm run build
```

### Development Build

```bash
# Fast build (skip tests)
npm run build:fast

# Watch mode for continuous development
npm run watch
```

### Production Build

```bash
# Clean build with all checks
npm run build:clean
```

### Quick Package Only

```bash
# If already compiled
npm run package
```

## 📦 What You Get

After building, you'll have:

- ✅ `out/` - Compiled JavaScript files
- ✅ `code-whisperer-0.0.1.vsix` - Installable extension package

## 🔧 Install & Test

```bash
# Install the extension
code --install-extension code-whisperer-0.0.1.vsix

# Or test in development mode
code .  # Open VS Code
# Press F5 to launch Extension Development Host
```

## 🆘 Troubleshooting

### Build Fails?

```bash
# Check prerequisites
node --version  # Should be 18+
npm --version

# Clean and retry
rm -rf out node_modules
npm install
npm run build:clean
```

### Permission Issues? (Linux/macOS)

```bash
chmod +x build.sh
```

### Need Help?

```bash
# Show all options
./build.sh --help
npm run build -- --help
```

---

That's it! Your extension is ready to use! 🎉
