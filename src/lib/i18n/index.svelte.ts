import { FluentBundle, FluentResource } from '@fluent/bundle';
import { negotiateLanguages } from '@fluent/langneg';
import enFtl from './en.ftl?raw';

export const SUPPORTED_LOCALES = ['en', 'de', 'fr', 'tp'] as const;
export type Locale = (typeof SUPPORTED_LOCALES)[number];

/** Optional native-name overrides for languages not in browser CLDR (e.g. conlangs). */
const LANGUAGE_ENDONYMS: Partial<Record<Locale, string>> = {
  tp: 'toki pona'
};

export const LOCALE_STORAGE_KEY = 'vail-locale-v1';

const lazyLocaleLoaders = import.meta.glob<string>('./locales/*.ftl', {
  query: '?raw',
  import: 'default'
});

function createBundle(locale: Locale, ftlSource: string): FluentBundle {
  const bundle = new FluentBundle(locale, { useIsolating: false });
  bundle.addResource(new FluentResource(ftlSource));
  return bundle;
}

const enBundle = createBundle('en', enFtl);
const bundleCache = new Map<Locale, FluentBundle>([['en', enBundle]]);

export function getNativeLanguageName(code: string): string {
  const custom = LANGUAGE_ENDONYMS[code as Locale];
  if (custom) return custom;
  try {
    if (typeof Intl !== 'undefined' && Intl.DisplayNames) {
      const name = new Intl.DisplayNames([code], { type: 'language' }).of(code);
      if (name) return name.charAt(0).toUpperCase() + name.slice(1);
    }
  } catch {
    // fallback
  }
  return code.toUpperCase();
}

export function isSupportedLocale(value: string | null | undefined): value is Locale {
  return typeof value === 'string' && (SUPPORTED_LOCALES as readonly string[]).includes(value);
}

class I18nStore {
  locale = $state<Locale>('en');
  private activeBundle = $state<FluentBundle>(enBundle);
  private initialized = false;

  has(id: string): boolean {
    return Boolean(this.activeBundle.getMessage(id)?.value || enBundle.getMessage(id)?.value);
  }

  t(id: string, args?: Record<string, string | number>): string {
    const msg = this.activeBundle.getMessage(id);
    if (msg?.value) {
      return this.activeBundle.formatPattern(msg.value, args);
    }
    const fallback = enBundle.getMessage(id);
    if (fallback?.value) {
      return enBundle.formatPattern(fallback.value, args);
    }
    return id;
  }

  async init() {
    if (this.initialized || typeof window === 'undefined') return;
    this.initialized = true;

    let target: Locale = 'en';
    let hasSaved = false;
    let fromUrl = false;

    try {
      const urlLang = new URLSearchParams(window.location.search).get('lang')?.trim().toLowerCase();
      if (isSupportedLocale(urlLang)) {
        target = urlLang;
        hasSaved = true;
        fromUrl = true;
      }
    } catch {
      // ignore invalid URL search
    }

    if (!hasSaved) {
      try {
        const saved = localStorage.getItem(LOCALE_STORAGE_KEY);
        if (isSupportedLocale(saved)) {
          target = saved;
          hasSaved = true;
        }
      } catch {
        // ignore storage errors
      }
    }

    if (!hasSaved && typeof navigator !== 'undefined') {
      const browserLangs = navigator.languages?.length ? navigator.languages : [navigator.language];
      const negotiated = negotiateLanguages(browserLangs, SUPPORTED_LOCALES, {
        defaultLocale: 'en'
      });
      if (negotiated.length > 0 && isSupportedLocale(negotiated[0])) {
        target = negotiated[0];
      }
    }

    if (target !== 'en' || fromUrl) {
      await this.setLocale(target, { persist: fromUrl });
    } else {
      document.documentElement.lang = 'en';
    }
  }

  async setLocale(next: Locale, options: { persist?: boolean } = {}) {
    const { persist = true } = options;
    let bundle = bundleCache.get(next);

    if (!bundle) {
      const loader = lazyLocaleLoaders[`./locales/${next}.ftl`];
      if (loader) {
        const source = await loader();
        bundle = createBundle(next, source);
        bundleCache.set(next, bundle);
      } else {
        bundle = enBundle;
      }
    }

    this.locale = next;
    this.activeBundle = bundle;

    if (typeof document !== 'undefined') {
      document.documentElement.lang = next;
    }

    if (persist) {
      try {
        localStorage.setItem(LOCALE_STORAGE_KEY, next);
      } catch {
        // ignore storage errors
      }
    }
  }
}

export const i18n = new I18nStore();
