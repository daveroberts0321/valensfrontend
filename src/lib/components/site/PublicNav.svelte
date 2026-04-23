<script lang="ts">
	import { page } from '$app/state';
	import CartIcon from '$lib/components/CartIcon.svelte';

	let { user, onLogout }: { user: unknown; onLogout: () => void } = $props();

	let mobileOpen = $state(false);

	const primaryLinks = [
		{ href: '/services', label: 'Services' },
		{ href: '/courses', label: 'Training' },
		{ href: '/about', label: 'About' },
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

<div class="bg-black text-[11px] tracking-[0.14em] text-stone-300 uppercase">
	<div class="site-wrap flex min-h-9 flex-wrap items-center justify-between gap-3">
		<p class="font-semibold text-white">24/7 operations support available</p>
		<div class="flex flex-wrap items-center gap-4">
			<a href="tel:+16155606631" class="hover:text-white">+1 (615) 560-6631</a>
			<a href="mailto:Contact@TNSAPS.com" class="hover:text-white">Contact@TNSAPS.com</a>
			<a href="/contact" class="text-brand-red-bright hover:text-white">Request Quote</a>
		</div>
	</div>
</div>

<header
	class="sticky top-0 z-50 border-b border-black/10 bg-white shadow-[0_8px_30px_rgba(15,23,42,0.06)]"
>
	<div class="site-wrap">
		<div class="flex min-h-20 items-center gap-4 py-3">
			<a href="/" class="flex items-center gap-3" aria-label="TNSAPS home">
				<img src="/logo.png" alt="TN SAPS" class="w-16 shrink-0 md:w-20" />
				<div class="min-w-0">
					<p class="text-[11px] font-semibold tracking-[0.18em] text-slate-500 uppercase">
						Squadron Augmented Protection Services
					</p>
					<p class="font-display text-3xl leading-none font-bold text-black uppercase md:text-4xl">
						TNSAPS
					</p>
				</div>
			</a>

			<div class="hidden flex-1 items-center gap-3 lg:flex">
				<div class="flex-1 rounded-md border border-slate-200 bg-slate-50 px-4 py-3">
					<p class="text-xs font-semibold tracking-[0.14em] text-slate-500 uppercase">
						Licensed in Tennessee, Alabama, and Florida
					</p>
					<p class="mt-1 text-sm text-slate-700">
						Protective operations, event staffing, estate security, and accredited training.
					</p>
				</div>
				<CartIcon size="md" />
				{#if !user}
					<a href="/auth/login" class="btn-secondary min-h-10 px-4 text-sm">Login</a>
				{:else}
					<a href="/studentdashboard" class="btn-secondary min-h-10 px-4 text-sm">Dashboard</a>
				{/if}
				<a href="/contact" class="btn-primary min-h-10 px-4 text-sm">Talk to an Expert</a>
			</div>

			<button
				type="button"
				class="ml-auto inline-flex h-11 w-11 items-center justify-center rounded-md border border-slate-300 text-slate-900 lg:hidden"
				aria-label="Toggle navigation"
				onclick={() => (mobileOpen = !mobileOpen)}
			>
				<i class={`fas ${mobileOpen ? 'fa-xmark' : 'fa-bars'} text-lg`}></i>
			</button>
		</div>
	</div>

	<div class="bg-brand-black hidden text-white lg:block">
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

	{#if mobileOpen}
		<div class="border-t border-slate-200 bg-white lg:hidden">
			<div class="site-wrap grid gap-4 py-4">
				<div class="rounded-lg border border-slate-200 bg-slate-50 p-4">
					<p class="text-xs font-semibold tracking-[0.14em] text-slate-500 uppercase">
						Licensed coverage
					</p>
					<p class="mt-2 text-sm text-slate-700">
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
