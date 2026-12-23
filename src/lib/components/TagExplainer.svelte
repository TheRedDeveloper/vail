<script lang="ts">
  import { onMount } from 'svelte';
  import { resolve } from '$app/paths';
  import { i18n } from '#lib/i18n/index.svelte';
  import {
    CATEGORY_SLUGS,
    describePillar,
    parseVailTag,
    randomVailTag,
    TIER_INFO,
    type CategorySlug
  } from '#lib/vail';
  import RichText from './RichText.svelte';
  import VailTag from './VailTag.svelte';

  interface Props {
    tag: string;
    categoryLabel: string;
    categorySlug: CategorySlug;
    ready?: boolean;
    center?: boolean;
  }

  let { tag, categoryLabel, categorySlug, ready = false, center = false }: Props = $props();

  const parsed = $derived.by(() => {
    void i18n.locale;
    return parseVailTag(tag);
  });
  let exampleTag = $state<string | null>(null);

  onMount(() => {
    exampleTag = randomVailTag();
  });

  const exampleHref = $derived.by(() => {
    if (!exampleTag) return '#';
    const slug = CATEGORY_SLUGS.includes(categorySlug) ? categorySlug : 't';
    return `${resolve('/[[lang=locale]]/[category=category]', { lang: i18n.locale, category: slug })}#${exampleTag}`;
  });
</script>

{#if ready}
  <section class="explainer">
    <div class="explainer-header" class:centered={center}>
      {#if tag}
        <div class="tag-display">
          <VailTag {tag} size="lg" />
        </div>
      {:else}
        <h1>{i18n.t('explainer-no-tag')}</h1>
        <p class="muted"><RichText text={i18n.t('explainer-hint-default')} /></p>
        {#if exampleTag}
          <div class="example-row">
            <span class="muted">{i18n.t('home-example')}</span>
            <a href={exampleHref} aria-label={i18n.t('home-example-aria', { tag: exampleTag })}>
              <VailTag tag={exampleTag} size="md" />
            </a>
          </div>
        {/if}
      {/if}
    </div>

    {#if tag}
      {#if !parsed.valid}
        <div class="card error-card" role="alert">
          <h2>{i18n.t('explainer-invalid-title')}</h2>
          <p>{parsed.error}</p>
          <p class="muted">
            <code>{i18n.t('explainer-expected-format')}</code>
          </p>
          <p>
            <a href={resolve('/[[lang=locale]]', { lang: i18n.locale })}>{i18n.t('explainer-read-overview')}</a>
          </p>
        </div>
      {:else}
        <div class="pillar-list">
          {#each parsed.pillars as pillar}
            {@const _loc = i18n.locale}
            {@const info = describePillar(pillar, categoryLabel, categorySlug)}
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

  .explainer-header.centered {
    align-items: center;
    text-align: center;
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
    font-family: var(--font-mono);
    font-weight: 700;
  }

  .pillar-name {
    color: var(--text-strong);
  }

  .tier-badge {
    font-size: 0.85rem;
    font-weight: 600;
  }

  .pillar-card p {
    margin: 0;
    line-height: 1.5;
    color: var(--text-soft);
  }

  .detail {
    font-size: 0.92rem;
    color: var(--muted);
    border-top: 1px solid var(--border);
    padding-top: 0.5rem;
  }

  .error-card {
    border-color: var(--error-border);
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
</style>
