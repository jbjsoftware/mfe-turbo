# MFE Turbo Desktop App

An Electron wrapper for the MFE Turbo host application, providing native desktop functionality across Windows, macOS, and Linux.

## Quick Start

### Development

```bash
# Start both host and desktop apps
pnpm desktop:dev
```

### Building

```bash
# Build for current platform
pnpm desktop:dist

# Build for specific platforms
pnpm desktop:dist:mac
pnpm desktop:dist:win
pnpm desktop:dist:linux
```

## Features

✅ **Dual Mode Operation**

- **Dev Mode**: Loads from `localhost:3000` with hot reloading
- **Prod Mode**: Loads from bundled host app files

✅ **Cross-Platform Support**

- macOS (Intel & Apple Silicon)
- Windows (x64 & x86)
- Linux (AppImage, DEB, RPM)

✅ **Security First**

- Context isolation enabled
- Node integration disabled
- Secure IPC communication
- External links open in browser

✅ **Auto-Updates**

- Built-in update mechanism
- Configurable update server
- Silent background updates

✅ **Developer Experience**

- Coordinated development workflow
- Automatic host app detection
- TypeScript throughout
- Hot reloading support

## Project Structure

```
src/apps/desktop/
├── src/main/main.ts         # Main Electron process
├── src/preload/preload.ts   # Secure IPC bridge
├── scripts/                 # Development & build scripts
├── assets/                  # App icons & resources
├── electron-builder.config.js # Packaging configuration
└── package.json            # Dependencies & scripts
```

## Configuration

The desktop app is pre-configured with sensible defaults, but you may want to customize:

1. **App Identity** (`electron-builder.config.js`)
   - App ID and name
   - Publisher information
   - Update server URL

2. **Window Behavior** (`src/main/main.ts`)
   - Default window size
   - Minimum dimensions
   - DevTools behavior

3. **Icons** (`assets/`)
   - Replace placeholder icons with your branding
   - Supports PNG, ICO, and ICNS formats

## Architecture

### Development Flow

1. Host app serves on `localhost:3000`
2. Desktop app detects host availability
3. Electron loads host app in secure webview
4. Changes in host app auto-reload in desktop

### Production Flow

1. Host app builds to `dist/` directory
2. Desktop build process copies host files
3. Electron packages everything into native app
4. Single executable with all dependencies

### Security Model

- **Main Process**: Native system access, no web content
- **Renderer Process**: Web content, no Node.js access
- **Preload Script**: Secure bridge for IPC communication
- **Context Isolation**: Prevents code injection attacks

## Workspace Integration

The desktop app is fully integrated with the monorepo structure:

- **pnpm Workspace**: Shared dependencies and scripts
- **Turbo**: Coordinated builds and caching
- **TypeScript**: Shared configuration inheritance
- **Tooling**: Consistent linting and formatting

## Next Steps

1. **Branding**: Replace placeholder icons with your app icons
2. **Code Signing**: Set up certificates for distribution
3. **CI/CD**: Automate builds and releases
4. **Updates**: Configure your update server
5. **Features**: Add desktop-specific functionality via IPC

For detailed setup instructions, see `src/apps/desktop/SETUP.md`.
