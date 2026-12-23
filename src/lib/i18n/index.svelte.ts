import { FluentBundle, FluentResource } from '@fluent/bundle';
import { negotiateLanguages } from '@fluent/langneg';
import enFtl from './en.ftl?raw';
import { AI_LOCALES, HUMAN_LOCALES, type Locale } from './locales';

export { AI_LOCALES, HUMAN_LOCALES, type Locale };

/** Optional native-name overrides for languages not in browser CLDR (e.g. conlangs). */
const LANGUAGE_ENDONYMS: Partial<Record<Locale, string>> = {
  tp: 'toki pona'
};

export const LOCALE_STORAGE_KEY = 'vail-locale-v1';

const lazyLocaleLoaders = import.meta.glob<string>('./locales/*.ftl', {
  query: '?raw',
  import: 'default'
});

const AI_LOCALE_SET = new Set<string>(AI_LOCALES);

export const SUPPORTED_LOCALES: readonly Locale[] = [
  ...HUMAN_LOCALES,
  ...AI_LOCALES
].filter((code) => code === 'en' || Boolean(lazyLocaleLoaders[`./locales/${code}.ftl`]));

export function isAiLocale(code: string): boolean {
  return AI_LOCALE_SET.has(code);
}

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

  async loadLocale(next: Locale) {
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
  }

  async init(options: { routeLocale?: Locale; isCoreRoute?: boolean } = {}) {
    if (typeof window === 'undefined') return;
    const { routeLocale, isCoreRoute = false } = options;

    // URL locale prefix (e.g. /de/quiz/) always wins over browser/storage preferences.
    if (routeLocale) {
      this.initialized = true;
      await this.setLocale(routeLocale, { persist: false });
      return;
    }

    if (this.initialized) return;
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

    if (isCoreRoute) {
      this.syncCoreUrl(target);
    }
  }

  syncCoreUrl(target: Locale) {
    if (typeof window === 'undefined') return;
    const { pathname, search, hash } = window.location;
    const segments = pathname.split('/').filter(Boolean);
    const first = segments[0];
    const rest = first && isSupportedLocale(first) ? segments.slice(1) : segments;
    const nextPath = `/${target}/${rest.length > 0 ? `${rest.join('/')}/` : ''}`;
    if (nextPath !== pathname) {
      window.history.replaceState(window.history.state, '', `${nextPath}${search}${hash}`);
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
