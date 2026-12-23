import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { FileText } from "lucide-react";
import { TitleBar } from "./components/TitleBar";
import { Sidebar } from "./components/Sidebar";
import { NoteList } from "./components/NoteList";
import { NoteEditor } from "./components/NoteEditor";
import { translations } from "./i18n";
import {
  detectPlatform,
  detectPlatformSync,
  isTauriRuntime,
  loadWorkspace,
  saveWorkspace,
} from "./storage";
import type { Folder, Language, Note, ThemeMode, ViewFilter } from "./types";

interface DragState {
  noteId: string;
  noteTitle: string;
  x: number;
  y: number;
  target: string | "root" | null;
}

function createId(prefix: string): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return `${prefix}-${crypto.randomUUID()}`;
  }
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function findDropTargetAt(x: number, y: number): string | "root" | null {
  const elements = document.elementsFromPoint(x, y);
  for (const el of elements) {
    const dropEl = el.closest<HTMLElement>("[data-drop-target]");
    if (dropEl) {
      const value = dropEl.getAttribute("data-drop-target");
      if (value === "root") return "root";
      if (value) return value;
    }
  }
  return null;
}

export function App() {
  const [folders, setFolders] = useState<Folder[]>([]);
  const [notes, setNotes] = useState<Note[]>([]);
  const [theme, setTheme] = useState<ThemeMode>("dark");
  const [language, setLanguage] = useState<Language>("es");
  const [hydrated, setHydrated] = useState(false);

  const [view, setView] = useState<ViewFilter>({ type: "all" });
  const [selectedNoteId, setSelectedNoteId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [dragState, setDragState] = useState<DragState | null>(null);
  const [creatingFolder, setCreatingFolder] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const moveNoteRef = useRef<
    (noteId: string, targetFolderId: string | null) => void
  >(() => {});

  const t = translations[language];

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 2400);
  }, []);

  // Load persisted data on mount
  useEffect(() => {
    let active = true;
    loadWorkspace().then((data) => {
      if (!active) return;
      setFolders(data.folders);
      setNotes(data.notes);
      setTheme(data.theme);
      setLanguage(data.language);
      setSelectedNoteId(data.notes[0]?.id ?? null);
      setHydrated(true);
    });
    return () => {
      active = false;
    };
  }, []);

  // Apply theme, language & runtime/platform attributes to document
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.setAttribute("lang", language);
    document.documentElement.setAttribute(
      "data-runtime",
      isTauriRuntime() ? "tauri" : "web"
    );
  }, [theme, language]);

  // Detect host OS so platform-specific glass tuning applies cleanly (e.g. Linux Wayland)
  useEffect(() => {
    let active = true;
    document.documentElement.setAttribute("data-platform", detectPlatformSync());
    detectPlatform().then((platform) => {
      if (active) {
        document.documentElement.setAttribute("data-platform", platform);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  // Toggle grabbing cursor class while dragging
  useEffect(() => {
    if (dragState) {
      document.body.classList.add("is-dragging-note");
    } else {
      document.body.classList.remove("is-dragging-note");
    }
    return () => {
      document.body.classList.remove("is-dragging-note");
    };
  }, [dragState]);

  // Debounced auto-save
  useEffect(() => {
    if (!hydrated) return;
    setIsSaving(true);
    const timer = window.setTimeout(() => {
      saveWorkspace({ folders, notes, theme, language })
        .catch((err) => console.error("Error guardando workspace:", err))
        .finally(() => setIsSaving(false));
    }, 220);
    return () => window.clearTimeout(timer);
  }, [folders, notes, theme, language, hydrated]);

  // Filtered and sorted notes for the active view
  const visibleNotes = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return notes
      .filter((note) => {
        if (view.type === "root" && note.folderId !== null) return false;
        if (view.type === "folder" && note.folderId !== view.folderId)
          return false;
        if (!query) return true;
        return (
          note.title.toLowerCase().includes(query) ||
          note.content.toLowerCase().includes(query)
        );
      })
      .sort((a, b) => {
        if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
        return b.updatedAt - a.updatedAt;
      });
  }, [notes, view, searchQuery]);

  const selectedNote = useMemo(
    () => notes.find((n) => n.id === selectedNoteId) ?? null,
    [notes, selectedNoteId]
  );

  const handleCreateNote = useCallback(
    (folderId: string | null) => {
      const now = Date.now();
      const newNote: Note = {
        id: createId("note"),
        title: "",
        content: "",
        folderId,
        pinned: false,
        createdAt: now,
        updatedAt: now,
      };
      setNotes((prev) => [newNote, ...prev]);
      setSelectedNoteId(newNote.id);
      if (folderId !== null) {
        setView({ type: "folder", folderId });
      } else if (view.type === "folder") {
        setView({ type: "root" });
      }
    },
    [view.type]
  );

  const handleUpdateNote = useCallback(
    (noteId: string, patch: Partial<Pick<Note, "title" | "content">>) => {
      const now = Date.now();
      setNotes((prev) =>
        prev.map((n) =>
          n.id === noteId ? { ...n, ...patch, updatedAt: now } : n
        )
      );
    },
    []
  );

  const handleTogglePin = useCallback((noteId: string) => {
    setNotes((prev) =>
      prev.map((n) =>
        n.id === noteId ? { ...n, pinned: !n.pinned, updatedAt: Date.now() } : n
      )
    );
  }, []);

  const handleDeleteNote = useCallback(
    (noteId: string) => {
      setNotes((prev) => {
        const remaining = prev.filter((n) => n.id !== noteId);
        if (selectedNoteId === noteId) {
          setSelectedNoteId(remaining[0]?.id ?? null);
        }
        return remaining;
      });
      showToast(t.toastNoteDeleted);
    },
    [selectedNoteId, showToast, t.toastNoteDeleted]
  );

  const handleMoveNoteToFolder = useCallback(
    (noteId: string, targetFolderId: string | null) => {
      const note = notes.find((n) => n.id === noteId);
      if (!note || note.folderId === targetFolderId) return;

      setNotes((prev) =>
        prev.map((n) =>
          n.id === noteId
            ? { ...n, folderId: targetFolderId, updatedAt: Date.now() }
            : n
        )
      );

      if (targetFolderId === null) {
        showToast(t.toastMovedToRoot);
      } else {
        const folder = folders.find((f) => f.id === targetFolderId);
        showToast(t.toastMovedToFolder(folder?.name ?? t.folderFallback));
      }
    },
    [folders, notes, showToast, t]
  );

  moveNoteRef.current = handleMoveNoteToFolder;

  // Pointer-based drag & drop (works 100% reliably on Windows Tauri WebView2)
  const handlePointerDownNote = useCallback(
    (note: Note, startX: number, startY: number) => {
      let activeDrag = false;
      let latestTarget: string | "root" | null = null;
      const noteTitle = note.title.trim() || t.untitledNote;

      const handlePointerMove = (e: PointerEvent) => {
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        if (!activeDrag) {
          if (Math.hypot(dx, dy) < 6) return;
          activeDrag = true;
        }
        latestTarget = findDropTargetAt(e.clientX, e.clientY);
        setDragState({
          noteId: note.id,
          noteTitle,
          x: e.clientX,
          y: e.clientY,
          target: latestTarget,
        });
      };

      const cleanup = () => {
        window.removeEventListener("pointermove", handlePointerMove);
        window.removeEventListener("pointerup", handlePointerUp);
        window.removeEventListener("pointercancel", handlePointerCancel);
      };

      const handlePointerUp = () => {
        cleanup();
        if (activeDrag && latestTarget !== null) {
          moveNoteRef.current(
            note.id,
            latestTarget === "root" ? null : latestTarget
          );
        }
        setDragState(null);
      };

      const handlePointerCancel = () => {
        cleanup();
        setDragState(null);
      };

      window.addEventListener("pointermove", handlePointerMove);
      window.addEventListener("pointerup", handlePointerUp);
      window.addEventListener("pointercancel", handlePointerCancel);
    },
    [t.untitledNote]
  );

  const handleCreateFolder = useCallback(
    (name: string, color: string) => {
      const now = Date.now();
      const folder: Folder = {
        id: createId("folder"),
        name,
        color,
        createdAt: now,
        updatedAt: now,
      };
      setFolders((prev) => [...prev, folder]);
      setView({ type: "folder", folderId: folder.id });
      showToast(t.toastFolderCreated(name));
    },
    [showToast, t]
  );

  const handleUpdateFolder = useCallback(
    (folderId: string, name: string, color: string) => {
      setFolders((prev) =>
        prev.map((f) =>
          f.id === folderId ? { ...f, name, color, updatedAt: Date.now() } : f
        )
      );
      showToast(t.toastFolderUpdated);
    },
    [showToast, t.toastFolderUpdated]
  );

  const handleDeleteFolder = useCallback(
    (folderId: string) => {
      const folder = folders.find((f) => f.id === folderId);
      setNotes((prev) =>
        prev.map((n) =>
          n.folderId === folderId
            ? { ...n, folderId: null, updatedAt: Date.now() }
            : n
        )
      );
      setFolders((prev) => prev.filter((f) => f.id !== folderId));
      if (view.type === "folder" && view.folderId === folderId) {
        setView({ type: "root" });
      }
      showToast(t.toastFolderDeleted(folder?.name ?? ""));
    },
    [folders, view, showToast, t]
  );

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchInputRef.current?.focus();
      } else if (
        (e.ctrlKey || e.metaKey) &&
        e.shiftKey &&
        e.key.toLowerCase() === "n"
      ) {
        e.preventDefault();
        setCreatingFolder(true);
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "n") {
        e.preventDefault();
        handleCreateNote(view.type === "folder" ? view.folderId : null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleCreateNote, view]);

  const dragTargetLabel = useMemo(() => {
    if (!dragState?.target) return null;
    if (dragState.target === "root") return t.noFolder;
    return folders.find((f) => f.id === dragState.target)?.name ?? null;
  }, [dragState, folders, t.noFolder]);

  return (
    <div className="app-shell">
      <TitleBar
        theme={theme}
        language={language}
        t={t}
        onToggleTheme={() =>
          setTheme((prev) => (prev === "dark" ? "light" : "dark"))
        }
        onToggleLanguage={() =>
          setLanguage((prev) => (prev === "es" ? "en" : "es"))
        }
        totalNotes={notes.length}
        totalFolders={folders.length}
      />

      <div className="workspace-grid">
        <Sidebar
          folders={folders}
          notes={notes}
          view={view}
          t={t}
          activeDropTarget={dragState?.target ?? null}
          creatingFolder={creatingFolder}
          onSetCreatingFolder={setCreatingFolder}
          onSelectView={setView}
          onCreateNote={handleCreateNote}
          onCreateFolder={handleCreateFolder}
          onUpdateFolder={handleUpdateFolder}
          onDeleteFolder={handleDeleteFolder}
        />

        <NoteList
          notes={visibleNotes}
          folders={folders}
          view={view}
          t={t}
          selectedNoteId={selectedNoteId}
          searchQuery={searchQuery}
          draggingNoteId={dragState?.noteId ?? null}
          searchInputRef={searchInputRef}
          onSearchChange={setSearchQuery}
          onSelectNote={setSelectedNoteId}
          onCreateNote={handleCreateNote}
          onTogglePin={handleTogglePin}
          onDeleteNote={handleDeleteNote}
          onMoveNoteToFolder={handleMoveNoteToFolder}
          onPointerDownNote={handlePointerDownNote}
        />

        <NoteEditor
          note={selectedNote}
          folders={folders}
          t={t}
          isSaving={isSaving}
          onUpdateNote={handleUpdateNote}
          onMoveNoteToFolder={handleMoveNoteToFolder}
          onTogglePin={handleTogglePin}
          onDeleteNote={handleDeleteNote}
          onCreateNote={handleCreateNote}
          onOpenNewFolder={() => setCreatingFolder(true)}
        />
      </div>

      {dragState &&
        createPortal(
          <div
            className="drag-ghost"
            style={{
              transform: `translate3d(${dragState.x + 14}px, ${
                dragState.y + 14
              }px, 0)`,
            }}
          >
            <FileText size={14} />
            <span className="drag-ghost-title">{dragState.noteTitle}</span>
            {dragTargetLabel && (
              <span className="drag-ghost-target">→ {dragTargetLabel}</span>
            )}
          </div>,
          document.body
        )}

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          <span className="pin-dot" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}

export default App;
