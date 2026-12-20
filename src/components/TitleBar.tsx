import { useEffect, useState } from "react";
import { getCurrentWindow } from "@tauri-apps/api/window";
import { Minus, Moon, Square, Copy, Sun, X } from "lucide-react";
import { isTauriRuntime } from "../storage";
import type { ThemeMode } from "../types";

interface TitleBarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  totalNotes: number;
  totalFolders: number;
}

export function TitleBar({
  theme,
  onToggleTheme,
  totalNotes,
  totalFolders,
}: TitleBarProps) {
  const [isMaximized, setIsMaximized] = useState(false);
  const inTauri = isTauriRuntime();

  useEffect(() => {
    if (!inTauri) return;
    const win = getCurrentWindow();
    win.isMaximized().then(setIsMaximized).catch(() => {});
    const unlistenPromise = win.onResized(() => {
      win.isMaximized().then(setIsMaximized).catch(() => {});
    });
    return () => {
      unlistenPromise.then((unlisten) => unlisten()).catch(() => {});
    };
  }, [inTauri]);

  const handleMinimize = () => {
    if (!inTauri) return;
    getCurrentWindow().minimize().catch(() => {});
  };

  const handleToggleMaximize = () => {
    if (!inTauri) return;
    getCurrentWindow().toggleMaximize().catch(() => {});
  };

  const handleClose = () => {
    if (!inTauri) return;
    getCurrentWindow().close().catch(() => {});
  };

  return (
    <header className="titlebar" data-tauri-drag-region>
      <div className="titlebar-brand" data-tauri-drag-region>
        <div className="brand-dot-matrix" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </div>
        <span className="brand-title">NOTES</span>
        <span className="brand-badge">
          OS 5.0 · {totalNotes}N / {totalFolders}C
        </span>
      </div>

      <div className="titlebar-controls">
        <button
          type="button"
          className="icon-pill-btn"
          onClick={onToggleTheme}
          aria-label={
            theme === "dark"
              ? "Cambiar a cristal claro"
              : "Cambiar a cristal oscuro"
          }
        >
          {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
        </button>

        {inTauri && (
          <>
            <button
              type="button"
              className="icon-pill-btn"
              onClick={handleMinimize}
              aria-label="Minimizar ventana"
            >
              <Minus size={15} />
            </button>
            <button
              type="button"
              className="icon-pill-btn"
              onClick={handleToggleMaximize}
              aria-label="Maximizar o restaurar ventana"
            >
              {isMaximized ? <Copy size={13} /> : <Square size={13} />}
            </button>
            <button
              type="button"
              className="icon-pill-btn close-btn"
              onClick={handleClose}
              aria-label="Cerrar ventana"
            >
              <X size={15} />
            </button>
          </>
        )}
      </div>
    </header>
  );
}
