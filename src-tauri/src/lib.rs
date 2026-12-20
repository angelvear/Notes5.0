use serde::{Deserialize, Serialize};
use std::fs;
use std::path::PathBuf;
use tauri::window::{Color, Effect, EffectsBuilder};
use tauri::{AppHandle, Manager, WebviewWindow};

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct Folder {
    pub id: String,
    pub name: String,
    pub color: Option<String>,
    pub created_at: u64,
    pub updated_at: u64,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct Note {
    pub id: String,
    pub title: String,
    pub content: String,
    pub folder_id: Option<String>,
    pub pinned: bool,
    pub created_at: u64,
    pub updated_at: u64,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct WorkspaceData {
    pub folders: Vec<Folder>,
    pub notes: Vec<Note>,
    #[serde(default = "default_theme")]
    pub theme: String,
    #[serde(default = "default_language")]
    pub language: String,
}

fn default_theme() -> String {
    "dark".to_string()
}

fn default_language() -> String {
    "es".to_string()
}

fn get_store_path(app: &AppHandle) -> Result<PathBuf, String> {
    let dir = app
        .path()
        .app_data_dir()
        .map_err(|e| format!("No se pudo resolver app_data_dir: {e}"))?;
    fs::create_dir_all(&dir)
        .map_err(|e| format!("No se pudo crear el directorio de datos: {e}"))?;
    Ok(dir.join("notes-store.json"))
}

#[tauri::command]
fn load_workspace(app: AppHandle) -> Result<Option<WorkspaceData>, String> {
    let path = get_store_path(&app)?;
    if !path.exists() {
        return Ok(None);
    }
    let raw = fs::read_to_string(&path)
        .map_err(|e| format!("Error leyendo notes-store.json: {e}"))?;
    let data: WorkspaceData = serde_json::from_str(&raw)
        .map_err(|e| format!("Error parseando notes-store.json: {e}"))?;
    Ok(Some(data))
}

#[tauri::command]
fn save_workspace(app: AppHandle, data: WorkspaceData) -> Result<(), String> {
    let path = get_store_path(&app)?;
    let tmp_path = path.with_extension("json.tmp");
    let serialized = serde_json::to_string_pretty(&data)
        .map_err(|e| format!("Error serializando datos: {e}"))?;
    fs::write(&tmp_path, serialized)
        .map_err(|e| format!("Error escribiendo archivo temporal: {e}"))?;
    fs::rename(&tmp_path, &path)
        .map_err(|e| format!("Error guardando notes-store.json: {e}"))?;
    Ok(())
}

#[tauri::command]
fn get_storage_path(app: AppHandle) -> Result<String, String> {
    let path = get_store_path(&app)?;
    Ok(path.to_string_lossy().to_string())
}

#[cfg(target_os = "windows")]
fn init_glass_effect(window: &WebviewWindow) {
    let effects = EffectsBuilder::new()
        .effect(Effect::Acrylic)
        .color(Color(18, 20, 26, 32))
        .build();

    let _ = window.set_effects(effects);
}

#[cfg(not(target_os = "windows"))]
fn init_glass_effect(_window: &WebviewWindow) {}

#[tauri::command]
fn set_glass_theme(_window: WebviewWindow, _theme: String) {
    // Kept as a no-op: calling set_theme/set_effects repeatedly on Windows 11
    // causes DWM to reset the Acrylic backdrop to an opaque fallback color.
    // Dark/Light glass tinting is handled smoothly in CSS over the persistent Acrylic layer.
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .setup(|app| {
            if let Some(window) = app.get_webview_window("main") {
                init_glass_effect(&window);
            }
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            load_workspace,
            save_workspace,
            get_storage_path,
            set_glass_theme
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
