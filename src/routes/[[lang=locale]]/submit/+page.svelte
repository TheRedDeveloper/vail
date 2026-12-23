<script lang="ts">
  import { onMount } from 'svelte';
  import { asset, resolve } from '$app/paths';
  import { mdiOpenInNew } from '@mdi/js';
  import { i18n } from '#lib/i18n/index.svelte';
  import type { RegistryEntry } from '#lib/registry';

  const VALID_CATEGORIES = new Set(['g', 's', 'w', 'v', 'e', 't']);
  const FALLBACK_EXAMPLE = 'Celeste,V:A1:I!*mk/g:L(10),g,https://www.celestegame.com/,""';

  let customLine = $state<string | null>(null);
  let randomExampleLine = $state<string>(FALLBACK_EXAMPLE);

  function csvField(value: string | undefined): string {
    const trimmed = (value ?? '').trim();
    if (!trimmed) return '""';
    if (/[",\r\n]/.test(trimmed)) {
      return `"${trimmed.replace(/"/g, '""')}"`;
    }
    return trimmed;
  }

  function formatEntry(entry: RegistryEntry): string {
    return [
      csvField(entry.title),
      csvField(entry.vail),
      entry.category,
      csvField(entry.url),
      entry.note ? csvField(entry.note) : '""'
    ].join(',');
  }

  function syncFromHash() {
    if (typeof window === 'undefined') return;
    const raw = window.location.hash.startsWith('#')
      ? window.location.hash.slice(1)
      : window.location.hash;
    if (!raw) {
      customLine = null;
      return;
    }
    let decoded = raw;
    try {
      decoded = decodeURIComponent(raw);
    } catch {
      // keep raw
    }
    const eq = decoded.indexOf('=');
    if (eq === -1) {
      customLine = null;
      return;
    }
    const cat = decoded.slice(0, eq).trim().toLowerCase();
    const tag = decoded.slice(eq + 1).trim();
    if (VALID_CATEGORIES.has(cat) && tag) {
      customLine = `[NAME],${tag},${cat},[URL],[NOTES]`;
    } else {
      customLine = null;
    }
  }

  onMount(async () => {
    syncFromHash();
    if (customLine) return;
    try {
      const res = await fetch(asset('registry.json'));
      if (!res.ok) return;
      const entries = (await res.json()) as RegistryEntry[];
      if (entries.length > 0) {
        const pick = entries[Math.floor(Math.random() * entries.length)];
        randomExampleLine = formatEntry(pick);
      }
    } catch {
      // keep fallback example
    }
  });

  const displayLine = $derived(customLine ?? randomExampleLine);
</script>

<svelte:window onhashchange={syncFromHash} />

<svelte:head>
  <title>{i18n.t('submit-title')} - VAIL</title>
  <meta name="description" content={i18n.t('submit-lead')} />
  <meta property="og:title" content={`${i18n.t('submit-title')} - VAIL`} />
  <meta property="og:description" content={i18n.t('submit-lead')} />
  <meta name="twitter:title" content={`${i18n.t('submit-title')} - VAIL`} />
  <meta name="twitter:description" content={i18n.t('submit-lead')} />
</svelte:head>

<div class="page submit-page">
  <h1>{i18n.t('submit-title')}</h1>
  <p class="lead muted">{i18n.t('submit-lead')}</p>

  <pre class="csv-block"><code>{displayLine}</code></pre>

  <div class="submit-actions">
    <a class="btn" href={resolve('/[[lang=locale]]/quiz', { lang: i18n.locale })}>
      {i18n.t('nav-create')}
    </a>
    <a
      class="btn btn-primary"
      href="https://github.com/TheRedDeveloper/vail/edit/main/registry.csv"
      target="_blank"
      rel="noopener noreferrer"
    >
      <span>{i18n.t('submit-open-github')}</span>
      <svg class="icon" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
        <path fill="currentColor" d={mdiOpenInNew} />
      </svg>
      <span class="sr-only"> {i18n.t('opens-new-tab')}</span>
    </a>
  </div>
</div>

<style>
  .submit-page {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
  }

  .submit-page h1,
  .submit-page p {
    margin: 0;
  }

  .csv-block {
    margin: 0;
    padding: 0.9rem 1rem;
    border-radius: 0.5rem;
    background: var(--surface-2);
    border: 1px solid var(--border);
    width: 100%;
    overflow-x: auto;
    font-size: 0.9rem;
    line-height: 1.5;
  }

  .submit-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
    align-items: center;
  }
</style>
