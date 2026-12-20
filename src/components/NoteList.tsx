import {
  useState,
  useRef,
  useEffect,
  type RefObject,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { createPortal } from "react-dom";
import {
  FilePlus2,
  FolderInput,
  FolderOutput,
  MoreHorizontal,
  Pin,
  Search,
  Trash2,
  X,
} from "lucide-react";
import type { Folder, Note, ViewFilter } from "../types";

interface NoteListProps {
  notes: Note[];
  folders: Folder[];
  view: ViewFilter;
  selectedNoteId: string | null;
  searchQuery: string;
  draggingNoteId: string | null;
  searchInputRef: RefObject<HTMLInputElement | null>;
  onSearchChange: (q: string) => void;
  onSelectNote: (noteId: string) => void;
  onCreateNote: (folderId: string | null) => void;
  onTogglePin: (noteId: string) => void;
  onDeleteNote: (noteId: string) => void;
  onMoveNoteToFolder: (noteId: string, folderId: string | null) => void;
  onPointerDownNote: (note: Note, clientX: number, clientY: number) => void;
}

interface MenuPosition {
  noteId: string;
  top: number;
  left: number;
}

function formatRelativeTime(timestamp: number): string {
  const diff = Date.now() - timestamp;
  const mins = Math.floor(diff / 60_000);
  if (mins < 1) return "Ahora";
  if (mins < 60) return `Hace ${mins}m`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `Hace ${hours}h`;
  return new Intl.DateTimeFormat("es-ES", {
    day: "2-digit",
    month: "short",
  }).format(new Date(timestamp));
}

export function NoteList({
  notes,
  folders,
  view,
  selectedNoteId,
  searchQuery,
  draggingNoteId,
  searchInputRef,
  onSearchChange,
  onSelectNote,
  onCreateNote,
  onTogglePin,
  onDeleteNote,
  onMoveNoteToFolder,
  onPointerDownNote,
}: NoteListProps) {
  const [openMenu, setOpenMenu] = useState<MenuPosition | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!openMenu) return;
    const handleOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (menuRef.current && menuRef.current.contains(target)) return;
      if (target?.closest("[data-note-menu-trigger]")) return;
      setOpenMenu(null);
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenMenu(null);
    };
    const handleClose = () => setOpenMenu(null);

    window.addEventListener("mousedown", handleOutside);
    window.addEventListener("keydown", handleKey);
    window.addEventListener("resize", handleClose);
    return () => {
      window.removeEventListener("mousedown", handleOutside);
      window.removeEventListener("keydown", handleKey);
      window.removeEventListener("resize", handleClose);
    };
  }, [openMenu]);

  const handleToggleMenu = (
    e: ReactMouseEvent<HTMLButtonElement>,
    noteId: string
  ) => {
    e.stopPropagation();
    if (openMenu?.noteId === noteId) {
      setOpenMenu(null);
      return;
    }

    const rect = e.currentTarget.getBoundingClientRect();
    const menuWidth = 232;
    const estimatedHeight = Math.min(320, 170 + folders.length * 36);
    const padding = 12;

    let left = rect.right - menuWidth;
    if (left < padding) left = padding;
    if (left + menuWidth > window.innerWidth - padding) {
      left = window.innerWidth - menuWidth - padding;
    }

    let top = rect.bottom + 6;
    if (top + estimatedHeight > window.innerHeight - padding) {
      top = Math.max(padding, rect.top - estimatedHeight - 6);
    }

    setOpenMenu({ noteId, top, left });
  };

  const handleCardPointerDown = (
    e: ReactPointerEvent<HTMLElement>,
    note: Note
  ) => {
    if (e.button !== 0) return;
    const target = e.target as HTMLElement | null;
    if (target?.closest("button")) return;
    onPointerDownNote(note, e.clientX, e.clientY);
  };

  const activeFolder =
    view.type === "folder"
      ? folders.find((f) => f.id === view.folderId) ?? null
      : null;

  const heading =
    view.type === "all"
      ? "Todas las notas"
      : view.type === "root"
      ? "Sin carpeta"
      : activeFolder?.name ?? "Carpeta";

  const createTargetFolderId = view.type === "folder" ? view.folderId : null;

  const getFolderById = (folderId: string | null) =>
    folderId ? folders.find((f) => f.id === folderId) ?? null : null;

  const menuNote = openMenu
    ? notes.find((n) => n.id === openMenu.noteId) ?? null
    : null;

  return (
    <section className="glass-panel note-list-panel">
      <div className="note-list-header">
        <div className="note-list-title-wrap">
          <h2 className="note-list-title">{heading}</h2>
          <div className="note-list-subtitle">
            {notes.length} {notes.length === 1 ? "NOTA" : "NOTAS"}
            {view.type === "folder" ? " · EN CARPETA" : ""}
            {view.type === "root" ? " · FUERA DE CARPETAS" : ""}
          </div>
        </div>

        <button
          type="button"
          className="btn-glass-circle"
          onClick={() => onCreateNote(createTargetFolderId)}
          title={
            createTargetFolderId
              ? `Crear nota dentro de "${heading}"`
              : "Crear nota fuera de carpetas"
          }
          aria-label="Nueva nota en esta vista"
        >
          <FilePlus2 size={16} />
        </button>
      </div>

      <div className="search-box">
        <Search size={14} />
        <input
          ref={searchInputRef}
          type="text"
          className="search-input"
          placeholder="Buscar notas... (Ctrl+K)"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        {searchQuery && (
          <button
            type="button"
            className="search-clear"
            onClick={() => onSearchChange("")}
            aria-label="Limpiar búsqueda"
          >
            <X size={13} />
          </button>
        )}
      </div>

      <div
        className="notes-scroll"
        onScroll={() => {
          if (openMenu) setOpenMenu(null);
        }}
      >
        {notes.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon-ring">
              <FilePlus2 size={22} />
            </div>
            <h3>Sin notas aquí</h3>
            <p>
              {searchQuery
                ? "No se encontraron notas que coincidan con tu búsqueda."
                : view.type === "folder"
                ? "Crea una nota nueva dentro de esta carpeta o arrastra una existente aquí."
                : "Crea una nota rápida fuera de carpetas o agrúpalas en carpetas cuando quieras."}
            </p>
            {!searchQuery && (
              <button
                type="button"
                className="btn-tiny primary"
                onClick={() => onCreateNote(createTargetFolderId)}
              >
                Crear nota
              </button>
            )}
          </div>
        ) : (
          notes.map((note) => {
            const folder = getFolderById(note.folderId);
            const isSelected = note.id === selectedNoteId;

            return (
              <article
                key={note.id}
                onPointerDown={(e) => handleCardPointerDown(e, note)}
                className={`note-card ${isSelected ? "active" : ""} ${
                  draggingNoteId === note.id ? "dragging" : ""
                }`}
                onClick={() => onSelectNote(note.id)}
              >
                <div className="note-card-top">
                  <div className="note-card-title-row">
                    {note.pinned && (
                      <span className="pin-dot" title="Nota fijada" />
                    )}
                    <span className="note-card-title">
                      {note.title.trim() || "Nota sin título"}
                    </span>
                  </div>

                  <button
                    type="button"
                    data-note-menu-trigger="true"
                    className="mini-action-btn"
                    onClick={(e) => handleToggleMenu(e, note.id)}
                    title="Opciones de nota"
                    aria-label="Opciones de nota"
                  >
                    <MoreHorizontal size={15} />
                  </button>
                </div>

                <div className="note-card-preview">
                  {note.content.trim() || "Sin contenido aún..."}
                </div>

                <div className="note-card-footer">
                  <span className="note-folder-chip">
                    {folder ? (
                      <>
                        <span
                          className="folder-dot"
                          style={{
                            width: 6,
                            height: 6,
                            backgroundColor: folder.color || "#A1A6B0",
                          }}
                        />
                        <span>{folder.name}</span>
                      </>
                    ) : (
                      <span>Sin carpeta</span>
                    )}
                  </span>
                  <span className="note-time">
                    {formatRelativeTime(note.updatedAt)}
                  </span>
                </div>
              </article>
            );
          })
        )}
      </div>

      {openMenu &&
        menuNote &&
        createPortal(
          <div
            ref={menuRef}
            className="popover-menu"
            style={{ top: openMenu.top, left: openMenu.left, width: 232 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="popover-item"
              onClick={() => {
                onTogglePin(menuNote.id);
                setOpenMenu(null);
              }}
            >
              <Pin size={14} />
              <span>{menuNote.pinned ? "Desfijar nota" : "Fijar nota"}</span>
            </button>

            <div className="popover-divider" />
            <div className="popover-heading">Mover nota</div>

            {menuNote.folderId !== null && (
              <button
                type="button"
                className="popover-item"
                onClick={() => {
                  onMoveNoteToFolder(menuNote.id, null);
                  setOpenMenu(null);
                }}
              >
                <FolderOutput size={14} />
                <span>Sacar de carpeta</span>
              </button>
            )}

            {folders.map((f) => (
              <button
                key={f.id}
                type="button"
                className={`popover-item ${
                  menuNote.folderId === f.id ? "selected" : ""
                }`}
                onClick={() => {
                  onMoveNoteToFolder(menuNote.id, f.id);
                  setOpenMenu(null);
                }}
              >
                <FolderInput size={14} />
                <span
                  className="folder-dot"
                  style={{ backgroundColor: f.color || "#A1A6B0" }}
                />
                <span className="nav-item-label">{f.name}</span>
              </button>
            ))}

            {folders.length === 0 && menuNote.folderId === null && (
              <div
                className="popover-heading"
                style={{ textTransform: "none", letterSpacing: 0 }}
              >
                Crea una carpeta para mover notas
              </div>
            )}

            <div className="popover-divider" />
            <button
              type="button"
              className="popover-item"
              style={{ color: "var(--accent)" }}
              onClick={() => {
                onDeleteNote(menuNote.id);
                setOpenMenu(null);
              }}
            >
              <Trash2 size={14} />
              <span>Eliminar nota</span>
            </button>
          </div>,
          document.body
        )}
    </section>
  );
}
