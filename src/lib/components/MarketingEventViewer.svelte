<script lang="ts">
	import { onMount } from 'svelte';
	import {
		clearMarketingEvents,
		disableMarketingViewer,
		marketingViewer,
		restoreMarketingViewer,
		setMarketingViewerOpen
	} from '$lib/utils/marketing-viewer';

	let selectedId = $state<number | null>(null);
	const selected = $derived($marketingViewer.entries.find((entry) => entry.id === selectedId));

	onMount(restoreMarketingViewer);
</script>

{#if $marketingViewer.enabled}
	{#if !$marketingViewer.open}
		<button
			type="button"
			class="bg-brand-black font-display hover:bg-brand-panel fixed right-0 bottom-5 z-[90] rounded-l-md border border-r-0 border-white/20 px-4 py-3 text-sm font-bold tracking-[0.08em] text-white uppercase shadow-xl"
			onclick={() => setMarketingViewerOpen(true)}
			aria-label="Open marketing event viewer"
		>
			Events <span class="bg-brand-red ml-1 rounded-sm px-1.5 py-0.5"
				>{$marketingViewer.entries.length}</span
			>
		</button>
	{:else}
		<aside
			class="bg-brand-black fixed inset-y-0 right-0 z-[90] flex w-full max-w-[26rem] flex-col border-l border-white/15 text-white shadow-[-18px_0_45px_rgba(0,0,0,0.28)]"
			aria-label="Marketing event viewer"
		>
			<div class="border-b border-white/15 px-5 py-4">
				<div class="flex items-start justify-between gap-4">
					<div>
						<p
							class="font-display text-brand-red-bright text-xs font-bold tracking-[0.16em] uppercase"
						>
							Live dataLayer
						</p>
						<h2 class="font-display mt-1 text-3xl leading-none font-extrabold text-white uppercase">
							Tracking Events
						</h2>
					</div>
					<button
						type="button"
						class="rounded border border-white/20 px-2.5 py-1.5 text-sm font-bold text-white hover:bg-white/10"
						onclick={() => setMarketingViewerOpen(false)}
						aria-label="Minimize event viewer">−</button
					>
				</div>
				<p class="mt-3 text-xs leading-5 text-stone-300">
					Events from this browser tab appear here as you use the site. Select an event to inspect
					the full payload.
				</p>
			</div>
			<div class="flex gap-2 border-b border-white/15 px-5 py-3">
				<button
					type="button"
					class="font-display rounded border border-white/20 px-3 py-1.5 text-xs font-bold tracking-wider text-white uppercase hover:bg-white/10"
					onclick={clearMarketingEvents}>Clear events</button
				>
				<button
					type="button"
					class="font-display rounded border border-white/20 px-3 py-1.5 text-xs font-bold tracking-wider text-white uppercase hover:bg-white/10"
					onclick={disableMarketingViewer}>End session</button
				>
			</div>
			<div class="min-h-0 flex-1 overflow-y-auto p-4">
				{#if $marketingViewer.entries.length === 0}
					<div class="bg-brand-panel rounded border border-white/15 p-5">
						<h3 class="font-display text-xl font-bold text-white uppercase">Waiting for events</h3>
						<p class="mt-2 text-sm leading-5 text-stone-300">
							Browse courses, add a course to the cart, or continue checkout to see what each action
							sends.
						</p>
					</div>
				{:else}
					<div class="grid gap-2">
						{#each $marketingViewer.entries as entry (entry.id)}
							<button
								type="button"
								class="w-full rounded border p-3 text-left transition {selectedId === entry.id
									? 'border-brand-red bg-brand-panel-2'
									: 'bg-brand-panel border-white/15 hover:border-white/35'}"
								onclick={() => (selectedId = selectedId === entry.id ? null : entry.id)}
								aria-expanded={selectedId === entry.id}
							>
								<span class="flex items-start justify-between gap-2">
									<span
										class="font-display text-base leading-tight font-bold break-all text-white uppercase"
										>{entry.name}</span
									>
									<span class="shrink-0 text-[11px] text-stone-400">{entry.time}</span>
								</span>
								<span class="mt-1 block truncate text-xs text-stone-400">{entry.path}</span>
							</button>
							{#if selected?.id === entry.id}
								<div class="border-brand-red -mt-2 rounded-b border border-t-0 bg-[#0b0c0e] p-3">
									<p
										class="font-display text-brand-red-bright mb-2 text-xs font-bold tracking-wider uppercase"
									>
										Pushed payload
									</p>
									<pre
										class="overflow-x-auto font-mono text-[11px] leading-5 break-all whitespace-pre-wrap text-stone-100">{entry.payload}</pre>
								</div>
							{/if}
						{/each}
					</div>
				{/if}
			</div>
		</aside>
	{/if}
{/if}
