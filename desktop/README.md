# Echo Music - Desktop Application

This directory contains the desktop application configuration and build setup for **Echo Music** on Windows (`.exe`), macOS, and Linux.

## Architecture

Echo Music Desktop uses **Tauri** (or Compose Desktop) to wrap the core Echo Music player logic into a native desktop application.

* **High Performance**: Native system webview with minimal memory footprint (~15–30 MB RAM).
* **Cross-Platform**: Compiles to native executables:
  * Windows (`.exe` / `.msi`)
  * macOS (`.dmg` / `.app`)
  * Linux (`.AppImage` / `.deb`)
* **No CORS Proxy Required**: Desktop native HTTP calls execute directly without browser CORS restrictions.

## Building for Windows (`.exe`)

### Prerequisites
1. **Node.js**: `v18.0.0` or higher.
2. **Rust & Cargo**: Required for Tauri desktop compilation ([https://www.rust-lang.org/tools/install](https://www.rust-lang.org/tools/install)).
3. **C++ Build Tools**: Visual Studio C++ Build Tools on Windows.

### Building
```bash
# Navigate to desktop directory
cd desktop

# Install dependencies
npm install

# Run in desktop development mode
npm run tauri dev

# Build production .exe release
npm run tauri build
```

The output `.exe` installer will be generated in `desktop/src-tauri/target/release/bundle/msi/` or `nsis/`.
