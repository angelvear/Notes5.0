import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  ChevronDown,
  FileText,
  Folder as FolderIcon,
  FolderOutput,
  FolderPlus,
  Pin,
  Trash2,
} from "lucide-react";
import type { Translations } from "../i18n";
import type { Folder, Note } from "../types";

interface NoteEditorProps {
  note: Note | null;
  folders: Folder[];
  t: Translations;
  isSaving: boolean;
  onUpdateNote: (
    noteId: string,
    patch: Partial<Pick<Note, "title" | "content">>
  ) => void;
  onMoveNoteToFolder: (noteId: string, folderId: string | null) => void;
  onTogglePin: (noteId: string) => void;
  onDeleteNote: (noteId: string) => void;
  onCreateNote: (folderId: string | null) => void;
  onOpenNewFolder: () => void;
}

function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

export function NoteEditor({
  note,
  folders,
  t,
  isSaving,
  onUpdateNote,
  onMoveNoteToFolder,
  onTogglePin,
  onDeleteNote,
  onCreateNote,
  onOpenNewFolder,
}: NoteEditorProps) {
  const [menuPos, setMenuPos] = useState<{ top: number; left: number } | null>(
    null
  );
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setMenuPos(null);
  }, [note?.id]);

  useEffect(() => {
    if (!menuPos) return;
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (menuRef.current?.contains(target)) return;
      if (triggerRef.current?.contains(target)) return;
      setMenuPos(null);
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuPos(null);
    };
    const handleClose = () => setMenuPos(null);

    window.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKey);
    window.addEventListener("resize", handleClose);
    return () => {
      window.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKey);
      window.removeEventListener("resize", handleClose);
    };
  }, [menuPos]);

  const handleToggleFolderMenu = () => {
    if (menuPos) {
      setMenuPos(null);
      return;
    }
    const rect = triggerRef.current?.getBoundingClientRect();
    if (!rect) return;
    setMenuPos({
      top: rect.bottom + 8,
      left: Math.min(rect.left, window.innerWidth - 248),
    });
  };

  if (!note) {
    return (
      <main className="glass-panel editor-panel">
        <div className="empty-state">
          <div className="empty-icon-ring">
            <FileText size={24} />
          </div>
          <h3>{t.selectOrCreateTitle}</h3>
          <p>{t.selectOrCreateDesc}</p>
          <button
            type="button"
            className="btn-primary-pill"
            style={{ flex: "none", padding: "0 20px" }}
            onClick={() => onCreateNote(null)}
          >
            {t.newNote}
          </button>
        </div>
      </main>
    );
  }

  const currentFolder = note.folderId
    ? folders.find((f) => f.id === note.folderId) ?? null
    : null;

  const words = countWords(note.content);
  const chars = note.content.length;
  const formattedUpdated = new Intl.DateTimeFormat(t.locale, {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(note.updatedAt));

  return (
    <main className="glass-panel editor-panel">
      <div className="editor-toolbar">
        <div className="editor-toolbar-left">
          <button
            ref={triggerRef}
            type="button"
            className="folder-pill-trigger"
            onClick={handleToggleFolderMenu}
          >
            {currentFolder ? (
              <>
                <span
                  className="folder-dot"
                  style={{
                    backgroundColor: currentFolder.color || "#A1A6B0",
                  }}
                />
                <span>{currentFolder.name}</span>
              </>
            ) : (
              <>
                <FileText size={14} />
                <span>{t.noFolder}</span>
              </>
            )}
            <ChevronDown size={14} style={{ opacity: 0.65 }} />
          </button>

          {menuPos &&
            createPortal(
              <div
                ref={menuRef}
                className="popover-menu"
                style={{ top: menuPos.top, left: menuPos.left, width: 236 }}
              >
                <div className="popover-heading">{t.noteLocationHeading}</div>

                <button
                  type="button"
                  className={`popover-item ${
                    note.folderId === null ? "selected" : ""
                  }`}
                  onClick={() => {
                    onMoveNoteToFolder(note.id, null);
                    setMenuPos(null);
                  }}
                >
                  <FolderOutput size={14} />
                  <span>
                    {note.folderId === null
                      ? t.noFolderCurrent
                      : t.removeFromCurrentFolder}
                  </span>
                </button>

                {folders.length > 0 && <div className="popover-divider" />}

                {folders.map((folder) => (
                  <button
                    key={folder.id}
                    type="button"
                    className={`popover-item ${
                      note.folderId === folder.id ? "selected" : ""
                    }`}
                    onClick={() => {
                      onMoveNoteToFolder(note.id, folder.id);
                      setMenuPos(null);
                    }}
                  >
                    <FolderIcon size={14} />
                    <span
                      className="folder-dot"
                      style={{ backgroundColor: folder.color || "#A1A6B0" }}
                    />
                    <span className="nav-item-label">{folder.name}</span>
                  </button>
                ))}

                <div className="popover-divider" />
                <button
                  type="button"
                  className="popover-item"
                  onClick={() => {
                    setMenuPos(null);
                    onOpenNewFolder();
                  }}
                >
                  <FolderPlus size={14} />
                  <span>{t.createNewFolderOption}</span>
                </button>
              </div>,
              document.body
            )}
        </div>

        <div className="editor-toolbar-right">
          <div className="save-status">
            <span className={`status-dot ${isSaving ? "saving" : ""}`} />
            <span>{isSaving ? t.saving : t.saved}</span>
          </div>

          <button
            type="button"
            className={`toolbar-btn ${note.pinned ? "active" : ""}`}
            onClick={() => onTogglePin(note.id)}
          >
            <Pin size={14} />
            <span>{note.pinned ? t.pinned : t.pin}</span>
          </button>

          <button
            type="button"
            className="toolbar-btn danger"
            onClick={() => onDeleteNote(note.id)}
            aria-label={t.deleteNote}
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      <div className="editor-body-wrap">
        <input
          type="text"
          className="editor-title-input"
          placeholder={t.titlePlaceholder}
          value={note.title}
          onChange={(e) => onUpdateNote(note.id, { title: e.target.value })}
        />
        <textarea
          className="editor-textarea"
          placeholder={t.contentPlaceholder}
          value={note.content}
          onChange={(e) => onUpdateNote(note.id, { content: e.target.value })}
        />
      </div>

      <footer className="editor-footer">
        <div className="editor-metrics">
          <span>
            {words} {t.wordsLabel}
          </span>
          <span>
            {chars} {t.charsLabel}
          </span>
        </div>
        <div>
          {t.updatedPrefix} {formattedUpdated.toUpperCase()}
        </div>
      </footer>
    </main>
  );
}
