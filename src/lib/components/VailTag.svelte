<script lang="ts">
  import { i18n } from '#lib/i18n/index.svelte';
  import { parseVailTag, TIER_INFO } from '#lib/vail';

  interface Props {
    tag: string;
    size?: 'sm' | 'md' | 'lg';
    highlightTokens?: string[];
  }

  let { tag, size = 'md', highlightTokens = [] }: Props = $props();

  const trimmedTag = $derived(tag.trim());
  const parsed = $derived(parseVailTag(tag));

  const tagMask = $derived.by(() => {
    const mask = new Array<boolean>(trimmedTag.length).fill(false);
    const clean = highlightTokens.map((t) => t.trim().toLowerCase()).filter(Boolean);
    if (clean.length === 0) return mask;

    const lower = trimmedTag.toLowerCase();
    for (const token of clean) {
      let idx = lower.indexOf(token);
      while (idx !== -1) {
        for (let i = idx; i < idx + token.length; i++) {
          mask[i] = true;
        }
        idx = lower.indexOf(token, idx + 1);
      }
    }
    return mask;
  });

  function segmentsForSlice(
    text: string,
    startOffset: number,
    mask: boolean[]
  ): Array<{ text: string; hit: boolean }> {
    if (text.length === 0) return [];
    const segments: Array<{ text: string; hit: boolean }> = [];
    let segStart = 0;
    let currentHit = Boolean(mask[startOffset]);
    for (let i = 1; i <= text.length; i++) {
      const nextHit = i < text.length ? Boolean(mask[startOffset + i]) : currentHit;
      if (i === text.length || nextHit !== currentHit) {
        segments.push({ text: text.slice(segStart, i), hit: currentHit });
        segStart = i;
        currentHit = nextHit;
      }
    }
    return segments;
  }

  const pillarSlices = $derived.by(() => {
    let offset = 0;
    return parsed.pillars.map((pillar, index) => {
      const colonOffset = index > 0 ? offset++ : -1;
      const textOffset = offset;
      offset += pillar.raw.length;
      return { pillar, colonOffset, textOffset };
    });
  });
</script>

<code class="vail-tag vail-tag-{size}" role="img" aria-label={i18n.t('tag-aria', { tag })}>
  {#if parsed.pillars.length === 4}
    {#each pillarSlices as { pillar, colonOffset, textOffset }}
      {#if colonOffset >= 0}<span class="vail-colon" aria-hidden="true"
          >{#if tagMask[colonOffset]}<mark class="tag-mark">:</mark>{:else}:{/if}</span
        >{/if}<span
        class={pillar.valid ? TIER_INFO[pillar.tier].colorClass : 'tier-invalid'}
        aria-hidden="true"
        >{#each segmentsForSlice(pillar.raw, textOffset, tagMask) as seg}{#if seg.hit}<mark
              class="tag-mark">{seg.text}</mark
            >{:else}{seg.text}{/if}{/each}</span
      >
    {/each}
  {:else}
    <span class="tier-invalid" aria-hidden="true"
      >{#each segmentsForSlice(trimmedTag, 0, tagMask) as seg}{#if seg.hit}<mark class="tag-mark"
            >{seg.text}</mark
          >{:else}{seg.text}{/if}{/each}</span
    >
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

  .tag-mark {
    background-color: var(--mark-bg);
    color: inherit;
    border-radius: 2px;
    padding: 0 1px;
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
