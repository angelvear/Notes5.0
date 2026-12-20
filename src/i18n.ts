import type { Language } from "./types";

export interface Translations {
  locale: string;
  badgeCount: (notes: number, folders: number) => string;
  switchToLight: string;
  switchToDark: string;
  switchLanguage: string;
  minimize: string;
  maximizeOrRestore: string;
  close: string;

  // Sidebar
  newNote: string;
  newFolder: string;
  space: string;
  allNotes: string;
  noFolder: string;
  folders: string;
  addFolder: string;
  folderNamePlaceholder: string;
  cancel: string;
  create: string;
  save: string;
  noFoldersHint: string;
  dragHint: string;
  newNoteInFolder: (name: string) => string;
  renameFolder: string;
  deleteFolder: string;

  // NoteList
  folderFallback: string;
  noteSingular: string;
  notePlural: string;
  inFolderBadge: string;
  outsideFoldersBadge: string;
  searchPlaceholder: string;
  clearSearch: string;
  emptyNotesTitle: string;
  emptySearchDesc: string;
  emptyFolderDesc: string;
  emptyRootDesc: string;
  createNoteBtn: string;
  untitledNote: string;
  noContentYet: string;
  noteOptions: string;
  pinNote: string;
  unpinNote: string;
  moveNoteHeading: string;
  removeFromFolder: string;
  createFolderToMove: string;
  deleteNote: string;
  timeNow: string;
  timeMinutesAgo: (m: number) => string;
  timeHoursAgo: (h: number) => string;

  // NoteEditor
  selectOrCreateTitle: string;
  selectOrCreateDesc: string;
  noteLocationHeading: string;
  noFolderCurrent: string;
  removeFromCurrentFolder: string;
  createNewFolderOption: string;
  saving: string;
  saved: string;
  pinned: string;
  pin: string;
  titlePlaceholder: string;
  contentPlaceholder: string;
  wordsLabel: string;
  charsLabel: string;
  updatedPrefix: string;

  // Toasts
  toastNoteDeleted: string;
  toastMovedToRoot: string;
  toastMovedToFolder: (name: string) => string;
  toastFolderCreated: (name: string) => string;
  toastFolderUpdated: string;
  toastFolderDeleted: (name: string) => string;
}

