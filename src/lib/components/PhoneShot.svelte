<script>
	// Inside a <picture>: the phone copies of a vector screen (scripts/phone-pictures.mjs).
	// A phone would redraw the big vector each time it scrolls into view; the picture is instant.
	let { phone = undefined, dark = undefined } = $props();
</script>

{#if dark}<source media="(max-width: 700px) and (prefers-color-scheme: dark)" type="image/webp" srcset={dark} />{/if}
{#if phone}<source media="(max-width: 700px)" type="image/webp" srcset={phone} />{/if}
