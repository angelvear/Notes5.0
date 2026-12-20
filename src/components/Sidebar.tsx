import { useState, type FormEvent } from "react";
import {
  FileText,
  FolderPlus,
  Layers,
  Pencil,
  Plus,
  Trash2,
} from "lucide-react";
import type { Translations } from "../i18n";
import { FOLDER_COLORS, type Folder, type Note, type ViewFilter } from "../types";

interface SidebarProps {
  folders: Folder[];
  notes: Note[];
  view: ViewFilter;
  t: Translations;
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
  t,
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
          aria-label={t.newNote}
        >
          <Plus size={16} />
          <span>{t.newNote}</span>
        </button>
        <button
          type="button"
          className="btn-glass-circle"
          onClick={() => onSetCreatingFolder(!creatingFolder)}
          aria-label={t.newFolder}
        >
          <FolderPlus size={16} />
        </button>
      </div>

      <div className="sidebar-section">
        <div className="section-header">
          <span className="section-label">{t.space}</span>
        </div>

        <button
          type="button"
          className={`nav-item ${view.type === "all" ? "active" : ""}`}
          onClick={() => onSelectView({ type: "all" })}
        >
          <Layers size={16} />
          <span className="nav-item-label">{t.allNotes}</span>
          <span className="count-pill">{notes.length}</span>
        </button>

        <button
          type="button"
          data-drop-target="root"
          className={`nav-item ${view.type === "root" ? "active" : ""} ${
            activeDropTarget === "root" ? "drop-target" : ""
          }`}
          onClick={() => onSelectView({ type: "root" })}
        >
          <FileText size={16} />
          <span className="nav-item-label">{t.noFolder}</span>
          <span className="count-pill">{rootCount}</span>
        </button>
      </div>

      <div className="sidebar-section-grow">
        <div className="section-header">
          <span className="section-label">{t.folders}</span>
          <button
            type="button"
            className="mini-action-btn"
            onClick={() => onSetCreatingFolder(true)}
            aria-label={t.addFolder}
          >
            <Plus size={14} />
          </button>
        </div>

        {creatingFolder && (
          <form className="inline-folder-form" onSubmit={handleSubmitNewFolder}>
            <input
              type="text"
              className="inline-input"
              placeholder={t.folderNamePlaceholder}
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
                {t.cancel}
              </button>
              <button type="submit" className="btn-tiny primary">
                {t.create}
              </button>
            </div>
          </form>
        )}

        <div className="nav-list">
          {folders.length === 0 ? (
            <div className="sidebar-hint" style={{ marginTop: 4 }}>
              {t.noFoldersHint}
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
                        {t.cancel}
                      </button>
                      <button
                        type="button"
                        className="btn-tiny primary"
                        onClick={() => handleConfirmRename(folder.id)}
                      >
                        {t.save}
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
                      aria-label={t.newNoteInFolder(folder.name)}
                    >
                      <Plus size={13} />
                    </button>
                    <button
                      type="button"
                      className="mini-action-btn"
                      onClick={() => handleStartRename(folder)}
                      aria-label={t.renameFolder}
                    >
                      <Pencil size={12} />
                    </button>
                    <button
                      type="button"
                      className="mini-action-btn danger"
                      onClick={() => onDeleteFolder(folder.id)}
                      aria-label={t.deleteFolder}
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

      <div className="sidebar-hint">{t.dragHint}</div>
    </aside>
  );
}