export const translations: Record<Language, Translations> = {
  es: {
    locale: "es-ES",
    badgeCount: (n, f) => `OS 5.0 · ${n}N / ${f}C`,
    switchToLight: "Cambiar a cristal claro",
    switchToDark: "Cambiar a cristal oscuro",
    switchLanguage: "Cambiar idioma a inglés",
    minimize: "Minimizar ventana",
    maximizeOrRestore: "Maximizar o restaurar ventana",
    close: "Cerrar ventana",

    newNote: "Nueva nota",
    newFolder: "Nueva carpeta",
    space: "Espacio",
    allNotes: "Todas las notas",
    noFolder: "Sin carpeta",
    folders: "Carpetas",
    addFolder: "Añadir carpeta",
    folderNamePlaceholder: "Nombre de la carpeta...",
    cancel: "Cancelar",
    create: "Crear",
    save: "Guardar",
    noFoldersHint:
      "Aún no hay carpetas. Crea una con el botón + para agrupar tus notas.",
    dragHint:
      "Arrastra una nota a una carpeta para moverla, o a «Sin carpeta» para sacarla.",
    newNoteInFolder: (name) => `Nueva nota en ${name}`,
    renameFolder: "Editar carpeta",
    deleteFolder: "Eliminar carpeta",

    folderFallback: "Carpeta",
    noteSingular: "NOTA",
    notePlural: "NOTAS",
    inFolderBadge: " · EN CARPETA",
    outsideFoldersBadge: " · FUERA DE CARPETAS",
    searchPlaceholder: "Buscar notas... (Ctrl+K)",
    clearSearch: "Limpiar búsqueda",
    emptyNotesTitle: "Sin notas aquí",
    emptySearchDesc:
      "No se encontraron notas que coincidan con tu búsqueda.",
    emptyFolderDesc:
      "Crea una nota nueva dentro de esta carpeta o arrastra una existente aquí.",
    emptyRootDesc:
      "Crea una nota rápida fuera de carpetas o agrúpalas en carpetas cuando quieras.",
    createNoteBtn: "Crear nota",
    untitledNote: "Nota sin título",
    noContentYet: "Sin contenido aún...",
    noteOptions: "Opciones de nota",
    pinNote: "Fijar nota",
    unpinNote: "Desfijar nota",
    moveNoteHeading: "Mover nota",
    removeFromFolder: "Sacar de carpeta",
    createFolderToMove: "Crea una carpeta para mover notas",
    deleteNote: "Eliminar nota",
    timeNow: "Ahora",
    timeMinutesAgo: (m) => `Hace ${m}m`,
    timeHoursAgo: (h) => `Hace ${h}h`,

    selectOrCreateTitle: "Selecciona o crea una nota",
    selectOrCreateDesc:
      "Tus notas se guardan automáticamente en disco. Organízalas en carpetas o mantenlas sueltas en «Sin carpeta».",
    noteLocationHeading: "Ubicación de la nota",
    noFolderCurrent: "Sin carpeta (actual)",
    removeFromCurrentFolder: "Sacar de la carpeta",
    createNewFolderOption: "Crear nueva carpeta...",
    saving: "Guardando",
    saved: "Guardado",
    pinned: "Fijada",
    pin: "Fijar",
    titlePlaceholder: "Título de la nota...",
    contentPlaceholder: "Empieza a escribir aquí...",
    wordsLabel: "PALABRAS",
    charsLabel: "CARACTERES",
    updatedPrefix: "ACT.",

    toastNoteDeleted: "Nota eliminada",
    toastMovedToRoot: "Nota sacada a «Sin carpeta»",
    toastMovedToFolder: (name) => `Nota movida a «${name}»`,
    toastFolderCreated: (name) => `Carpeta «${name}» creada`,
    toastFolderUpdated: "Carpeta actualizada",
    toastFolderDeleted: (name) =>
      `Carpeta «${name}» eliminada · notas movidas a Sin carpeta`,
  },

  en: {
    locale: "en-US",
    badgeCount: (n, f) => `OS 5.0 · ${n}N / ${f}F`,
    switchToLight: "Switch to light glass",
    switchToDark: "Switch to dark glass",
    switchLanguage: "Switch language to Spanish",
    minimize: "Minimize window",
    maximizeOrRestore: "Maximize or restore window",
    close: "Close window",

    newNote: "New note",
    newFolder: "New folder",
    space: "Space",
    allNotes: "All notes",
    noFolder: "No folder",
    folders: "Folders",
    addFolder: "Add folder",
    folderNamePlaceholder: "Folder name...",
    cancel: "Cancel",
    create: "Create",
    save: "Save",
    noFoldersHint:
      "No folders yet. Create one with the + button to group your notes.",
    dragHint:
      "Drag a note onto a folder to move it, or onto “No folder” to remove it.",
    newNoteInFolder: (name) => `New note in ${name}`,
    renameFolder: "Edit folder",
    deleteFolder: "Delete folder",

    folderFallback: "Folder",
    noteSingular: "NOTE",
    notePlural: "NOTES",
    inFolderBadge: " · IN FOLDER",
    outsideFoldersBadge: " · OUTSIDE FOLDERS",
    searchPlaceholder: "Search notes... (Ctrl+K)",
    clearSearch: "Clear search",
    emptyNotesTitle: "No notes here",
    emptySearchDesc: "No notes matched your search.",
    emptyFolderDesc:
      "Create a new note inside this folder or drag an existing one here.",
    emptyRootDesc:
      "Create a quick loose note outside folders, or organize into folders anytime.",
    createNoteBtn: "Create note",
    untitledNote: "Untitled note",
    noContentYet: "No content yet...",
    noteOptions: "Note options",
    pinNote: "Pin note",
    unpinNote: "Unpin note",
    moveNoteHeading: "Move note",
    removeFromFolder: "Remove from folder",
    createFolderToMove: "Create a folder to move notes",
    deleteNote: "Delete note",
    timeNow: "Just now",
    timeMinutesAgo: (m) => `${m}m ago`,
    timeHoursAgo: (h) => `${h}h ago`,

    selectOrCreateTitle: "Select or create a note",
    selectOrCreateDesc:
      "Your notes auto-save locally to disk. Organize them into folders or keep them loose in “No folder”.",
    noteLocationHeading: "Note location",
    noFolderCurrent: "No folder (current)",
    removeFromCurrentFolder: "Remove from folder",
    createNewFolderOption: "Create new folder...",
    saving: "Saving",
    saved: "Saved",
    pinned: "Pinned",
    pin: "Pin",
    titlePlaceholder: "Note title...",
    contentPlaceholder: "Start writing here...",
    wordsLabel: "WORDS",
    charsLabel: "CHARACTERS",
    updatedPrefix: "UPD.",

    toastNoteDeleted: "Note deleted",
    toastMovedToRoot: "Note moved to “No folder”",
    toastMovedToFolder: (name) => `Note moved to “${name}”`,
    toastFolderCreated: (name) => `Folder “${name}” created`,
    toastFolderUpdated: "Folder updated",
    toastFolderDeleted: (name) =>
      `Folder “${name}” deleted · notes moved to No folder`,
  },
};
