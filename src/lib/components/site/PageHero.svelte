<script lang="ts">
    let {
        eyebrow,
        title,
        copy,
        stats = []
    }: {
        eyebrow: string;
        title: string;
        copy: string;
        stats?: Array<{ label: string; value: string }>;
    } = $props();
</script>

<section class="pt-10 md:pt-14">
    <div class="site-wrap grid gap-5 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div class="overflow-hidden rounded-[1.75rem] border border-white/10 bg-[linear-gradient(110deg,rgba(8,8,8,0.94),rgba(24,25,27,0.82),rgba(8,8,8,0.94))] p-8 shadow-[0_18px_45px_rgba(0,0,0,0.2)] md:p-12">
            <p class="eyebrow">{eyebrow}</p>
            <h1 class="mt-4 max-w-[13ch] text-5xl leading-none md:text-7xl">{title}</h1>
            <p class="mt-5 max-w-3xl text-base leading-7 text-stone-300 md:text-lg">{copy}</p>
        </div>

        {#if stats.length > 0}
            <div class="grid gap-4">
                {#each stats as stat}
                    <div class="section-card p-5">
                        <p class="font-display text-3xl font-bold uppercase tracking-[0.05em] text-white">{stat.value}</p>
                        <p class="mt-2 text-sm uppercase tracking-[0.12em] text-stone-400">{stat.label}</p>
                    </div>
                {/each}
            </div>
        {/if}
    </div>
</section>
