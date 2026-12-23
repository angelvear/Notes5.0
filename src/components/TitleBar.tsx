import { useEffect, useState } from "react";
import { getCurrentWindow } from "@tauri-apps/api/window";
import { Minus, Moon, Square, Copy, Sun, X } from "lucide-react";
import { isTauriRuntime } from "../storage";
import type { Translations } from "../i18n";
import type { Language, ThemeMode } from "../types";

interface TitleBarProps {
  theme: ThemeMode;
  language: Language;
  t: Translations;
  onToggleTheme: () => void;
  onToggleLanguage: () => void;
  totalNotes: number;
  totalFolders: number;
}

export function TitleBar({
  theme,
  language,
  t,
  onToggleTheme,
  onToggleLanguage,
  totalNotes,
  totalFolders,
}: TitleBarProps) {
  const [isMaximized, setIsMaximized] = useState(false);
  const inTauri = isTauriRuntime();

  useEffect(() => {
    if (!inTauri) return;
    const win = getCurrentWindow();
    const syncMaximized = () => {
      win
        .isMaximized()
        .then((maximized) => {
          setIsMaximized(maximized);
          document.documentElement.setAttribute(
            "data-maximized",
            maximized ? "true" : "false"
          );
        })
        .catch(() => {});
    };
    syncMaximized();
    const unlistenPromise = win.onResized(syncMaximized);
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
          {t.badgeCount(totalNotes, totalFolders)}
        </span>
      </div>

      <div className="titlebar-controls">
        <button
          type="button"
          className="lang-pill-btn"
          onClick={onToggleLanguage}
          aria-label={t.switchLanguage}
        >
          {language.toUpperCase()}
        </button>

        <button
          type="button"
          className="icon-pill-btn"
          onClick={onToggleTheme}
          aria-label={theme === "dark" ? t.switchToLight : t.switchToDark}
        >
          {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
        </button>

        {inTauri && (
          <>
            <button
              type="button"
              className="icon-pill-btn"
              onClick={handleMinimize}
              aria-label={t.minimize}
            >
              <Minus size={15} />
            </button>
            <button
              type="button"
              className="icon-pill-btn"
              onClick={handleToggleMaximize}
              aria-label={t.maximizeOrRestore}
            >
              {isMaximized ? <Copy size={13} /> : <Square size={13} />}
            </button>
            <button
              type="button"
              className="icon-pill-btn close-btn"
              onClick={handleClose}
              aria-label={t.close}
            >
              <X size={15} />
            </button>
          </>
        )}
      </div>
    </header>
  );
}
