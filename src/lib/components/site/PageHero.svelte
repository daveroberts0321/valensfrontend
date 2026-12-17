<script lang="ts">
	let {
		eyebrow,
		title,
		copy,
		stats = [],
		backgroundImage = ''
	}: {
		eyebrow: string;
		title: string;
		copy: string;
		stats?: Array<{ label: string; value: string }>;
		backgroundImage?: string;
	} = $props();
</script>

<section class="pt-10 md:pt-14">
	<div class="site-wrap grid gap-5 lg:grid-cols-[minmax(0,1fr)_20rem]">
		<div
			class="bg-brand-black relative overflow-hidden rounded-[1.75rem] border border-white/10 p-8 shadow-[0_20px_60px_rgba(0,0,0,0.3)] md:p-12"
		>
			{#if backgroundImage}
				<div
					class="absolute inset-0 bg-cover bg-center opacity-40"
					style={`background-image: url('${backgroundImage}')`}
					aria-hidden="true"
				></div>
				<div
					class="absolute inset-0 bg-[linear-gradient(90deg,rgba(17,18,20,0.96)_0%,rgba(17,18,20,0.82)_54%,rgba(17,18,20,0.5)_100%)]"
					aria-hidden="true"
				></div>
			{/if}
			<!-- Gold accent line at top -->
			<div
				class="from-brand-gold via-brand-gold-bright to-brand-gold absolute inset-x-0 top-0 h-1 bg-gradient-to-r"
			></div>
			<!-- Subtle gold glow in top-right corner -->
			<div
				class="bg-brand-gold/8 pointer-events-none absolute -top-16 -right-16 h-64 w-64 rounded-full blur-3xl"
				aria-hidden="true"
			></div>

			<p class="eyebrow relative">{eyebrow}</p>
			<h1
				class="relative mt-4 max-w-[14ch] text-5xl leading-none font-extrabold text-white uppercase md:text-7xl"
			>
				{title}
			</h1>
			<p class="relative mt-5 max-w-2xl text-base leading-7 text-stone-300">{copy}</p>
		</div>

		{#if stats.length > 0}
			<div class="grid gap-4">
				{#each stats as stat}
					<div class="section-card relative overflow-hidden p-5">
						<!-- Subtle left accent -->
						<div class="bg-brand-gold absolute inset-y-0 left-0 w-0.5"></div>
						<p class="font-display pl-3 text-3xl font-bold tracking-[0.05em] text-black uppercase">
							{stat.value}
						</p>
						<p class="mt-2 pl-3 text-sm tracking-[0.12em] text-black uppercase">{stat.label}</p>
					</div>
				{/each}
			</div>
		{/if}
	</div>
</section>
