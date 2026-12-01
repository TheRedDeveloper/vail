export type ThemePreference = 'dark' | 'light' | 'high-contrast';
export type TextScalePreference = '100' | '115' | '130';
export type FontPreference = 'default' | 'hyperlegible';

export interface AccessibilityPreferences {
  theme: ThemePreference;
  scale: TextScalePreference;
  font: FontPreference;
}

export const PREFS_STORAGE_KEY = 'vail-a11y-prefs-v1';

function detectDefaultTheme(): ThemePreference {
  if (typeof window === 'undefined') return 'dark';
  try {
    if (window.matchMedia('(prefers-contrast: more)').matches) return 'high-contrast';
    if (window.matchMedia('(prefers-color-scheme: light)').matches) return 'light';
  } catch {
    // ignore matchMedia errors
  }
  return 'dark';
}

function readInitialPreferences(): AccessibilityPreferences {
  const defaults: AccessibilityPreferences = {
    theme: detectDefaultTheme(),
    scale: '100',
    font: 'default'
  };

  if (typeof window === 'undefined') return defaults;

  try {
    const raw = localStorage.getItem(PREFS_STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<AccessibilityPreferences>;
    return {
      theme:
        parsed.theme === 'dark' || parsed.theme === 'light' || parsed.theme === 'high-contrast'
          ? parsed.theme
          : defaults.theme,
      scale:
        parsed.scale === '100' || parsed.scale === '115' || parsed.scale === '130'
          ? parsed.scale
          : defaults.scale,
      font:
        parsed.font === 'default' || parsed.font === 'hyperlegible'
          ? parsed.font
          : defaults.font
    };
  } catch {
    return defaults;
  }
}

function applyPreferencesToDom(prefs: AccessibilityPreferences) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.dataset.theme = prefs.theme;
  root.dataset.scale = prefs.scale;
  root.dataset.font = prefs.font;
}

class PreferencesStore {
  theme = $state<ThemePreference>('dark');
  scale = $state<TextScalePreference>('100');
  font = $state<FontPreference>('default');
  private initialized = false;

  init() {
    if (this.initialized) return;
    this.initialized = true;
    const initial = readInitialPreferences();
    this.theme = initial.theme;
    this.scale = initial.scale;
    this.font = initial.font;
    applyPreferencesToDom(initial);
  }

  private persist() {
    const snapshot: AccessibilityPreferences = {
      theme: this.theme,
      scale: this.scale,
      font: this.font
    };
    applyPreferencesToDom(snapshot);
    try {
      localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(snapshot));
    } catch {
      // ignore storage errors
    }
  }

  setTheme(theme: ThemePreference) {
    this.theme = theme;
    this.persist();
  }

  setScale(scale: TextScalePreference) {
    this.scale = scale;
    this.persist();
  }

  setFont(font: FontPreference) {
    this.font = font;
    this.persist();
  }

  reset() {
    this.theme = detectDefaultTheme();
    this.scale = '100';
    this.font = 'default';
    applyPreferencesToDom({ theme: this.theme, scale: this.scale, font: this.font });
    try {
      localStorage.removeItem(PREFS_STORAGE_KEY);
    } catch {
      // ignore
    }
  }
}

export const a11yPrefs = new PreferencesStore();
