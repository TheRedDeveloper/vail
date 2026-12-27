<script lang="ts">
  import { onMount } from 'svelte';
  import { resolve } from '$app/paths';
  import RichText from '#lib/components/RichText.svelte';
  import VailLogo from '#lib/components/VailLogo.svelte';
  import VailTag from '#lib/components/VailTag.svelte';
  import { i18n } from '#lib/i18n/index.svelte';
  import { CATEGORY_SLUGS, randomVailTag } from '#lib/vail';

  let exampleTag = $state<string | null>(null);
  let exampleHref = $state<string | null>(null);

  function pick<T>(arr: readonly T[]): T {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function randomExampleHref(tag: string): string {
    const kind = pick(CATEGORY_SLUGS);
    return `${resolve('/[[lang=locale]]/[category=category]', { lang: i18n.locale, category: kind })}#${tag}`;
  }

  onMount(() => {
    const tag = randomVailTag();
    exampleTag = tag;
    exampleHref = randomExampleHref(tag);
  });

  const deviceKeys = [
    ['m', 'device-m'],
    ['k', 'device-k'],
    ['t', 'device-t'],
    ['p', 'device-p'],
    ['g', 'device-g'],
    ['w', 'device-w'],
    ['n', 'device-n'],
    ['b', 'device-b'],
    ['c', 'device-c'],
    ['v', 'device-v'],
    ['s', 'device-s'],
    ['o', 'device-o']
  ] as const;
</script>

<svelte:head>
  <title>VAIL - Vision · Audio · Input · Language</title>
  <meta name="description" content={i18n.t('site-description')} />
  <meta property="og:title" content="VAIL - Vision · Audio · Input · Language" />
  <meta property="og:description" content={i18n.t('site-description')} />
  <meta name="twitter:title" content="VAIL - Vision · Audio · Input · Language" />
  <meta name="twitter:description" content={i18n.t('site-description')} />
  {@html `<script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'VAIL',
    url: 'https://vail.cc.cd/',
    description: 'VAIL is a short, easy-to-read accessibility tag for games, software, and interactive things.'
  })}<\/script>`}
</svelte:head>

<div class="page">
  <section class="hero">
    <h1 class="hero-title">
      <VailLogo class="hero-logo" />
    </h1>
    <p class="subtitle">Vision · Audio · Input · Language</p>
    <p class="lead">{i18n.t('home-lead')}</p>
    <div class="hero-actions">
      <span class="muted">{i18n.t('home-example')}</span>
      {#if exampleTag && exampleHref}
        <a href={exampleHref} aria-label={i18n.t('home-example-aria', { tag: exampleTag })}>
          <VailTag tag={exampleTag} size="lg" />
        </a>
        <span class="muted example-hint">({i18n.t('home-example-hint')} <a href={resolve('/[[lang=locale]]/browse', { lang: i18n.locale })}>{i18n.t('home-browse-tags')}</a> <span aria-hidden="true">/</span> <a href={resolve('/[[lang=locale]]/quiz', { lang: i18n.locale })}>{i18n.t('home-create-own')}</a>)</span>
      {/if}
    </div>
  </section>

  <section class="section">
    <h2>{i18n.t('home-demands')}</h2>
    <div class="pillar-grid">
      <div class="card">
        <h3>{i18n.t('pillar-vision')} (<code>V</code>)</h3>
        <p class="muted">{i18n.t('pillar-vision-desc')}</p>
      </div>
      <div class="card">
        <h3>{i18n.t('pillar-audio')} (<code>A</code>)</h3>
        <p class="muted">{i18n.t('pillar-audio-desc')}</p>
      </div>
      <div class="card">
        <h3>{i18n.t('pillar-input')} (<code>I</code>)</h3>
        <p class="muted">{i18n.t('pillar-input-desc')}</p>
      </div>
      <div class="card">
        <h3>{i18n.t('pillar-language')} (<code>L</code>)</h3>
        <p class="muted">{i18n.t('pillar-language-desc')}</p>
      </div>
    </div>
  </section>

  <section class="section">
    <h2>{i18n.t('home-scale')}</h2>
    <div class="tier-list">
      <div class="card tier-item">
        <span class="tier-badge tier-0" aria-hidden="true">0</span>
        <div>
          <strong><span class="sr-only">{i18n.t('tier-0-symbol-sr')} </span>{i18n.t('tier-0-label')}</strong>
          <p class="muted"><RichText text={i18n.t('tier-0-desc')} /></p>
        </div>
      </div>
      <div class="card tier-item">
        <span class="tier-badge tier-1" aria-hidden="true">1</span>
        <div>
          <strong><span class="sr-only">{i18n.t('tier-1-symbol-sr')} </span>{i18n.t('tier-1-label')}</strong>
          <p class="muted"><RichText text={i18n.t('tier-1-desc')} /></p>
        </div>
      </div>
      <div class="card tier-item">
        <span class="tier-badge tier-low" aria-hidden="true">-</span>
        <div>
          <strong><span class="sr-only">{i18n.t('tier-low-symbol-sr')} </span>{i18n.t('tier-low-label')}</strong>
          <p class="muted"><RichText text={i18n.t('tier-low-desc')} /></p>
        </div>
      </div>
      <div class="card tier-item">
        <span class="tier-badge tier-std" aria-hidden="true">∅</span>
        <div>
          <strong><span class="sr-only">{i18n.t('tier-std-symbol-sr')} </span>{i18n.t('tier-std-label')}</strong>
          <p class="muted"><RichText text={i18n.t('tier-std-desc')} /></p>
        </div>
      </div>
      <div class="card tier-item">
        <span class="tier-badge tier-heavy" aria-hidden="true">!</span>
        <div>
          <strong><span class="sr-only">{i18n.t('tier-heavy-symbol-sr')} </span>{i18n.t('tier-heavy-label')}</strong>
          <p class="muted"><RichText text={i18n.t('tier-heavy-desc')} /></p>
        </div>
      </div>
      <div class="card tier-item tier-item-assisted">
        <span class="tier-badge tier-assisted" aria-hidden="true">*</span>
        <div>
          <strong><span class="sr-only">{i18n.t('tier-assisted-symbol-sr')} </span>{i18n.t('tier-assisted-label')}</strong>
          <p class="muted"><RichText text={i18n.t('tier-assisted-desc')} /></p>
        </div>
      </div>
    </div>
  </section>

  <section class="section two-col">
    <div class="card">
      <h3>{i18n.t('home-devices-title')} (<code>I</code>)</h3>
      <p class="muted device-note"><RichText text={i18n.t('home-devices-note')} /></p>
      <div class="device-grid">
        {#each deviceKeys as [code, key]}
          <span class="device-item"><code>{code}</code><span>{i18n.t(key)}</span></span>
        {/each}
      </div>
    </div>

    <div class="card">
      <h3>{i18n.t('home-lang-codes-title')} (<code>L</code>)</h3>
      <p class="muted device-note"><RichText text={i18n.t('home-lang-codes-note')} /></p>
      <div class="lang-list">
        <span class="device-item"><code>0</code><span><RichText text={i18n.t('home-lang-code-0')} /></span></span>
        <span class="device-item"><code>1–3</code><span><RichText text={i18n.t('home-lang-code-1-3')} /></span></span>
        <span class="device-item"><code>4+</code><span><RichText text={i18n.t('home-lang-code-4-plus')} /></span></span>
      </div>
    </div>
  </section>
</div>

<style>
  .page {
    display: flex;
    flex-direction: column;
    gap: 2.25rem;
  }

  .hero {
    display: flex;
    flex-direction: column;
    gap: 0.65rem;
  }

  .hero-title {
    margin: 0;
    line-height: 1;
  }

  :global(.hero-logo) {
    height: 52px;
    width: auto;
    display: block;
  }

  .subtitle {
    margin: 0;
    font-size: 1rem;
    color: var(--muted);
  }

  .lead {
    margin: 0.25rem 0 0;
    font-size: 1.05rem;
    color: var(--text-soft);
  }

  .hero-actions {
    display: flex;
    align-items: center;
    gap: 0.9rem;
    flex-wrap: wrap;
    margin-top: 0.5rem;
    min-height: 2.6rem;
  }

  .example-hint {
    font-size: 0.9rem;
  }

  .section {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .section h2 {
    margin: 0;
    font-size: 1.25rem;
  }

  .pillar-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
    gap: 0.85rem;
  }

  .pillar-grid h3,
  .two-col h3 {
    margin: 0 0 0.4rem;
    font-size: 1.05rem;
  }

  .pillar-grid p,
  .two-col p {
    margin: 0;
    font-size: 0.92rem;
  }

  .tier-list {
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
  }

  .tier-item {
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: 0.8rem 1rem;
  }

  .tier-item p {
    margin: 0.15rem 0 0;
    font-size: 0.9rem;
  }

  .tier-badge {
    font-family: var(--font-mono);
    font-weight: 700;
    font-size: 1.25rem;
    width: 2rem;
    text-align: center;
    flex-shrink: 0;
  }

  .tier-0 {
    color: var(--tier-0);
  }

  .tier-1 {
    color: var(--tier-1);
  }

  .tier-low {
    color: var(--tier-low);
  }

  .tier-std {
    color: var(--tier-std);
  }

  .tier-heavy {
    color: var(--tier-heavy);
  }

  .tier-item-assisted {
    margin-top: 0.55rem;
    padding: 0.65rem 1rem;
    font-size: 0.92rem;
  }

  .tier-item-assisted p {
    font-size: 0.85rem;
  }

  .tier-assisted {
    color: var(--text);
    font-size: 1.15rem;
  }

  .two-col {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 0.85rem;
  }

  .device-note {
    margin-bottom: 0.65rem !important;
  }

  .device-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 0.5rem 0.75rem;
    font-size: 0.88rem;
    color: var(--muted);
  }

  @media (max-width: 560px) {
    .device-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  .lang-list {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    font-size: 0.92rem;
    color: var(--muted);
  }

  .device-item {
    display: flex;
    align-items: baseline;
    gap: 0.55rem;
  }

  .device-item code {
    color: var(--text);
    min-width: 1rem;
  }

  .lang-list .device-item > code {
    min-width: 2.1rem;
  }
</style>
