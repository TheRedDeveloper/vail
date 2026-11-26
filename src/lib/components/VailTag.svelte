<script lang="ts">
  import { parseVailTag, TIER_INFO } from '#lib/vail';

  interface Props {
    tag: string;
    size?: 'sm' | 'md' | 'lg';
  }

  let { tag, size = 'md' }: Props = $props();

  const parsed = $derived(parseVailTag(tag));
</script>

<code class="vail-tag vail-tag-{size}" aria-label={`VAIL tag ${tag}`}>
  {#if parsed.pillars.length === 4}
    {#each parsed.pillars as pillar, index}
      {#if index > 0}<span class="vail-colon">:</span>{/if}<span
        class={pillar.valid ? TIER_INFO[pillar.tier].colorClass : 'tier-invalid'}
        >{pillar.raw}</span
      >
    {/each}
  {:else}
    <span class="tier-invalid">{tag}</span>
  {/if}
</code>

<style>
  .vail-tag {
    display: inline-block;
    font-family: 'Geist Mono Variable', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', monospace;
    font-weight: 600;
    letter-spacing: 0.02em;
    background-color: #111318;
    border: 1px solid #262b36;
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
    color: #ffffff;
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

  .tier-invalid {
    color: #9ca3af;
  }
</style>
