<p align="center">
  <img src="src-tauri/app-icon.svg" width="84" height="84" alt="Notes 5.0 icon" />
</p>

<h1 align="center">Notes 5.0</h1>

<p align="center">
  <strong>A Nothing OS 5.0-inspired frosted glass notepad for Windows &amp; Linux — built with Tauri v2, React, and Rust.</strong>
</p>

<p align="center">
  <a href="#english">🇬🇧 English</a> ·
  <a href="#español">🇪🇸 Español</a> ·
  <a href="https://github.com/angelvear/Notes5.0/releases">⬇️ Download Release</a>
</p>

<p align="center">
  <img src="docs/screenshots/dark-glass.png" alt="Notes 5.0 Dark Glass" width="100%" />
</p>

---

## English

**Notes 5.0** is a lightweight, fast, native notepad for **Windows and Linux** inspired by the visual language of **Nothing OS 5.0**. It combines real Windows Acrylic frosted-glass translucency (and transparent Wayland/Plasma 6 glass on Linux), soft rounded surfaces, dot-matrix accents, and crisp modern typography (**Plus Jakarta Sans** + **JetBrains Mono**) with effortless folder and note organization.

### Features

- **Native Frosted Glass (Windows & Linux)**:
  - **Windows 11**: Real Acrylic translucent blur that softly diffuses your desktop wallpaper and background windows, with seamless switching between **Dark Glass** and **Light Glass**.
  - **Linux (Fedora Atomic / KDE Plasma 6 Wayland)**: Transparent GTK3/WebKitGTK surface paired with an importable KWin 6 window rule ([`packaging/linux/com.explorer50.notes.kwinrule`](packaging/linux/com.explorer50.notes.kwinrule)) and a tuned frosted-glass tint.
- **Flexible Organization**:
  - Create **folders** with custom color tags, rename them inline, and edit their tag color anytime.
  - Create **notes inside folders** or keep loose **notes outside folders** (*Sin carpeta*).
  - **Move notes effortlessly** between folders, pull them out of folders, or drop loose notes into folders via smooth **drag & drop** or quick menus in both the note list and editor header.
- **Fast & Distraction-Free Writing**:
  - Auto-saved locally as atomic JSON in your Windows `AppData` directory (100% offline, no account required).
  - Pin important notes, real-time search (`Ctrl+K`), live word/character counter, and keyboard shortcuts (`Ctrl+N` new note, `Ctrl+Shift+N` new folder).
- **Lightweight Native Footprint**: Built with **Tauri v2** + **Rust** + **React 19** + **TypeScript**.
- **Bilingual UI (`ES` / `EN`)**: Switch instantly between Spanish and English from the top bar (saved automatically).

### Screenshots

| Dark Glass | Light Glass |
| :---: | :---: |
| ![Dark Glass](docs/screenshots/dark-glass.png) | ![Light Glass](docs/screenshots/light-glass.png) |

<p align="center">
  <img src="docs/screenshots/folders-editor.png" alt="Creating and editing folders with custom tag colors" width="85%" />
</p>

### Download & Installation

