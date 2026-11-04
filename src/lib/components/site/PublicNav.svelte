<script lang="ts">
	import { browser } from '$app/environment';
	import { page } from '$app/state';
	import CartIcon from '$lib/components/CartIcon.svelte';

	let {
		user,
		onLogout,
		landNavOverlay = false,
		marketingDockOpen = false
	}: {
		user: unknown;
		onLogout: () => void;
		landNavOverlay?: boolean;
		marketingDockOpen?: boolean;
	} = $props();

	let mobileOpen = $state(false);
	/** On home, switch from glass-on-video to solid header once the user scrolls (readable on white) */
	let solidAfterScroll = $state(false);

	const glassOnVideo = $derived(landNavOverlay && !solidAfterScroll);
	/** Light variant for the glass nav on `/`; default logo when scrolled or on other routes (dark on white) */
	const headerLogoSrc = $derived(
		page.url.pathname === '/' && !solidAfterScroll ? '/inverted.png' : '/logo.png'
	);

	$effect(() => {
		if (!landNavOverlay) {
			solidAfterScroll = false;
			return;
		}
		const onScroll = () => {
			solidAfterScroll = window.scrollY > 72;
		};
		onScroll();
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	});

	// Close the hamburger layer when the layout switches to the full-width tab bar (lg+)
	$effect(() => {
		if (!browser) return;
		const mq = window.matchMedia('(min-width: 1024px)');
		const onMq = () => {
			if (mq.matches) mobileOpen = false;
		};
		mq.addEventListener('change', onMq);
		onMq();
		return () => mq.removeEventListener('change', onMq);
	});

	const primaryLinks = [
		{ href: '/services', label: 'Services' },
		{ href: '/courses', label: 'Training' },
		{ href: '/about', label: 'About' },
		{ href: '/blogs', label: 'Blog' },
		{ href: '/contact', label: 'Contact' }
	];

	const utilityLinks = [
		{ href: '/services', label: 'Executive Protection' },
		{ href: '/services#business-intelligence', label: 'Intel Support' },
		{ href: '/courses', label: 'Course Catalog' }
	];

	function isActive(href: string) {
		return href === '/' ? page.url.pathname === href : page.url.pathname.startsWith(href);
	}

	function closeMobileNav() {
		mobileOpen = false;
	}
</script>

<!-- publicNavRoot: on home, fixed over hero video; `contents` elsewhere keeps the original block layout -->
<div
	class={landNavOverlay
		? `pointer-events-auto fixed top-0 left-0 z-50 w-full ${marketingDockOpen ? 'lg:w-[calc(100%-26rem)]' : ''}`
		: 'contents'}
