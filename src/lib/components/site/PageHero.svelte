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
        <div class="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-brand-black p-8 shadow-[0_20px_60px_rgba(0,0,0,0.3)] md:p-12">
            <!-- Red accent line at top -->
            <div class="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-red via-brand-red-bright to-brand-red"></div>
            <!-- Subtle red glow in top-right corner -->
            <div class="pointer-events-none absolute -top-16 -right-16 h-64 w-64 rounded-full bg-brand-red/8 blur-3xl" aria-hidden="true"></div>

            <p class="eyebrow relative">{eyebrow}</p>
            <h1 class="relative mt-4 max-w-[14ch] text-5xl leading-none font-extrabold text-white uppercase md:text-7xl">{title}</h1>
            <p class="relative mt-5 max-w-2xl text-base leading-7 text-stone-300">{copy}</p>
        </div>

        {#if stats.length > 0}
            <div class="grid gap-4">
                {#each stats as stat}
                    <div class="section-card relative overflow-hidden p-5">
                        <!-- Subtle left accent -->
                        <div class="absolute inset-y-0 left-0 w-0.5 bg-brand-red"></div>
                        <p class="font-display pl-3 text-3xl font-bold uppercase tracking-[0.05em] text-white">{stat.value}</p>
                        <p class="mt-2 pl-3 text-sm uppercase tracking-[0.12em] text-stone-400">{stat.label}</p>
                    </div>
                {/each}
            </div>
        {/if}
    </div>
</section>
