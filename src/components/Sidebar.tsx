import { useState, type FormEvent } from "react";
import {
  FileText,
  FolderPlus,
  Layers,
  Pencil,
  Plus,
  Trash2,
} from "lucide-react";
import { FOLDER_COLORS, type Folder, type Note, type ViewFilter } from "../types";

interface SidebarProps {
  folders: Folder[];
  notes: Note[];
  view: ViewFilter;
  activeDropTarget: string | "root" | null;
  creatingFolder: boolean;
  onSetCreatingFolder: (open: boolean) => void;
  onSelectView: (view: ViewFilter) => void;
  onCreateNote: (folderId: string | null) => void;
  onCreateFolder: (name: string, color: string) => void;
  onUpdateFolder: (folderId: string, name: string, color: string) => void;
  onDeleteFolder: (folderId: string) => void;
}

export function Sidebar({
  folders,
  notes,
  view,
  activeDropTarget,
  creatingFolder,
  onSetCreatingFolder,
  onSelectView,
  onCreateNote,
  onCreateFolder,
  onUpdateFolder,
  onDeleteFolder,
}: SidebarProps) {
  const [newFolderName, setNewFolderName] = useState("");
  const [newFolderColor, setNewFolderColor] = useState<string>(
    FOLDER_COLORS[0].value
  );
  const [editingFolderId, setEditingFolderId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState("");
  const [editingColor, setEditingColor] = useState<string>(
    FOLDER_COLORS[0].value
  );

  const rootCount = notes.filter((n) => n.folderId === null).length;

  const getFolderCount = (folderId: string) =>
    notes.filter((n) => n.folderId === folderId).length;

  const handleSubmitNewFolder = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = newFolderName.trim();
    if (!trimmed) return;
    onCreateFolder(trimmed, newFolderColor);
    setNewFolderName("");
    setNewFolderColor(FOLDER_COLORS[0].value);
    onSetCreatingFolder(false);
  };

  const handleStartRename = (folder: Folder) => {
    setEditingFolderId(folder.id);
    setEditingName(folder.name);
    setEditingColor(folder.color || FOLDER_COLORS[0].value);
  };

  const handleConfirmRename = (folderId: string) => {
    const trimmed = editingName.trim();
    if (trimmed) {
      onUpdateFolder(folderId, trimmed, editingColor);
    }
    setEditingFolderId(null);
    setEditingName("");
  };

  const currentCreateFolderId =
    view.type === "folder" ? view.folderId : null;

  return (
    <aside className="glass-panel sidebar">
      <div className="sidebar-primary-actions">
        <button
          type="button"
          className="btn-primary-pill"
          onClick={() => onCreateNote(currentCreateFolderId)}
          title={
            currentCreateFolderId
              ? "Crear nota dentro de la carpeta actual (Ctrl+N)"
              : "Crear nota fuera de carpetas (Ctrl+N)"
          }
        >
          <Plus size={16} />
          <span>Nueva nota</span>
        </button>
        <button
          type="button"
          className="btn-glass-circle"
          onClick={() => onSetCreatingFolder(!creatingFolder)}
          title="Crear nueva carpeta (Ctrl+Shift+N)"
          aria-label="Nueva carpeta"
        >
          <FolderPlus size={16} />
        </button>
      </div>

      <div className="sidebar-section">
        <div className="section-header">
          <span className="section-label">Espacio</span>
        </div>

        <button
          type="button"
          className={`nav-item ${view.type === "all" ? "active" : ""}`}
          onClick={() => onSelectView({ type: "all" })}
        >
          <Layers size={16} />
          <span className="nav-item-label">Todas las notas</span>
          <span className="count-pill">{notes.length}</span>
        </button>

        <button
          type="button"
          data-drop-target="root"
          className={`nav-item ${view.type === "root" ? "active" : ""} ${
            activeDropTarget === "root" ? "drop-target" : ""
          }`}
          onClick={() => onSelectView({ type: "root" })}
          title="Notas fuera de carpetas. Arrastra aquí una nota para sacarla de su carpeta."
        >
          <FileText size={16} />
          <span className="nav-item-label">Sin carpeta</span>
          <span className="count-pill">{rootCount}</span>
        </button>
      </div>

      <div className="sidebar-section-grow">
        <div className="section-header">
          <span className="section-label">Carpetas</span>
          <button
            type="button"
            className="mini-action-btn"
            onClick={() => onSetCreatingFolder(true)}
            title="Añadir carpeta"
            aria-label="Añadir carpeta"
          >
            <Plus size={14} />
          </button>
        </div>

        {creatingFolder && (
          <form className="inline-folder-form" onSubmit={handleSubmitNewFolder}>
            <input
              type="text"
              className="inline-input"
              placeholder="Nombre de la carpeta..."
              value={newFolderName}
              onChange={(e) => setNewFolderName(e.target.value)}
              autoFocus
              maxLength={40}
              onKeyDown={(e) => {
                if (e.key === "Escape") {
                  onSetCreatingFolder(false);
                }
              }}
            />
            <div className="swatch-row">
              {FOLDER_COLORS.map((c) => (
                <button
                  key={c.value}
                  type="button"
                  className={`color-swatch ${
                    newFolderColor === c.value ? "selected" : ""
                  }`}
                  style={{ backgroundColor: c.value }}
                  onClick={() => setNewFolderColor(c.value)}
                  aria-label={c.label}
                />
              ))}
            </div>
            <div className="inline-form-btns">
              <button
                type="button"
                className="btn-tiny"
                onClick={() => onSetCreatingFolder(false)}
              >
                Cancelar
              </button>
              <button type="submit" className="btn-tiny primary">
                Crear
              </button>
            </div>
          </form>
        )}

        <div className="nav-list">
          {folders.length === 0 ? (
            <div className="sidebar-hint" style={{ marginTop: 4 }}>
              Aún no hay carpetas. Crea una con el botón + para agrupar tus notas.
            </div>
          ) : (
            folders.map((folder) => {
              const isActive =
                view.type === "folder" && view.folderId === folder.id;
              const isEditing = editingFolderId === folder.id;

              if (isEditing) {
                return (
                  <div key={folder.id} className="inline-folder-form">
                    <input
                      type="text"
                      className="inline-input"
                      value={editingName}
                      onChange={(e) => setEditingName(e.target.value)}
                      autoFocus
                      maxLength={40}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          handleConfirmRename(folder.id);
                        } else if (e.key === "Escape") {
                          setEditingFolderId(null);
                        }
                      }}
                    />
                    <div className="swatch-row">
                      {FOLDER_COLORS.map((c) => (
                        <button
                          key={c.value}
                          type="button"
                          className={`color-swatch ${
                            editingColor === c.value ? "selected" : ""
                          }`}
                          style={{ backgroundColor: c.value }}
                          onClick={() => setEditingColor(c.value)}
                          aria-label={c.label}
                        />
                      ))}
                    </div>
                    <div className="inline-form-btns">
                      <button
                        type="button"
                        className="btn-tiny"
                        onClick={() => setEditingFolderId(null)}
                      >
                        Cancelar
                      </button>
                      <button
                        type="button"
                        className="btn-tiny primary"
                        onClick={() => handleConfirmRename(folder.id)}
                      >
                        Guardar
                      </button>
                    </div>
                  </div>
                );
              }

              return (
                <div
                  key={folder.id}
                  role="button"
                  tabIndex={0}
                  data-drop-target={folder.id}
                  className={`nav-item ${isActive ? "active" : ""} ${
                    activeDropTarget === folder.id ? "drop-target" : ""
                  }`}
                  onClick={() =>
                    onSelectView({ type: "folder", folderId: folder.id })
                  }
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onSelectView({ type: "folder", folderId: folder.id });
                    }
                  }}
                >
                  <span
                    className="folder-dot"
                    style={{ backgroundColor: folder.color || "#A1A6B0" }}
                  />
                  <span className="nav-item-label">{folder.name}</span>
                  <span className="count-pill folder-count-hide">
                    {getFolderCount(folder.id)}
                  </span>

                  <div
                    className="folder-hover-actions"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      type="button"
                      className="mini-action-btn"
                      onClick={() => onCreateNote(folder.id)}
                      title={`Nueva nota dentro de "${folder.name}"`}
                      aria-label={`Nueva nota en ${folder.name}`}
                    >
                      <Plus size={13} />
                    </button>
                    <button
                      type="button"
                      className="mini-action-btn"
                      onClick={() => handleStartRename(folder)}
                      title="Renombrar carpeta"
                      aria-label={`Renombrar ${folder.name}`}
                    >
                      <Pencil size={12} />
                    </button>
                    <button
                      type="button"
                      className="mini-action-btn danger"
                      onClick={() => onDeleteFolder(folder.id)}
                      title="Eliminar carpeta (las notas pasan a Sin carpeta)"
                      aria-label={`Eliminar ${folder.name}`}
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      <div className="sidebar-hint">
        Arrastra una nota a una carpeta para moverla, o a «Sin carpeta» para
        sacarla.
      </div>
    </aside>
  );
}
