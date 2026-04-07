// ============================================================
//  storage.js — localStorage persistence helpers
// ============================================================

const CONVERSATIONS_KEY = 'chatgpt_conversations';
const SETTINGS_KEY      = 'chatgpt_settings';
const ACTIVE_ID_KEY     = 'chatgpt_active_id';

// ---- Conversations ----

export function loadConversations() {
  try {
    const raw = localStorage.getItem(CONVERSATIONS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function saveConversations(conversations) {
  try {
    localStorage.setItem(CONVERSATIONS_KEY, JSON.stringify(conversations));
  } catch {
    // Storage quota exceeded — silently fail
  }
}

// ---- Settings ----

export function loadSettings() {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveSettings(settings) {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {}
}

// ---- Active conversation ID ----

export function loadActiveId() {
  try {
    return localStorage.getItem(ACTIVE_ID_KEY) || null;
  } catch {
    return null;
  }
}

export function saveActiveId(id) {
  try {
    if (id) {
      localStorage.setItem(ACTIVE_ID_KEY, id);
    } else {
      localStorage.removeItem(ACTIVE_ID_KEY);
    }
  } catch {}
}
