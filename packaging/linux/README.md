# Linux Support & Packaging (Fedora Atomic + KDE Plasma 6 Wayland)

Notes 5.0 runs natively on Linux via **Tauri v2** (GTK3 + WebKitGTK 4.1) with Wayland support, frameless custom window controls, and a translucent frosted-glass UI designed to complement **KDE Plasma 6 Wayland**.

## Frosted Glass & Blur on KDE Plasma 6 Wayland

On Linux, Notes 5.0 initializes its GTK3/WebKitGTK window with a transparent alpha channel (`Color(0, 0, 0, 0)`) and applies a balanced frosted-glass CSS surface (`data-platform="linux"`).

To enable clean frameless translucency and behind-window blur in **KDE Plasma 6**:

1. Enable KWin's Blur effect:
   **System Settings → Window Management → Desktop Effects → Blur**
2. Import the included KWin window rule:
   **System Settings → Window Management → Window Rules → Import…** → select [`com.explorer50.notes.kwinrule`](com.explorer50.notes.kwinrule) → **Apply**.
3. *(Optional)* For stronger Windows Acrylic–like blur behind transparent GTK/WebKitGTK surfaces on Wayland, you can pair this rule with a Plasma 6 force-blur effect plugin (such as *Better Blur DX* / `kwin-effects-forceblur`) matching `com.explorer50.notes` and `nothing-notes`.

## Flatpak (Recommended for Fedora Atomic / Kinoite / Silverblue)

Flatpak manifests and metadata live in [`../flatpak/`](../flatpak/):

- `com.explorer50.notes.yml` — Flatpak builder manifest targeting `org.gnome.Platform` 47 (WebKitGTK 4.1)
- `com.explorer50.notes.desktop` — Freedesktop desktop entry
- `com.explorer50.notes.metainfo.xml` — AppStream metadata

### Local Flatpak Build (Development)

```bash
flatpak install flathub \
  org.gnome.Platform//47 \
  org.gnome.Sdk//47 \
  org.freedesktop.Sdk.Extension.rust-stable//24.08 \
  org.freedesktop.Sdk.Extension.node22//24.08

# For local source builds with network access enabled during dependency fetch:
flatpak-builder --user --install --force-clean \
  --build-args="--share=network" \
  build-dir packaging/flatpak/com.explorer50.notes.yml

flatpak run com.explorer50.notes
```

> **Note for Flathub / offline builds:** Replace `type: dir` with a tagged `git` / `archive` source and vendor Rust (`cargo vendor`) and npm dependencies with `flatpak-cargo-generator` and `flatpak-node-generator`.

## NVIDIA + Wayland (WebKitGTK DMABUF) Note

On some NVIDIA proprietary driver + Wayland setups, WebKitGTK 4.1's default DMA-BUF renderer can cause blank windows or Wayland protocol errors (`Error 71`). If you encounter rendering glitches on NVIDIA:

- **Flatpak:**
  ```bash
  flatpak override --user --env=WEBKIT_DISABLE_DMABUF_RENDERER=1 com.explorer50.notes
  ```
- **RPM / DEB / AppImage:**
  ```bash
  WEBKIT_DISABLE_DMABUF_RENDERER=1 nothing-notes
  ```

AMD and Intel GPUs generally work out of the box with hardware-accelerated DMABUF enabled.

## Native Linux System Dependencies (Building from Source)

### Fedora / Fedora Atomic Toolbox (`toolbox enter` / `distrobox`)

```bash
sudo dnf install -y \
  webkit2gtk4.1-devel \
  gtk3-devel \
  librsvg2-devel \
  libappindicator-gtk3-devel \
  openssl-devel \
  patchelf
```

### Ubuntu 24.04 / Debian

```bash
sudo apt-get update && sudo apt-get install -y \
  libwebkit2gtk-4.1-dev \
  libgtk-3-dev \
  librsvg2-dev \
  patchelf \
  libayatana-appindicator3-dev \
  libssl-dev
```

Then build the frontend and native Linux bundles (`deb`, `rpm`, `appimage`):

```bash
npm ci
npm run tauri build
```
