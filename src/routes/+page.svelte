<script lang="ts">
  import { onMount } from 'svelte';
  import { asset, resolve } from '$app/paths';
  import VailTag from '#lib/components/VailTag.svelte';
  import { OTHER_EXAMPLES, randomVailTag } from '#lib/vail';

  let exampleTag = $state<string | null>(null);
  let exampleHref = $state<string | null>(null);

  function pick<T>(arr: readonly T[]): T {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function randomExampleHref(tag: string): string {
    const kind = pick(['g', 's', 't', 'o'] as const);
    if (kind === 'o') {
      const label = pick(OTHER_EXAMPLES).replace(/\s+/g, '+');
      return `${resolve('/o')}#${label}=${tag}`;
    }
    return `${resolve(`/${kind}`)}#${tag}`;
  }

  onMount(() => {
    const tag = randomVailTag();
    exampleTag = tag;
    exampleHref = randomExampleHref(tag);
  });
</script>

<svelte:head>
  <title>VAIL - Vision · Audio · Input · Language</title>
  <meta
    name="description"
    content="VAIL is a compact, human-readable accessibility tag for software, games, and interactive things."
  />
</svelte:head>

<div class="page">
  <section class="hero">
    <h1 class="hero-title">
      <img class="hero-logo" src={asset('logo.svg')} alt="VAIL" />
    </h1>
    <p class="subtitle">Vision · Audio · Input · Language</p>
    <p class="lead">
      A compact accessibility tag for games, software, and interactive things. A VAIL tag tells you
      upfront what something expects from your sight, hearing, motor input, and language
      understanding.
    </p>
    <div class="hero-actions">
      <a class="btn" href={resolve('/quiz')}>Create a VAIL Tag</a>
      <span class="muted">Example:</span>
      {#if exampleTag && exampleHref}
        <a href={exampleHref} aria-label={`Inspect example VAIL tag ${exampleTag}`}>
          <VailTag tag={exampleTag} size="lg" />
        </a>
      {/if}
    </div>
  </section>

  <section class="section">
    <h2>Demands</h2>
    <div class="pillar-grid">
      <div class="card">
        <h3>Vision</h3>
        <p class="muted">Visual perception needed, from blind-playable to high visual clutter.</p>
      </div>
      <div class="card">
        <h3>Audio</h3>
        <p class="muted">Hearing needed, from silent-friendly to rhythm or sound-hunting cues.</p>
      </div>
      <div class="card">
        <h3>Input</h3>
        <p class="muted">Motor and timing demand plus supported hardware.</p>
      </div>
      <div class="card">
        <h3>Language</h3>
        <p class="muted">Reading load and localization support.</p>
      </div>
    </div>
  </section>

  <section class="section">
    <h2>Scale</h2>
    <div class="tier-list">
      <div class="card tier-item">
        <span class="tier-badge tier-0">0</span>
        <div>
          <strong>Unnecessary</strong>
          <p class="muted">Not needed for the full experience; nothing is lost without it (e.g. <code>A0</code> silent or fully captioned, <code>L0</code> wordless).</p>
        </div>
      </div>
      <div class="card tier-item">
        <span class="tier-badge tier-1">1</span>
        <div>
          <strong>Optional</strong>
          <p class="muted">Adds meaning, atmosphere, or gamefeel, but fully usable without it (e.g. music in <code>A1</code>, visuals in <code>V1</code>).</p>
        </div>
      </div>
      <div class="card tier-item">
        <span class="tier-badge tier-low">-</span>
        <div>
          <strong>Low</strong>
          <p class="muted">Minimal demand: large UI, relaxed pacing, or short basic labels.</p>
        </div>
      </div>
      <div class="card tier-item">
        <span class="tier-badge tier-std">∅</span>
        <div>
          <strong>Standard</strong>
          <p class="muted">Typical baseline expectations for everyday software or games.</p>
        </div>
      </div>
      <div class="card tier-item">
        <span class="tier-badge tier-heavy">!</span>
        <div>
          <strong>Heavy</strong>
          <p class="muted">Strict demand: tight timers, audio-mandatory cues, tiny UI, or dense prose.</p>
        </div>
      </div>
      <div class="card tier-item tier-item-assisted">
        <span class="tier-badge tier-assisted">*</span>
        <div>
          <strong>Assisted</strong>
          <p class="muted">Append to any when accessibility accommodations or customization options exist.</p>
        </div>
      </div>
    </div>
  </section>

  <section class="section two-col">
    <div class="card">
      <h3>Input Device Codes (<code>I</code>)</h3>
      <p class="muted device-note">
        Adjacency = AND (<code>mk</code>), slash = OR (<code>m/t</code>).
      </p>
      <div class="device-grid">
        <span class="device-item"><code>m</code><span>Mouse</span></span>
        <span class="device-item"><code>k</code><span>Keyboard</span></span>
        <span class="device-item"><code>t</code><span>Touch</span></span>
        <span class="device-item"><code>p</code><span>Pen</span></span>
        <span class="device-item"><code>g</code><span>Gamepad</span></span>
        <span class="device-item"><code>w</code><span>Wheel</span></span>
        <span class="device-item"><code>n</code><span>Motion</span></span>
        <span class="device-item"><code>b</code><span>Body</span></span>
        <span class="device-item"><code>c</code><span>Camera</span></span>
        <span class="device-item"><code>v</code><span>Voice</span></span>
        <span class="device-item"><code>s</code><span>Switch</span></span>
        <span class="device-item"><code>o</code><span>Other</span></span>
      </div>
    </div>

    <div class="card">
      <h3>Language Codes (<code>L</code>)</h3>
      <p class="muted device-note">
        Lowercase ISO 639-1 codes follow the <code>L</code> tier.
      </p>
      <div class="lang-list">
        <span class="device-item"><code>0</code><span>Language-free (no code)</span></span>
        <span class="device-item"><code>1–3</code><span>Codes joined by <code>/</code> (e.g. <code>Len/de</code>)</span></span>
        <span class="device-item"><code>4+</code><span>Total count in parens (e.g. <code>L(12)</code>)</span></span>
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

  .hero-logo {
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
    color: #d1d5db;
  }

  .hero-actions {
    display: flex;
    align-items: center;
    gap: 0.9rem;
    flex-wrap: wrap;
    margin-top: 0.5rem;
    min-height: 2.6rem;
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
    font-family: 'Geist Mono Variable', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    font-weight: 700;
    font-size: 1.25rem;
    width: 2rem;
    text-align: center;
    flex-shrink: 0;
  }

  .tier-0 {
    color: #22c55e;
  }

  .tier-1 {
    color: #a3e635;
  }

  .tier-low {
    color: #facc15;
  }

  .tier-std {
    color: #fb923c;
  }

  .tier-heavy {
    color: #f87171;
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
