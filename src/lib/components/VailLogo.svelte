<script lang="ts">
  interface Props {
    class?: string;
    decorative?: boolean;
  }

  let { class: className = '', decorative = false }: Props = $props();
</script>

<svg
  class={className}
  viewBox="0 0 385 179"
  fill="none"
  xmlns="http://www.w3.org/2000/svg"
  role={decorative ? undefined : 'img'}
  aria-label={decorative ? undefined : 'VAIL'}
  aria-hidden={decorative ? 'true' : undefined}
>
  <path d="M299.25 10H353.5L324 147.75H374.75L370.5 169H265.5L299.25 10Z" fill="#EC4899" />
  <path d="M255.5 169H201.5L235.25 10H289.5L255.5 169Z" fill="#B84EF5" />
  <path d="M70.5 117.75L152.5 10H191.5L73.4277 169H19.25L10 10H62L70.5 117.75Z" fill="var(--logo-v)" />
  <path
    d="M152.5 10H191.5H225.197L191.5 169H137.928L146.428 129.25H102.95L73.4277 169H31.5L152.5 10ZM150.678 111H116.5L163.28 48L150.678 111Z"
    fill-rule="evenodd"
    clip-rule="evenodd"
    fill="#8B5CF6"
  />
  <path
    d="M70.5 117.75L152.5 10H191.5L73.4277 169H19.25L10 10H62L70.5 117.75Z"
    fill="var(--logo-v)"
    fill-opacity="0.5"
  />
</svg>
