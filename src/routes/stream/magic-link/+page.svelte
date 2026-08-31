<!-- MagicLinkPage: Magic link validation and redirect -->
<script lang="ts">
	import type { PageData } from './$types';

	export let data: PageData;

	let error = data.error || '';
</script>

<svelte:head>
	<title>Validating Magic Link - SAPS Streaming</title>
</svelte:head>

<section class="border-b border-slate-200 bg-brand-sand">
	<div class="site-wrap py-10 md:py-14">
		<p class="eyebrow">Secure Access</p>
		<h1 class="section-heading mt-2">Magic Link</h1>
	</div>
</section>

<section class="site-wrap py-8 md:py-10">
	<div class="mx-auto max-w-xl section-card">
		<div class="p-6 text-center md:p-10">
			{#if error}
				<div class="mx-auto flex h-14 w-14 items-center justify-center rounded-md bg-red-50 text-2xl text-brand-red">
					<i class="fas fa-circle-xmark"></i>
				</div>
				<h2 class="mt-5 text-4xl leading-none font-extrabold">Link Invalid</h2>
				<p class="mt-3 text-sm leading-6 text-slate-600">{error}</p>
				<a href="/stream" class="btn-primary mt-6 w-full sm:w-auto">
					<i class="fas fa-arrow-left"></i>
					Back to Class Access
				</a>
			{:else}
				<div class="mx-auto h-14 w-14 animate-spin rounded-full border-4 border-slate-200 border-t-brand-red"></div>
				<h2 class="mt-5 text-4xl leading-none font-extrabold">Validating Access</h2>
				<p class="mt-3 text-sm leading-6 text-slate-600">Please wait while we verify your classroom access.</p>
			{/if}
		</div>
	</div>
</section>
