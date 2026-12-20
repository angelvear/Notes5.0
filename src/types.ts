export type ThemeMode = "dark" | "light";
export type Language = "es" | "en";

export interface Folder {
  id: string;
  name: string;
  color: string | null;
  createdAt: number;
  updatedAt: number;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  folderId: string | null;
  pinned: boolean;
  createdAt: number;
  updatedAt: number;
}

export interface WorkspaceData {
  folders: Folder[];
  notes: Note[];
  theme: ThemeMode;
  language: Language;
}

export type ViewFilter =
  | { type: "all" }
  | { type: "root" }
  | { type: "folder"; folderId: string };

export const FOLDER_COLORS = [
  { label: "Nothing Red", value: "#D71921" },
  { label: "Silver", value: "#A1A6B0" },
  { label: "Amber", value: "#E8A23A" },
  { label: "Emerald", value: "#38B778" },
  { label: "Cobalt", value: "#4F86F7" },
  { label: "Violet", value: "#9B6EF3" },
] as const;
