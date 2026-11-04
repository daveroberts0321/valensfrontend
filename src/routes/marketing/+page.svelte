<script lang="ts">
	import { goto } from '$app/navigation';
	import { onMount } from 'svelte';
	import {
		enableMarketingViewer,
		isMarketingEmail,
		marketingViewer
	} from '$lib/utils/marketing-viewer';

	let email = $state('');
	let error = $state('');

	onMount(() => {
		return marketingViewer.subscribe((state) => {
			if (state.enabled) goto('/');
		});
	});

	function startViewer(event: SubmitEvent) {
		event.preventDefault();
		if (!isMarketingEmail(email)) {
			error = 'Enter a Transparent Digital Services email address.';
			return;
		}
		enableMarketingViewer(email);
	}
</script>

<svelte:head>
	<title>Marketing Event Viewer | TNSAPS</title>
	<meta name="robots" content="noindex, nofollow" />
</svelte:head>

<section class="bg-brand-black border-b border-white/10 text-white">
	<div
		class="site-wrap grid gap-8 py-12 md:py-16 lg:grid-cols-[minmax(0,1fr)_25rem] lg:items-center"
	>
		<div class="max-w-2xl">
			<p class="font-display text-brand-red-bright text-sm font-bold tracking-[0.16em] uppercase">
				Marketing Tools
			</p>
			<h1
				class="font-display mt-3 text-5xl leading-[0.9] font-extrabold text-white uppercase md:text-7xl"
			>
				See every event.<br />As it happens.
			</h1>
			<p class="mt-5 max-w-xl text-base leading-7 text-stone-300">
				Open a live view of the information this browser sends to the data layer. The site stays
				usable while you inspect events in a docked panel on the right.
			</p>
		</div>
		<form
			class="bg-brand-panel rounded-lg border border-white/15 p-6 shadow-2xl md:p-7"
			onsubmit={startViewer}
		>
			<p class="font-display text-brand-red-bright text-xs font-bold tracking-[0.16em] uppercase">
				Access the viewer
			</p>
			<h2 class="font-display mt-2 text-3xl leading-none font-bold text-white uppercase">
				Enter your work email
			</h2>
			<p class="mt-3 text-sm leading-6 text-stone-300">
				Available to Transparent Digital Services marketers in this browser tab.
			</p>
			<div class="mt-6 grid gap-2">
				<label
					for="marketing-email"
					class="font-display text-xs font-bold tracking-[0.12em] text-white uppercase"
					>Email address</label
				>
				<input
					id="marketing-email"
					type="email"
					class="field-input"
					bind:value={email}
					oninput={() => (error = '')}
					autocomplete="email"
					required
				/>
			</div>
			{#if error}<p class="mt-3 text-sm text-red-300" role="alert">{error}</p>{/if}
			<button type="submit" class="btn-primary mt-5 w-full">Open event viewer</button>
		</form>
	</div>
</section>
