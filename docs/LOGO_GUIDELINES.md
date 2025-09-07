# 🎨 Logo Guidelines - Code Whisperer Extension

## 📁 Logo File Location

The extension logo is located at:

```path
assets/logo.png
```

## 📊 Current Logo Specifications

- **File**: `assets/logo.png`
- **Dimensions**: 1024x1024 pixels
- **Format**: PNG
- **Size**: ~1.5MB
- **Color Depth**: 8-bit RGB

## 🎯 VS Code Extension Logo Requirements

### Recommended Specifications

- **Dimensions**: 128x128 pixels (minimum) to 1024x1024 pixels (maximum)
- **Format**: PNG with transparency support
- **Size**: Under 1MB (preferably under 500KB)
- **Aspect Ratio**: 1:1 (square)

### Usage in Extension

The logo is used in:

1. **VS Code Marketplace** - Extension listing page
2. **Extensions Panel** - When browsing installed extensions
3. **Extension Details** - In VS Code's extension details view
4. **README.md** - Project documentation
5. **Documentation** - Various documentation pages

## 🔧 Logo Configuration

### Package.json Configuration

```json
{
  "icon": "assets/logo.png"
}
```

### README.md Usage

```markdown
<p align="center">
  <img src="assets/logo.png" alt="Code Whisperer Logo" width="128" height="128">
</p>
```

## 🎨 Design Guidelines

### Visual Elements

- Should represent the concept of "code intelligence" or "pattern detection"
- Use colors that work well in both light and dark themes
- Maintain clarity at small sizes (32x32 pixels)
- Avoid text in the logo (use symbols/icons instead)

### Brand Consistency

- Use consistent colors across all extension materials
- Maintain the same logo across all platforms and documentation
- Ensure logo works on various backgrounds

## 📦 Packaging Considerations

### File Size Optimization

The current logo (1.5MB) increases the extension package size. Consider:

1. **Compression**: Use PNG optimization tools
2. **Format**: Consider SVG for scalability (if VS Code supports it)
3. **Multiple Sizes**: Provide different sizes for different use cases

### Optimization Commands

```bash
# Using ImageOptimize (macOS)
imageoptim assets/logo.png

# Using pngquant (cross-platform)
pngquant --quality=65-80 assets/logo.png

# Using online tools
# - TinyPNG (https://tinypng.com/)
# - ImageOptim (https://imageoptim.com/)
```

## 🔄 Logo Updates

### When to Update Logo

- Rebranding or visual identity changes
- Performance optimization needs
- VS Code marketplace requirements changes
- User feedback on visibility/clarity

### Update Process

1. Replace `assets/logo.png` with new logo
2. Test extension packaging: `npm run package`
3. Verify logo appears correctly in VS Code
4. Update documentation if logo usage changes
5. Test on both light and dark themes

## 📋 Checklist for Logo Changes

- [ ] Logo dimensions are appropriate (128x128 to 1024x1024)
- [ ] File size is reasonable (under 1MB)
- [ ] Logo is clear at small sizes
- [ ] Works well on light and dark backgrounds
- [ ] Extension packages successfully
- [ ] Logo appears in VS Code Extensions panel
- [ ] README.md displays logo correctly
- [ ] Documentation pages show logo properly

## 🎯 Best Practices

1. **Test Visibility**: Check logo at various sizes (32px, 64px, 128px)
2. **Theme Compatibility**: Test on both light and dark VS Code themes
3. **File Optimization**: Keep file size minimal for faster downloads
4. **Backup Original**: Keep high-resolution source files
5. **Version Control**: Track logo changes in git history

---

Keep the logo professional and recognizable! 🎨✨
