<script lang="ts">
	import { page } from '$app/state';
	let mobileOpen = $state(false);
	const links = [
		{ href: '/services#legal-consultation', label: 'Legal Consultation' },
		{ href: '/services#training', label: 'Training' },
		{ href: '/services#risk-assessment', label: 'Risk Assessment' },
		{ href: '/services#physical-security', label: 'Physical Security' }
	];
</script>

<div class="bg-brand-black text-white">
	<div class="border-b border-white/10 text-[11px] font-semibold tracking-[0.16em] text-brand-silver uppercase">
		<div class="site-wrap flex min-h-9 items-center justify-between gap-3">
			<span>Valens Risk Mitigation</span>
			<span>Consultation · Training · Protection</span>
		</div>
	</div>
	<header class="site-wrap flex min-h-24 items-center justify-between gap-5 py-3">
		<a href="/" aria-label="Valens Security home" class="block w-48 shrink-0 sm:w-64 md:w-72">
			<img src="/Original/valens-full-logo.png" alt="Valens Risk Mitigation" class="w-full" />
		</a>
		<div class="hidden items-center gap-5 lg:flex">
			<a href="/about" class="font-display text-lg font-bold tracking-wider uppercase hover:text-brand-gold-bright">About</a>
			<a href="/contact" class="btn-primary">Discuss Your Needs <span aria-hidden="true">↗</span></a>
		</div>
		<button type="button" class="ml-auto flex h-11 w-11 items-center justify-center border border-white/30 lg:hidden" aria-label={mobileOpen ? 'Close menu' : 'Open menu'} aria-expanded={mobileOpen} onclick={() => mobileOpen = !mobileOpen}>
			<i class={`fas ${mobileOpen ? 'fa-xmark' : 'fa-bars'}`}></i>
		</button>
	</header>
	<nav aria-label="Primary navigation" class="border-t border-white/10 bg-[#17191c]">
		<div class="site-wrap hidden items-center gap-1 lg:flex">
			<a href="/" class={`nav-link ${page.url.pathname === '/' ? 'text-brand-gold-bright' : ''}`}>Home</a>
			{#each links as link}
				<a href={link.href} class="nav-link">{link.label}</a>
			{/each}
			<a href="/services" class={`nav-link ${page.url.pathname === '/services' ? 'text-brand-gold-bright' : ''}`}>All Services</a>
		</div>
	</nav>
	{#if mobileOpen}
		<nav aria-label="Mobile navigation" class="site-wrap grid gap-1 border-t border-white/10 py-3 lg:hidden">
			<a href="/" class="mobile-link" onclick={() => mobileOpen = false}>Home</a>
			{#each links as link}<a href={link.href} class="mobile-link" onclick={() => mobileOpen = false}>{link.label}</a>{/each}
			<a href="/services" class="mobile-link" onclick={() => mobileOpen = false}>All Services</a>
			<a href="/about" class="mobile-link" onclick={() => mobileOpen = false}>About</a>
			<a href="/contact" class="btn-primary mt-2" onclick={() => mobileOpen = false}>Contact Valens</a>
		</nav>
	{/if}
</div>