>
	<div
		class="text-[11px] tracking-[0.14em] uppercase {glassOnVideo
			? 'border-b border-white/10 bg-transparent text-stone-200'
			: 'bg-black text-stone-300'}"
	>
		<div class="site-wrap flex min-h-9 flex-wrap items-center justify-between gap-3">
			<p class="font-semibold text-white">24/7 operations support available</p>
			<div class="flex flex-wrap items-center gap-4">
				<a href="tel:+16153008415" class="hover:text-white">(615) 300-8415</a>
				<a href="mailto:Contact@TNSAPS.com" class="hover:text-white">Contact@TNSAPS.com</a>
				<a href="/contact" class="text-brand-red-bright hover:text-white">Request Quote</a>
			</div>
		</div>
	</div>

	<header
		class="z-40 border-b shadow-[0_8px_30px_rgba(15,23,42,0.06)] {landNavOverlay
			? 'relative'
			: 'sticky top-0 z-50'} {glassOnVideo
			? 'border-white/10 bg-transparent text-white shadow-none'
			: 'border-black/10 bg-white'}"
	>
		<!-- publicNavLgTabBar: on lg+ this row is the first block in the header (flush under the utility bar) -->
		<div
			class="hidden text-white lg:block {glassOnVideo
				? 'border-b border-white/10 bg-transparent'
				: 'bg-brand-black'}"
		>
			<div class="site-wrap flex min-h-13 items-center justify-between gap-6">
				<nav class="flex flex-wrap items-center gap-1 py-2">
					<a
						href="/"
						class={`font-display rounded-md px-4 py-3 text-lg font-bold tracking-[0.07em] uppercase ${
							isActive('/') ? 'bg-white text-black' : 'text-white hover:bg-white/10'
						}`}
					>
						Home
					</a>
					{#each primaryLinks as link}
						<a
							href={link.href}
							class={`font-display rounded-md px-4 py-3 text-lg font-bold tracking-[0.07em] uppercase ${
								isActive(link.href) ? 'bg-white text-black' : 'text-white hover:bg-white/10'
							}`}
						>
							{link.label}
						</a>
					{/each}
				</nav>

				<div
					class="flex flex-wrap items-center gap-4 text-xs font-semibold tracking-[0.13em] text-stone-300 uppercase"
				>
					{#each utilityLinks as link}
						<a href={link.href} class="hover:text-white">{link.label}</a>
					{/each}
				</div>
			</div>
		</div>

		<div class="site-wrap {landNavOverlay && glassOnVideo ? 'border-b border-white/10' : ''}">
			<div class="flex min-h-20 items-center gap-4 py-1">
				<!-- publicNavLogo: headerLogoSrc -->
				<a href="/" class="flex items-center" aria-label="SAPS home">
					<img src={headerLogoSrc} alt="TN SAPS" class="w-64 shrink-0 md:w-96" />
				</a>

				<div class="hidden items-center gap-3 lg:ml-auto lg:flex">
					<CartIcon size="md" className={glassOnVideo ? 'cart-icon-btn--transparent' : ''} />
					{#if !user}
						<a
							href="/auth/login"
							class="inline-flex min-h-10 items-center justify-center rounded-md border px-4 text-sm font-bold tracking-[0.08em] uppercase {glassOnVideo
								? 'border-white/30 bg-transparent text-white hover:bg-white/10'
								: 'btn-secondary'}"
						>
							Login
						</a>
					{:else}
						<a
							href="/studentdashboard"
							class="inline-flex min-h-10 items-center justify-center rounded-md border px-4 text-sm font-bold tracking-[0.08em] uppercase {glassOnVideo
								? 'border-white/30 bg-transparent text-white hover:bg-white/10'
								: 'btn-secondary'}"
						>
							Dashboard
						</a>
					{/if}
					<a href="/contact" class="btn-primary min-h-10 px-4 text-sm">Talk to an Expert</a>
				</div>

				<button
					type="button"
					class="ml-auto inline-flex h-11 w-11 items-center justify-center rounded-md border lg:hidden {glassOnVideo
						? 'border-white/35 text-white'
						: 'border-slate-300 text-slate-900'}"
					aria-label="Toggle navigation"
					onclick={() => (mobileOpen = !mobileOpen)}
				>
					<i class={`fas ${mobileOpen ? 'fa-xmark' : 'fa-bars'} text-lg`}></i>
				</button>
			</div>
		</div>

		{#if mobileOpen}
			<div class="border-t border-slate-200 bg-white lg:hidden">
				<div class="site-wrap grid gap-4 py-4">
					<div class="rounded-lg border border-slate-200 bg-slate-50 p-4">
						<p class="text-xs font-semibold tracking-[0.14em] text-black uppercase">
							Licensed coverage
						</p>
						<p class="mt-2 text-sm text-black">
							TN, AL, and FL with 24/7 response capability and mobile deployment support.
						</p>
					</div>

					<nav class="grid gap-2">
						<a
							href="/"
							class={`font-display rounded-md border px-4 py-3 text-xl font-bold tracking-[0.07em] uppercase ${
								isActive('/')
									? 'border-black bg-black text-white'
									: 'border-slate-200 bg-white text-slate-900'
							}`}
							onclick={closeMobileNav}
						>
							Home
						</a>
						{#each primaryLinks as link}
							<a
								href={link.href}
								class={`font-display rounded-md border px-4 py-3 text-xl font-bold tracking-[0.07em] uppercase ${
									isActive(link.href)
										? 'border-black bg-black text-white'
										: 'border-slate-200 bg-white text-slate-900'
								}`}
								onclick={closeMobileNav}
							>
								{link.label}
							</a>
						{/each}
						{#if user}
							<a
								href="/studentdashboard"
								class="font-display rounded-md border border-slate-200 px-4 py-3 text-xl font-bold tracking-[0.07em] text-slate-900 uppercase"
								onclick={closeMobileNav}
							>
								Student Dashboard
							</a>
						{/if}
					</nav>

					<div class="grid gap-3 sm:grid-cols-2">
						<a href="/contact" class="btn-primary w-full" onclick={closeMobileNav}
							>Talk to an Expert</a
						>
						{#if !user}
							<a href="/auth/login" class="btn-secondary w-full" onclick={closeMobileNav}>Login</a>
						{:else}
							<button type="button" class="btn-secondary w-full" onclick={onLogout}>Logout</button>
						{/if}
					</div>
				</div>
			</div>
		{/if}
	</header>
</div>