1. Go to the [Releases](https://github.com/angelvear/Notes5.0/releases) page.
2. Download the installer for your platform:
   - **Windows**: `Notes 5.0_x.y.z_x64-setup.exe` or `.msi`
   - **Linux**: `.rpm` (Fedora), `.deb` (Ubuntu/Debian), `.AppImage`, or build the **Flatpak** (`packaging/flatpak/com.explorer50.notes.yml`) for Fedora Atomic / Kinoite.
3. Run the installer and start taking notes.

#### Linux (KDE Plasma 6 Wayland & Fedora Atomic) Notes

- **KWin Blur Rule**: Import [`packaging/linux/com.explorer50.notes.kwinrule`](packaging/linux/com.explorer50.notes.kwinrule) in *System Settings → Window Management → Window Rules → Import…* and make sure *Desktop Effects → Blur* is enabled.
- **NVIDIA + Wayland**: If WebKitGTK's DMA-BUF renderer causes blank windows on proprietary NVIDIA drivers, launch with `WEBKIT_DISABLE_DMABUF_RENDERER=1` (or `flatpak override --user --env=WEBKIT_DISABLE_DMABUF_RENDERER=1 com.explorer50.notes`).
- Full Linux & Flatpak guide: [`packaging/linux/README.md`](packaging/linux/README.md).

### Local Development

Prerequisites: **Node.js 20+**, **Rust** (`cargo`), and platform WebView dependencies (WebView2 on Windows, or `webkit2gtk4.1-devel` / `libwebkit2gtk-4.1-dev` + `gtk3-devel` / `libgtk-3-dev` on Linux).

```bash
npm install
npm run tauri dev
```

To build production installers for your current OS:

```bash
npm run tauri build
```

---

## Español

**Notes 5.0** es un bloc de notas ligero y nativo para **Windows y Linux** inspirado en el lenguaje visual de **Nothing OS 5.0**. Combina transparencia **Acrylic** real en Windows (y cristal translúcido en Linux Wayland / KDE Plasma 6), paneles redondeados de cristal esmerilado, detalles en matriz de puntos y una tipografía moderna y legible (**Plus Jakarta Sans** + **JetBrains Mono**) con una organización fluida de carpetas y notas.

### Características

- **Cristal esmerilado nativo (Windows y Linux)**:
  - **Windows 11**: desenfoque **Acrylic** real que deja pasar los colores del fondo de pantalla y de las ventanas traseras, con cambio instantáneo entre **Cristal Oscuro** y **Cristal Claro**.
  - **Linux (Fedora Atomic / KDE Plasma 6 Wayland)**: ventana GTK3/WebKitGTK transparente con regla KWin 6 importable ([`packaging/linux/com.explorer50.notes.kwinrule`](packaging/linux/com.explorer50.notes.kwinrule)) y acabado translúcido optimizado.
- **Organización flexible**:
  - Crea **carpetas** con etiqueta de color personalizable, renómbralas en línea y cambia su color en cualquier momento.
  - Crea **notas dentro de carpetas** o mantén **notas sueltas fuera de carpetas** (*Sin carpeta*).
  - **Mueve notas entre carpetas**, sácalas de una carpeta o mételas en otra arrastrando y soltando (*Drag & Drop*) o desde los menús rápidos de la lista y del editor.
- **Escritura rápida y sin distracciones**:
  - Guardado automático local en disco con escritura atómica (`AppData`, 100% offline y privado).
  - Fijado de notas, búsqueda instantánea (`Ctrl+K`), contador de palabras y caracteres, y atajos (`Ctrl+N` nueva nota, `Ctrl+Shift+N` nueva carpeta).
- **Ligero y nativo**: desarrollado con **Tauri v2** + **Rust** + **React 19** + **TypeScript**.
- **Interfaz bilingüe (`ES` / `EN`)**: cambia al instante entre español e inglés desde la barra superior (se guarda automáticamente).

### Descarga e instalación

1. Entra en la sección de [Releases](https://github.com/angelvear/Notes5.0/releases).
2. Descarga el paquete para tu sistema:
   - **Windows**: `Notes 5.0_x.y.z_x64-setup.exe` o `.msi`
   - **Linux**: `.rpm` (Fedora), `.deb` (Ubuntu/Debian), `.AppImage`, o **Flatpak** (`packaging/flatpak/com.explorer50.notes.yml`, ideal para Fedora Atomic / Kinoite).
3. Instala la aplicación y empieza a escribir.

> **KDE Plasma 6 Wayland y NVIDIA**: consulta la guía completa en [`packaging/linux/README.md`](packaging/linux/README.md) para importar la regla de desenfoque de KWin y el ajuste `WEBKIT_DISABLE_DMABUF_RENDERER=1` en tarjetas NVIDIA.

### Desarrollo local

Requisitos: **Node.js 20+**, **Rust** (`cargo`) y dependencias WebView del sistema (WebView2 en Windows, o `webkit2gtk4.1-devel` / `libwebkit2gtk-4.1-dev` y `gtk3-devel` / `libgtk-3-dev` en Linux).

```bash
npm install
npm run tauri dev
```

Para compilar los instaladores de producción en tu sistema operativo:

```bash
npm run tauri build
```
