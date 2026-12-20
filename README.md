<p align="center">
  <img src="src-tauri/app-icon.svg" width="84" height="84" alt="Notes 5.0 icon" />
</p>

<h1 align="center">Notes 5.0</h1>

<p align="center">
  <strong>A Nothing OS 5.0-inspired frosted glass notepad for Windows — built with Tauri v2, React, and Rust.</strong>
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

**Notes 5.0** is a lightweight, fast, native Windows notepad inspired by the visual language of **Nothing OS 5.0**. It combines real Windows Acrylic frosted-glass translucency, soft rounded surfaces, dot-matrix accents, and crisp modern typography (**Plus Jakarta Sans** + **JetBrains Mono**) with effortless folder and note organization.

### Features

- **Native Windows Acrylic Glass**: Real translucent blur that softly diffuses your desktop wallpaper and background windows, with seamless switching between **Dark Glass** and **Light Glass**.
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
2. Download the Windows installer (`Notes 5.0_0.1.0_x64-setup.exe` or `.msi`).
3. Run the installer and start taking notes.

### Local Development

Prerequisites: **Node.js 20+** and **Rust** (`cargo` + Windows WebView2 runtime).

```bash
npm install
npm run tauri dev
```

To build the production Windows installer:

```bash
npm run tauri build
```

---

## Español

**Notes 5.0** es un bloc de notas ligero y nativo para Windows inspirado en el lenguaje visual de **Nothing OS 5.0**. Combina transparencia **Acrylic** real de Windows, paneles redondeados de cristal esmerilado, detalles en matriz de puntos y una tipografía moderna y legible (**Plus Jakarta Sans** + **JetBrains Mono**) con una organización fluida de carpetas y notas.

### Características

- **Cristal Acrylic nativo en Windows**: desenfoque translúcido real que deja pasar los colores del fondo de pantalla y de las ventanas traseras, con cambio instantáneo entre **Cristal Oscuro** y **Cristal Claro**.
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
2. Descarga el instalador para Windows (`Notes 5.0_0.1.0_x64-setup.exe` o `.msi`).
3. Ejecuta el instalador y empieza a escribir.

### Desarrollo local

Requisitos: **Node.js 20+** y **Rust** (`cargo` + WebView2 en Windows).

```bash
npm install
npm run tauri dev
```

Para compilar el instalador de producción en Windows:

```bash
npm run tauri build
```
