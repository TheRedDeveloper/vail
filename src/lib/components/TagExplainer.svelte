<script lang="ts">
  import { onMount } from 'svelte';
  import { resolve } from '$app/paths';
  import { describePillar, OTHER_EXAMPLES, parseVailTag, randomVailTag, TIER_INFO } from '#lib/vail';
  import VailTag from './VailTag.svelte';

  interface Props {
    tag: string;
    categoryLabel: string;
    categorySlug: 'g' | 's' | 't' | 'o';
    wasRejected?: boolean;
    ready?: boolean;
  }

  let { tag, categoryLabel, categorySlug, wasRejected = false, ready = false }: Props = $props();

  const parsed = $derived(parseVailTag(tag));
  let exampleTag = $state<string | null>(null);
  let exampleOtherSlug = $state('board+game');

  onMount(() => {
    exampleTag = randomVailTag();
    const label = OTHER_EXAMPLES[Math.floor(Math.random() * OTHER_EXAMPLES.length)];
    exampleOtherSlug = label.replace(/\s+/g, '+');
  });

  const exampleHref = $derived.by(() => {
    if (!exampleTag) return '#';
    if (categorySlug === 'o') return `${resolve('/o')}#${exampleOtherSlug}=${exampleTag}`;
    return `${resolve(`/${categorySlug}`)}#${exampleTag}`;
  });
</script>

{#if ready}
  <section class="explainer">
    <div class="explainer-header">
      {#if tag}
        <div class="tag-display">
          <VailTag {tag} size="lg" />
        </div>
      {:else}
        <h1>No VAIL tag provided</h1>
        {#if categorySlug === 'o'}
          <p class="muted">
            Put the type of thing first (using <code>+</code> between words), then <code>=</code>,
            then the VAIL tag after the <code>#</code>.
          </p>
        {:else}
          <p class="muted">
            Put the VAIL tag after the <code>#</code> in the URL.
          </p>
        {/if}
        {#if exampleTag}
          <div class="example-row">
            <span class="muted">Example:</span>
            <a href={exampleHref}>
              <VailTag tag={exampleTag} size="md" />
            </a>
          </div>
        {/if}
      {/if}

      {#if wasRejected}
        <p class="notice">
          Custom product label was replaced with "{categoryLabel}" because only plain, safe words
          are shown.
        </p>
      {/if}
    </div>

    {#if tag}
      {#if !parsed.valid}
        <div class="card error-card">
          <h2>Invalid VAIL Tag</h2>
          <p>{parsed.error}</p>
          <p class="muted">
            Expected format: <code>V[tier][*]:A[tier][*]:I[tier][*][methods]:L[tier][*][langs]</code>
          </p>
          <p>
            <a href={resolve('/')}>Read the VAIL overview</a>
          </p>
        </div>
      {:else}
        <div class="pillar-list">
          {#each parsed.pillars as pillar}
            {@const info = describePillar(pillar, categoryLabel)}
            {@const tierMeta = TIER_INFO[pillar.tier]}
            <article class="card pillar-card">
              <div class="pillar-top">
                <h2>
                  <span class="pillar-code {tierMeta.colorClass}">{pillar.raw}</span>
                  <span class="pillar-name">{info.title}</span>
                </h2>
                <span class="tier-badge {tierMeta.colorClass}">{info.tierLabel}</span>
              </div>
              <p>{info.demandText}</p>
              {#if info.assistedText}
                <p class="detail">{info.assistedText}</p>
              {/if}
              {#if info.extraText}
                <p class="detail">{info.extraText}</p>
              {/if}
            </article>
          {/each}
        </div>
      {/if}
    {/if}
  </section>
{/if}

<style>
  .explainer {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  }

  .explainer-header {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .explainer-header h1,
  .explainer-header p {
    margin: 0;
  }

  .example-row {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    flex-wrap: wrap;
    margin-top: 0.25rem;
  }

  .tag-display {
    margin: 0;
  }

  .notice {
    margin: 0;
    padding: 0.65rem 0.9rem;
    background-color: #161920;
    border: 1px solid #374151;
    border-radius: 6px;
    color: #d1d5db;
    font-size: 0.9rem;
  }

  .pillar-list {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .pillar-card {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .pillar-top {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 0.75rem;
    flex-wrap: wrap;
  }

  .pillar-top h2 {
    margin: 0;
    font-size: 1.08rem;
    display: flex;
    align-items: baseline;
    gap: 0.55rem;
  }

  .pillar-code {
    font-family: 'Geist Mono Variable', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    font-weight: 700;
  }

  .pillar-name {
    color: #f3f4f6;
  }

  .tier-badge {
    font-size: 0.85rem;
    font-weight: 600;
  }

  .pillar-card p {
    margin: 0;
    line-height: 1.5;
    color: #d1d5db;
  }

  .detail {
    font-size: 0.92rem;
    color: var(--muted);
    border-top: 1px solid var(--border);
    padding-top: 0.5rem;
  }

  .error-card {
    border-color: #7f1d1d;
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
</style>
