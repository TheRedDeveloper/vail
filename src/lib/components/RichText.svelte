<script lang="ts">
  interface Props {
    text: string;
  }

  let { text }: Props = $props();

  const segments = $derived.by(() => {
    const parts: Array<{ value: string; code: boolean }> = [];
    const regex = /`([^`]+)`/g;
    let lastIndex = 0;
    let match: RegExpExecArray | null;

    while ((match = regex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        parts.push({ value: text.slice(lastIndex, match.index), code: false });
      }
      parts.push({ value: match[1], code: true });
      lastIndex = regex.lastIndex;
    }

    if (lastIndex < text.length) {
      parts.push({ value: text.slice(lastIndex), code: false });
    }

    return parts;
  });
</script>

{#each segments as seg}
  {#if seg.code}<code>{seg.value}</code>{:else}{seg.value}{/if}
{/each}
