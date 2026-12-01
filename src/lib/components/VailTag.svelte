<script lang="ts">
  import { i18n } from '#lib/i18n/index.svelte';
  import { parseVailTag, TIER_INFO } from '#lib/vail';

  interface Props {
    tag: string;
    size?: 'sm' | 'md' | 'lg';
  }

  let { tag, size = 'md' }: Props = $props();

  const parsed = $derived(parseVailTag(tag));
</script>

<code class="vail-tag vail-tag-{size}" role="img" aria-label={i18n.t('tag-aria', { tag })}>
  {#if parsed.pillars.length === 4}
    {#each parsed.pillars as pillar, index}
      {#if index > 0}<span class="vail-colon" aria-hidden="true">:</span>{/if}<span
        class={pillar.valid ? TIER_INFO[pillar.tier].colorClass : 'tier-invalid'}
        aria-hidden="true"
        >{pillar.raw}</span
      >
    {/each}
  {:else}
    <span class="tier-invalid" aria-hidden="true">{tag}</span>
  {/if}
</code>

<style>
  .vail-tag {
    display: inline-block;
    font-family: var(--font-mono);
    font-weight: 600;
    letter-spacing: 0.02em;
    background-color: var(--surface-2);
    border: 1px solid var(--border);
    border-radius: 4px;
    padding: 0.15em 0.45em;
    white-space: nowrap;
  }

  .vail-tag-sm {
    font-size: 0.85rem;
  }

  .vail-tag-md {
    font-size: 1rem;
  }

  .vail-tag-lg {
    font-size: 1.35rem;
    padding: 0.3em 0.65em;
  }

  .vail-colon {
    color: var(--tier-colon);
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

  .tier-invalid {
    color: var(--tier-invalid);
  }
</style>
