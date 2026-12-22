<script>
	// GlassButton: the site's one button, in liquid glass.
	//
	// It follows the API and the no-WebGL look of GlassButton in Samuel's Liquid Glass UI kit
	// (liquid-glass-design_clone, src/components/liquid-glass/glass-button.tsx): `material` is
	// 'clear' (frosted glass over the page) or 'tinted' (lapis glass for the one main action),
	// `size` is 'md' (44px, Apple's smallest hit target) or 'lg' (52px), `icon` sits at
	// `iconPosition`, and `href` renders the glass on a link, as the kit's `asChild` does.
	// The kit itself is React and draws its refraction in WebGL, so it can't run in SvelteKit;
	// this is its CSS look. The styles live in app.css (.glass-btn) so every page shares them.
	// As in the kit, hover swells the glass and a press grows it and lights it from the point
	// where it was pressed: `press` below puts that point in --gb-lx / --gb-ly.
	//
	//   <GlassButton href="/story/">My story</GlassButton>
	//   <GlassButton material="tinted" href="mailto:...">Email me</GlassButton>
	let {
		href = undefined,
		material = 'clear',
		size = 'md',
		icon = undefined,
		iconPosition = 'end',
		type = 'button',
		class: extra = '',
		children,
		...rest
	} = $props();

	const cls = $derived(`glass-btn glass-btn--${material} glass-btn--${size} ${extra}`.trim());

	function press(e) {
		const el = e.currentTarget;
		const r = el.getBoundingClientRect();
		el.style.setProperty('--gb-lx', `${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}%`);
		el.style.setProperty('--gb-ly', `${(((e.clientY - r.top) / r.height) * 100).toFixed(1)}%`);
		el.classList.add('is-pressed');
		const up = () => {
			el.classList.remove('is-pressed');
			removeEventListener('pointerup', up);
			removeEventListener('pointercancel', up);
		};
		addEventListener('pointerup', up);
		addEventListener('pointercancel', up);
		rest.onpointerdown?.(e);
	}
</script>

{#snippet inner()}
	{#if icon && iconPosition === 'start'}<span class="glass-btn__icon">{@render icon()}</span>{/if}
	<span class="glass-btn__label">{@render children?.()}</span>
	{#if icon && iconPosition === 'end'}<span class="glass-btn__icon">{@render icon()}</span>{/if}
{/snippet}

{#if href != null}
	<!-- A link that opens a new tab never gets a handle on this page (rel noopener noreferrer). -->
	<a {href} class={cls} rel={rest.target === '_blank' ? 'noopener noreferrer' : undefined} {...rest} onpointerdown={press}>{@render inner()}</a>
{:else}
	<button {type} class={cls} {...rest} onpointerdown={press}>{@render inner()}</button>
{/if}
