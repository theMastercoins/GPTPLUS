// ============================================================
//  useSettings.js — App settings state with persistence
// ============================================================
import { useState, useCallback } from 'react';
import { loadSettings, saveSettings } from '../utils/storage';

const DEFAULT_SETTINGS = {
  theme:     'dark',
  accent:    'default',
  language:  'auto',
  voice:     'Maple',
  voiceMode: false,
  jailbreak: false,
};

export function useSettings() {
  const [settings, setSettingsState] = useState(() => {
    const stored = loadSettings();
    return stored ? { ...DEFAULT_SETTINGS, ...stored } : DEFAULT_SETTINGS;
  });

  const updateSetting = useCallback((key, value) => {
    setSettingsState(prev => {
      const next = { ...prev, [key]: value };
      saveSettings(next);
      return next;
    });
  }, []);

  const resetSettings = useCallback(() => {
    setSettingsState(DEFAULT_SETTINGS);
    saveSettings(DEFAULT_SETTINGS);
  }, []);

  return { settings, updateSetting, resetSettings };
}
