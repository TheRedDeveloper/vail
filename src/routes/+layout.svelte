<script lang="ts">
  import '@fontsource-variable/geist';
  import '@fontsource-variable/geist-mono';
  import '@fontsource/atkinson-hyperlegible/400.css';
  import '@fontsource/atkinson-hyperlegible/700.css';
  import '@fontsource-variable/atkinson-hyperlegible-mono';
  import '../app.css';
  import { onMount, tick } from 'svelte';
  import { afterNavigate } from '$app/navigation';
  import { page } from '$app/state';
  import { resolve } from '$app/paths';
  import { mdiCheck, mdiEye, mdiFormSelect, mdiMagnify, mdiTranslate } from '@mdi/js';
  import VailLogo from '#lib/components/VailLogo.svelte';
  import VailTag from '#lib/components/VailTag.svelte';
  import {
    i18n,
    isAiLocale,
    isSupportedLocale,
    SUPPORTED_LOCALES,
    getNativeLanguageName,
    type Locale
  } from '#lib/i18n/index.svelte';
  import {
    a11yPrefs,
    type FontPreference,
    type TextScalePreference,
    type ThemePreference
  } from '#lib/preferences.svelte';
  import { searchState } from '#lib/searchState.svelte';
  import type { Snippet } from 'svelte';

  interface Props {
    children: Snippet;
  }

  let { children }: Props = $props();

  const isCoreRoute = $derived(Boolean(page.route.id?.startsWith('/[[lang=locale]]')));
  const routeLocale = $derived(
    page.params.lang && isSupportedLocale(page.params.lang) ? page.params.lang : undefined
  );
  const isSearchPage = $derived(page.route.id === '/[[lang=locale]]/browse');
  const isQuizPage = $derived(page.route.id === '/[[lang=locale]]/quiz');
  let searchInput = $state<HTMLInputElement | null>(null);

  let openMenu = $state<'a11y' | 'lang' | null>(null);
  let langQuery = $state('');
  let a11yBtn = $state<HTMLButtonElement | null>(null);
  let langBtn = $state<HTMLButtonElement | null>(null);
  let langSearchInput = $state<HTMLInputElement | null>(null);
  let navLinksEl = $state<HTMLDivElement | null>(null);

  const filteredLocales = $derived.by(() => {
    const q = langQuery.trim().toLowerCase();
    const items = SUPPORTED_LOCALES.map((code) => ({
      code,
      nativeName: getNativeLanguageName(code),
      isAi: isAiLocale(code)
    }));
    if (!q) return items;
    return items.filter(
      (item) => item.nativeName.toLowerCase().includes(q) || item.code.toLowerCase().includes(q)
    );
  });

  onMount(() => {
    a11yPrefs.init();
    i18n.init({ routeLocale, isCoreRoute });
  });

  $effect(() => {
    if (isSearchPage && searchInput) {
      searchInput.focus();
    }
  });

  $effect(() => {
    // Close menus on route change
    page.route.id;
    openMenu = null;
  });

  async function toggleMenu(menu: 'a11y' | 'lang') {
    if (openMenu === menu) {
      openMenu = null;
      return;
    }
    openMenu = menu;
    if (menu === 'lang') {
      langQuery = '';
      await tick();
      langSearchInput?.focus();
    }
  }

  function closeMenu(returnFocus = false) {
    const prev = openMenu;
    openMenu = null;
    if (returnFocus) {
      if (prev === 'a11y') a11yBtn?.focus();
      if (prev === 'lang') langBtn?.focus();
    }
  }

  async function selectLocale(code: Locale) {
    await i18n.setLocale(code);
    if (isCoreRoute) {
      i18n.syncCoreUrl(code);
    }
    closeMenu(true);
  }

  function coreHref(subpath: '' | 'quiz' | 'browse'): string {
    const lang = routeLocale ?? i18n.locale;
    if (subpath === 'quiz') return resolve('/[[lang=locale]]/quiz', { lang });
    if (subpath === 'browse') return resolve('/[[lang=locale]]/browse', { lang });
    return resolve('/[[lang=locale]]', { lang });
  }

  function handleWindowKeydown(e: KeyboardEvent) {
    if (e.key === 'Escape' && openMenu !== null) {
      e.preventDefault();
      closeMenu(true);
    }
  }

  function handleWindowClick(e: MouseEvent) {
    if (openMenu === null || !navLinksEl) return;
    if (!navLinksEl.contains(e.target as Node)) {
      openMenu = null;
    }
  }

  const themeOptions: Array<{ value: ThemePreference; labelKey: string }> = [
    { value: 'dark', labelKey: 'a11y-theme-dark' },
    { value: 'light', labelKey: 'a11y-theme-light' },
    { value: 'high-contrast', labelKey: 'a11y-theme-high-contrast' }
  ];

  const scaleOptions: Array<{ value: TextScalePreference; label: string }> = [
    { value: '100', label: '100%' },
    { value: '115', label: '115%' },
    { value: '130', label: '130%' }
  ];

  const fontOptions: Array<{ value: FontPreference; labelKey: string }> = [
    { value: 'default', labelKey: 'a11y-font-default' },
    { value: 'hyperlegible', labelKey: 'a11y-font-hyperlegible' }
  ];
  const SITE_URL = 'https://vail.cc.cd';
  const basePrefix = resolve('/[[lang=locale]]', {}).replace(/\/$/, '');
  const canonicalPath = $derived(
    basePrefix && page.url.pathname.startsWith(basePrefix)
      ? page.url.pathname.slice(basePrefix.length) || '/'
      : page.url.pathname
  );
  const baseCorePath = $derived.by(() => {
    if (!isCoreRoute) return canonicalPath;
    if (routeLocale && canonicalPath.startsWith(`/${routeLocale}`)) {
      const stripped = canonicalPath.slice(`/${routeLocale}`.length);
      return stripped || '/';
    }
    return canonicalPath || '/';
  });
  const canonicalUrl = $derived(
    isCoreRoute
      ? `${SITE_URL}/${routeLocale ?? 'en'}${baseCorePath}`
      : `${SITE_URL}${canonicalPath}`
  );
  const ogImageUrl = $derived(
    (page.data as { ogImage?: string } | undefined)?.ogImage || `${SITE_URL}/og-image.png`
  );
  const ogImageAlt = $derived(
    (page.data as { ogImageAlt?: string } | undefined)?.ogImageAlt ||
      'VAIL - Vision · Audio · Input · Language'
  );

  afterNavigate(({ from }) => {
    if (!from) return;
    window.goatcounter?.count({
      path: location.pathname + location.search
    });
  });
