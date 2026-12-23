import { invoke } from "@tauri-apps/api/core";
import type { WorkspaceData } from "./types";

const LOCAL_STORAGE_KEY = "nothing-notes-5.0-workspace";

export function isTauriRuntime(): boolean {
  return (
    typeof window !== "undefined" &&
    ("__TAURI_INTERNALS__" in window || "__TAURI__" in window)
  );
}

export function createInitialWorkspace(): WorkspaceData {
  const now = Date.now();
  const folderId = "folder-personal";
  return {
    theme: "dark",
    language: "es",
    folders: [
      {
        id: folderId,
        name: "Ideas",
        color: "#D71921",
        createdAt: now - 60_000,
        updatedAt: now - 60_000,
      },
    ],
    notes: [
      {
        id: "note-welcome",
        title: "Bienvenido a Notes 5.0",
        content:
          "Esta nota está fuera de cualquier carpeta (en «Sin carpeta»).\n\nPuedes organizar tus notas de varias formas:\n• Arrastra cualquier nota desde la lista hacia una carpeta en la barra lateral.\n• Arrastra una nota sobre «Sin carpeta» para sacarla de su carpeta actual.\n• Usa el selector de carpeta en la barra superior del editor o en el menú de cada nota.\n• Pulsa el botón + junto a cualquier carpeta para crear una nota directamente dentro de ella.\n\nAtajos útiles:\nCtrl + N → Nueva nota\nCtrl + Shift + N → Nueva carpeta\nCtrl + K → Buscar notas",
        folderId: null,
        pinned: true,
        createdAt: now - 30_000,
        updatedAt: now - 30_000,
      },
      {
        id: "note-folder-sample",
        title: "Lista rápida de diseño",
        content:
          "Esta nota vive dentro de la carpeta «Ideas».\n\n- Superficies glass translúcidas con desenfoque suave\n- Bordes muy redondeados y jerarquía limpia\n- Tipografía moderna (Plus Jakarta Sans + JetBrains Mono)\n- Guardado automático local en disco",
        folderId,
        pinned: false,
        createdAt: now - 15_000,
        updatedAt: now - 15_000,
      },
    ],
  };
}

export async function loadWorkspace(): Promise<WorkspaceData> {
  if (isTauriRuntime()) {
    try {
      const data = await invoke<WorkspaceData | null>("load_workspace");
      if (data) {
        return {
          folders: Array.isArray(data.folders) ? data.folders : [],
          notes: Array.isArray(data.notes) ? data.notes : [],
          theme: data.theme === "light" ? "light" : "dark",
          language: data.language === "en" ? "en" : "es",
        };
      }
    } catch (err) {
      console.error("Error cargando workspace desde Tauri:", err);
    }
  } else {
    try {
      const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as WorkspaceData;
        return {
          folders: Array.isArray(parsed.folders) ? parsed.folders : [],
          notes: Array.isArray(parsed.notes) ? parsed.notes : [],
          theme: parsed.theme === "light" ? "light" : "dark",
          language: parsed.language === "en" ? "en" : "es",
        };
      }
    } catch (err) {
      console.error("Error cargando workspace desde localStorage:", err);
    }
  }

  const initial = createInitialWorkspace();
  await saveWorkspace(initial);
  return initial;
}

export async function saveWorkspace(data: WorkspaceData): Promise<void> {
  if (isTauriRuntime()) {
    await invoke("save_workspace", { data });
  } else {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(data));
  }
}

export async function applyWindowGlassTheme(
  theme: WorkspaceData["theme"]
): Promise<void> {
  if (!isTauriRuntime()) return;
  try {
    await invoke("set_glass_theme", { theme });
  } catch (err) {
    console.error("Error aplicando efecto glass de ventana:", err);
  }
}

export function detectPlatformSync(): string {
  if (typeof navigator === "undefined") return "unknown";
  const ua = `${navigator.userAgent} ${navigator.platform ?? ""}`.toLowerCase();
  if (ua.includes("linux") || ua.includes("x11")) return "linux";
  if (ua.includes("win")) return "windows";
  if (ua.includes("mac")) return "macos";
  return "unknown";
}

export async function detectPlatform(): Promise<string> {
  if (isTauriRuntime()) {
    try {
      const os = await invoke<string>("get_platform");
      if (os) return os;
    } catch {
      // Fall back to user-agent detection if command is unavailable
    }
  }
  return detectPlatformSync();
}
