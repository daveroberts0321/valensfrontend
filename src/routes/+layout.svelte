<script lang="ts">
	import '../app.css';
	import { page } from '$app/state';
	import { logout } from '$lib/api/auth';
	import CartModal from '$lib/components/CartModal.svelte';
	import MarketingEventViewer from '$lib/components/MarketingEventViewer.svelte';
	import PublicFooter from '$lib/components/site/PublicFooter.svelte';
	import PublicNav from '$lib/components/site/PublicNav.svelte';
	import { marketingViewer } from '$lib/utils/marketing-viewer';
	import type { PageData } from './$types';

	let { children, data } = $props<{ children: any; data: PageData }>();

	/** Home only: header sits over the hero video; other routes keep the original stacked layout */
	const homeHeroNav = $derived(page.url.pathname === '/');

	async function handleLogout() {
		try {
			await logout();
		} finally {
			window.location.href = '/auth/login';
		}
	}
</script>

<svelte:head>
	<title>TNSAPS - Security Solutions</title>
	<meta charset="utf-8" />
	<meta http-equiv="x-ua-compatible" content="IE=edge" />
	<meta name="viewport" content="width=device-width, initial-scale=1.0" />
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
	<link
		href="https://fonts.googleapis.com/css2?family=Barlow:wght@400;500;600;700&family=Barlow+Condensed:wght@600;700;800&display=swap"
		rel="stylesheet"
	/>
	<link
		rel="stylesheet"
		href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
	/>
	<link rel="icon" href="/favicon.svg" type="image/svg+xml" />
</svelte:head>

<a
	class="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-md focus:bg-white focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-black"
	href="#main-content"
>
	Skip to main content
</a>

<div
	class="min-h-screen bg-white transition-[padding] duration-200 {$marketingViewer.enabled &&
	$marketingViewer.open
		? 'lg:pr-[26rem]'
		: ''}"
>
	<PublicNav
		user={data.user}
		onLogout={handleLogout}
		landNavOverlay={homeHeroNav}
		marketingDockOpen={$marketingViewer.enabled && $marketingViewer.open}
	/>

	<main id="main-content">
		{@render children()}
	</main>

	<CartModal />
	<PublicFooter />
</div>

<MarketingEventViewer />