</script>

<svelte:window onkeydown={handleWindowKeydown} onclick={handleWindowClick} />

<svelte:head>
  <title>VAIL - Vision · Audio · Input · Language</title>
  <link rel="canonical" href={canonicalUrl} />
  {#if isCoreRoute}
    <link rel="alternate" hreflang="x-default" href={`${SITE_URL}/en${baseCorePath}`} />
    {#each SUPPORTED_LOCALES as loc (loc)}
      <link rel="alternate" hreflang={loc} href={`${SITE_URL}/${loc}${baseCorePath}`} />
    {/each}
  {/if}
  <meta name="theme-color" content="#0d0f12" />
  <meta property="og:site_name" content="VAIL" />
  <meta property="og:type" content="website" />
  <meta property="og:url" content={canonicalUrl} />
  <meta property="og:image" content={ogImageUrl} />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content={ogImageAlt} />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:image" content={ogImageUrl} />
</svelte:head>

<div class="shell">
  <button
    type="button"
    class="skip-link"
    onclick={() => document.getElementById('main-content')?.focus()}
  >
    {i18n.t('skip-to-main')}
  </button>

  <header class="site-header">
    <nav class="nav" aria-label={i18n.t('nav-primary')}>
      <a class="brand" href={coreHref('')} aria-label="VAIL">
        <VailLogo class="brand-logo" decorative={true} />
      </a>
      {#if isSearchPage}
        <div class="nav-search">
          <svg class="icon nav-search-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path fill="currentColor" d={mdiMagnify} />
          </svg>
          <input
            bind:this={searchInput}
            class="input nav-search-input"
            type="search"
            bind:value={searchState.query}
            onblur={() => searchState.reportMissingIfEmpty()}
            placeholder={i18n.t('nav-search-placeholder')}
            aria-label={i18n.t('nav-search-aria')}
          />
        </div>
      {:else}
        <div class="nav-links" bind:this={navLinksEl}>
          <div class="menu-wrap">
            <button
              bind:this={langBtn}
              type="button"
              class="nav-btn"
              aria-expanded={openMenu === 'lang'}
              aria-controls="lang-popover"
              aria-label={i18n.t('nav-lang-aria', { name: getNativeLanguageName(i18n.locale) })}
              onclick={() => toggleMenu('lang')}
            >
              <svg class="icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path fill="currentColor" d={mdiTranslate} />
              </svg>
              <span class="lang-code-badge">{i18n.locale.toUpperCase()}</span>
            </button>

            {#if openMenu === 'lang'}
              <div id="lang-popover" class="popover lang-popover" role="dialog" aria-label={i18n.t('lang-menu-title')}>
                <div class="popover-header">
                  <strong>{i18n.t('lang-menu-title')}</strong>
                </div>
                <input
                  bind:this={langSearchInput}
                  type="search"
                  class="input popover-search"
                  bind:value={langQuery}
                  placeholder={i18n.t('lang-search-placeholder')}
                  aria-label={i18n.t('lang-search-aria')}
                />
                <div class="popover-list" role="listbox" aria-label={i18n.t('lang-menu-title')}>
                  {#each filteredLocales as item (item.code)}
                    {@const active = i18n.locale === item.code}
                    <button
                      type="button"
                      class="popover-option"
                      class:active
                      role="option"
                      aria-selected={active}
                      onclick={() => selectLocale(item.code)}
                    >
                      <span class="lang-option-label">
                        <span>{item.nativeName} <span class="muted">({item.code})</span></span>
                        {#if item.isAi}
                          <span class="ai-badge">AI</span>
                        {/if}
                      </span>
                      {#if active}
                        <svg class="icon" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                          <path fill="currentColor" d={mdiCheck} />
                        </svg>
                      {/if}
                    </button>
                  {/each}
                  {#if filteredLocales.length === 0}
                    <p class="muted popover-empty">{i18n.t('lang-empty')}</p>
                  {/if}
                </div>
              </div>
            {/if}
          </div>

          <div class="menu-wrap">
            <button
              bind:this={a11yBtn}
              type="button"
              class="nav-btn nav-btn-icon"
              aria-expanded={openMenu === 'a11y'}
              aria-controls="a11y-popover"
              aria-label={i18n.t('nav-a11y-aria')}
              title={i18n.t('nav-a11y-aria')}
              onclick={() => toggleMenu('a11y')}
            >
              <svg class="icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path fill="currentColor" d={mdiEye} />
              </svg>
            </button>

            {#if openMenu === 'a11y'}
              <div id="a11y-popover" class="popover a11y-popover" role="dialog" aria-label={i18n.t('a11y-menu-title')}>
                <div class="popover-header">
                  <strong>{i18n.t('a11y-menu-title')}</strong>
                </div>

                <div class="a11y-group">
                  <span class="a11y-label" id="a11y-theme-lbl">{i18n.t('a11y-theme-label')}</span>
                  <div class="segmented" role="radiogroup" aria-labelledby="a11y-theme-lbl">
                    {#each themeOptions as opt}
                      {@const active = a11yPrefs.theme === opt.value}
                      <button
                        type="button"
                        class="seg-btn"
                        class:active
                        role="radio"
                        aria-checked={active}
                        onclick={() => a11yPrefs.setTheme(opt.value)}
                      >
                        {i18n.t(opt.labelKey)}
                      </button>
                    {/each}
                  </div>
                </div>

                <div class="a11y-group">
                  <span class="a11y-label" id="a11y-scale-lbl">{i18n.t('a11y-scale-label')}</span>
                  <div class="segmented" role="radiogroup" aria-labelledby="a11y-scale-lbl">
                    {#each scaleOptions as opt}
                      {@const active = a11yPrefs.scale === opt.value}
                      <button
                        type="button"
                        class="seg-btn"
                        class:active
                        role="radio"
                        aria-checked={active}
                        onclick={() => a11yPrefs.setScale(opt.value)}
                      >
                        {opt.label}
                      </button>
                    {/each}
                  </div>
                </div>

                <div class="a11y-group">
                  <span class="a11y-label" id="a11y-font-lbl">{i18n.t('a11y-font-label')}</span>
                  <div class="segmented" role="radiogroup" aria-labelledby="a11y-font-lbl">
                    {#each fontOptions as opt}
                      {@const active = a11yPrefs.font === opt.value}
                      <button
                        type="button"
                        class="seg-btn"
                        class:active
                        role="radio"
                        aria-checked={active}
                        onclick={() => a11yPrefs.setFont(opt.value)}
                      >
                        {i18n.t(opt.labelKey)}
                      </button>
                    {/each}
                  </div>
                </div>

                <button type="button" class="reset-link" onclick={() => a11yPrefs.reset()}>
                  {i18n.t('a11y-reset')}
                </button>
              </div>
            {/if}
          </div>

          {#if !isQuizPage}
            <a
              class="nav-btn nav-btn-primary"
              href={coreHref('quiz')}
              aria-label={i18n.t('nav-create-aria')}
              title={i18n.t('nav-create-aria')}
            >
              <svg class="icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path fill="currentColor" d={mdiFormSelect} />
              </svg>
              <span class="nav-label">{i18n.t('nav-create')}</span>
            </a>
          {/if}
          <a
            class="nav-btn nav-btn-primary"
            href={coreHref('browse')}
            aria-label={i18n.t('nav-search-aria')}
            title={i18n.t('nav-search-aria')}
          >
            <svg class="icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <path fill="currentColor" d={mdiMagnify} />
            </svg>
            <span class="nav-label">{i18n.t('nav-search')}</span>
          </a>
        </div>
      {/if}
    </nav>
  </header>

  <main id="main-content" class="main" tabindex="-1">
    {@render children()}
  </main>

  <footer class="site-footer">
    <span>0BSD</span>
    <span>·</span>
    <a href="https://github.com/TheRedDeveloper/vail" target="_blank" rel="noopener noreferrer">
      GitHub<span class="sr-only"> {i18n.t('opens-new-tab')}</span>
    </a>
    <span>·</span>
    <a
      class="footer-tag-link"
      href={`${resolve('/[[lang=locale]]/[category=category]', { lang: routeLocale ?? i18n.locale, category: 'w' })}#V1*:A0:I-m/k/t:L-*(64)`}
      title={i18n.t('search-inspect-tag')}
      aria-label={`${i18n.t('search-inspect-tag')}: V1*:A0:I-m/k/t:L-*(64)`}
    >
      <VailTag tag="V1*:A0:I-m/k/t:L-*(64)" size="sm" />
    </a>
  </footer>
</div>

<style>
  .shell {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
  }

  .site-header {
    position: sticky;
    top: 0;
    z-index: 50;
    border-bottom: 1px solid var(--border);
    background-color: var(--surface);
  }

  .nav {
    max-width: 960px;
    margin: 0 auto;
    padding: 0.75rem 1.25rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
  }

  .brand {
    display: inline-flex;
    align-items: center;
    text-decoration: none;
    flex-shrink: 0;
  }

  :global(.brand-logo) {
    height: 26px;
    width: auto;
    display: block;
  }

  .brand:hover {
    text-decoration: none;
  }

  .nav-links {
    display: flex;
    align-items: center;
    gap: 0.55rem;
    flex-wrap: wrap;
    justify-content: flex-end;
  }

  .nav-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.4rem;
    min-height: 2.25rem;
    padding: 0.4rem 0.75rem;
    background-color: var(--btn-bg);
    border: 1px solid var(--btn-border);
    border-radius: 6px;
    color: var(--text);
    font-family: inherit;
    font-size: 0.9rem;
    font-weight: 500;
    line-height: 1.3;
    text-decoration: none;
    cursor: pointer;
  }

  .nav-btn:hover {
    background-color: var(--btn-hover);
    text-decoration: none;
  }

  .nav-btn-primary {
    background-color: var(--surface-selected);
    border-color: color-mix(in srgb, var(--link) 45%, var(--btn-border));
    color: var(--text-strong);
  }

  .nav-btn-primary:hover {
    background-color: var(--surface-selected);
    border-color: var(--link);
    color: var(--text-strong);
  }

  .nav-btn-icon {
    padding: 0.4rem 0.55rem;
  }

  .lang-code-badge {
    font-family: var(--font-mono);
    font-size: 0.82rem;
    font-weight: 600;
  }

  .menu-wrap {
    position: relative;
  }

  .popover {
    position: absolute;
    top: calc(100% + 0.45rem);
    right: 0;
    z-index: 60;
    background-color: var(--surface);
    border: 1px solid var(--border-strong);
    border-radius: 8px;
    padding: 0.85rem;
    box-shadow: 0 12px 28px rgba(0, 0, 0, 0.35);
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .a11y-popover {
    width: 280px;
  }

  .lang-popover {
    width: 240px;
  }

  .popover-header {
    font-size: 0.92rem;
    color: var(--text-strong);
  }

  .popover-search {
    width: 100%;
    padding: 0.4rem 0.65rem;
    font-size: 0.88rem;
  }

  .popover-list {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    max-height: 220px;
    overflow-y: auto;
  }

  .popover-option {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
    width: 100%;
    padding: 0.45rem 0.6rem;
    background: transparent;
    border: 1px solid transparent;
    border-radius: 6px;
    color: var(--text);
    font-family: inherit;
    font-size: 0.88rem;
    text-align: left;
    cursor: pointer;
  }

  .popover-option:hover {
    background-color: var(--surface-hover);
  }

  .popover-option.active {
    background-color: var(--surface-selected);
    border-color: var(--link);
  }

  .lang-option-label {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    min-width: 0;
  }

  .ai-badge {
    font-family: var(--font-mono);
    font-size: 0.68rem;
    font-weight: 600;
    line-height: 1;
    padding: 0.14rem 0.32rem;
    border-radius: 4px;
    border: 1px solid var(--border-strong);
    color: var(--muted);
    background-color: var(--surface-2);
    flex-shrink: 0;
  }

  .popover-empty {
    margin: 0;
    padding: 0.5rem;
    font-size: 0.85rem;
  }

  .a11y-group {
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
  }

  .a11y-label {
    font-size: 0.82rem;
    color: var(--muted);
    font-weight: 600;
  }

  .segmented {
    display: flex;
    gap: 0.3rem;
    flex-wrap: wrap;
  }

  .seg-btn {
    flex: 1;
    padding: 0.35rem 0.5rem;
    background-color: var(--surface-2);
    border: 1px solid var(--border);
    border-radius: 6px;
    color: var(--text);
    font-family: inherit;
    font-size: 0.82rem;
    cursor: pointer;
    white-space: nowrap;
  }

  .seg-btn:hover {
    background-color: var(--surface-hover);
  }

  .seg-btn.active {
    background-color: var(--surface-selected);
    border-color: var(--link);
    font-weight: 600;
  }

  .reset-link {
    align-self: flex-start;
    background: transparent;
    border: none;
    padding: 0.15rem 0;
    color: var(--link);
    font-family: inherit;
    font-size: 0.82rem;
    cursor: pointer;
    text-decoration: underline;
  }

  @media (max-width: 560px) {
    .nav {
      padding: 0.65rem 0.9rem;
      gap: 0.5rem;
    }

    .nav-links {
      gap: 0.4rem;
      flex-wrap: nowrap;
    }

    .nav-label {
      display: none;
    }

    .nav-btn {
      padding: 0.4rem 0.55rem;
    }

    .popover {
      right: -2rem;
    }
  }

  .nav-search {
    position: relative;
    flex: 1;
    display: flex;
    align-items: center;
  }

  .nav-search-icon {
    position: absolute;
    left: 0.7rem;
    color: var(--muted);
    pointer-events: none;
  }

  .nav-search-input {
    width: 100%;
    padding: 0.42rem 0.75rem 0.42rem 2.2rem;
    font-size: 0.92rem;
  }

  .icon {
    display: block;
    flex-shrink: 0;
  }

  .main {
    flex: 1;
    width: 100%;
    max-width: 960px;
    margin: 0 auto;
    padding: 2rem 1.25rem 3rem;
  }

  .main:focus {
    outline: none;
  }

  .site-footer {
    border-top: 1px solid var(--border);
    padding: 1.25rem;
    text-align: center;
    font-size: 0.85rem;
    color: var(--muted);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  .footer-tag-link {
    display: inline-flex;
    align-items: center;
    text-decoration: none;
    border-radius: 4px;
  }
</style>
