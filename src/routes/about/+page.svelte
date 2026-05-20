<script lang="ts">
    import PageHero from '$lib/components/site/PageHero.svelte';

    const values = [
        { title: 'Professionalism', copy: 'Disciplined conduct in every environment.' },
        { title: 'Integrity', copy: 'Direct communication and clear standards.' },
        { title: 'Vigilance', copy: 'Threat recognition before escalation.' },
        { title: 'Discretion', copy: 'Low-profile execution when it matters.' },
        { title: 'Adaptability', copy: 'Plans matched to the assignment.' },
        { title: 'Readiness', copy: 'Training that holds under pressure.' }
    ];

    const training = [
        'Crisis Medicine TC2 / Stop the Bleed',
        'Crowd Management & Critical Incident Response',
        'Tennessee Armed Guard License Certification',
        'Advanced Weapon Certifications',
        'In-Custody Subject Management / Protective Methodology',
        'Emergency Communication & Site Control',
        'Surveillance, Monitoring & Observation',
        'SAPS Executive Protocol & Procedure'
    ];

    const teamPhotos = [
        { label: 'Command Staff' },
        { label: 'K9 Unit' },
        { label: 'Training Operations' }
    ];
</script>

<svelte:head>
    <title>About SAPS - TNSAPS</title>
    <meta name="description" content="Learn about SAPS, our licensing footprint, mission, and the operational standards behind our security services." />
</svelte:head>

<PageHero
    eyebrow="About SAPS"
    title="Operational security. Proven credentials."
    copy="SAPS provides protection, response, and training with disciplined field execution."
    stats={[
        { value: '15+', label: 'Years of leadership experience' },
        { value: '3', label: 'State licenses and agency coverage' },
        { value: '24/7', label: 'Response posture and support' }
    ]}
/>

<section class="pt-16">
    <div class="site-wrap grid gap-6 xl:grid-cols-[minmax(0,1.15fr)_minmax(280px,0.85fr)]">
        <article class="section-card-light p-8 md:p-10">
            <p class="eyebrow">Who We Are</p>
            <h2 class="mt-3 text-5xl font-bold uppercase leading-none tracking-[0.04em] text-stone-900 md:text-6xl">Protection, planning, and response</h2>
            <div class="mt-6 space-y-4 text-base leading-8 text-stone-700">
                <p>
                    SAPS is the primary provider of one-source security management and advanced response. We support organizations, estates, events, and principals that need more than basic guard coverage.
                </p>
                <p>
                    We match personnel, planning, and response posture to the assignment — drawing on expertise in protection, K9 services, special operations, EOD, law enforcement, and intelligence operations.
                </p>
            </div>
            <!-- Team photo placeholders -->
            <div class="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {#each teamPhotos as photo}
                    <div class="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-lg border border-stone-200 bg-stone-100">
                        <div class="text-center text-stone-400">
                            <i class="fas fa-image block text-3xl"></i>
                            <p class="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.12em]">{photo.label}</p>
                        </div>
                    </div>
                {/each}
            </div>
        </article>

        <aside class="section-card p-8">
            <p class="eyebrow">Licenses and Credentials</p>
            <div class="mt-6 grid gap-4">
                <div class="rounded-[1.25rem] border border-white/10 bg-white/[0.03] p-5">
                    <p class="font-display text-2xl font-bold uppercase tracking-[0.05em] text-white">Tennessee</p>
                    <p class="mt-2 text-sm text-stone-300">Armed Contract Security Company</p>
                    <p class="mt-1 text-xs uppercase tracking-[0.14em] text-stone-500">License #13702</p>
                </div>
                <div class="rounded-[1.25rem] border border-white/10 bg-white/[0.03] p-5">
                    <p class="font-display text-2xl font-bold uppercase tracking-[0.05em] text-white">Alabama</p>
                    <p class="mt-2 text-sm text-stone-300">Contract Security Company</p>
                    <p class="mt-1 text-xs uppercase tracking-[0.14em] text-stone-500">License #00531</p>
                </div>
                <div class="rounded-[1.25rem] border border-white/10 bg-white/[0.03] p-5">
                    <p class="font-display text-2xl font-bold uppercase tracking-[0.05em] text-white">Florida</p>
                    <p class="mt-2 text-sm text-stone-300">Class "B" Security Agency</p>
                    <p class="mt-1 text-xs uppercase tracking-[0.14em] text-stone-500">License #B3400481</p>
                </div>
                <div class="rounded-[1.25rem] border border-white/10 bg-white/[0.03] p-5">
                    <p class="font-display text-2xl font-bold uppercase tracking-[0.05em] text-white">Insurance</p>
                    <p class="mt-2 text-sm text-stone-300">Fully insured</p>
                    <p class="mt-1 text-xs uppercase tracking-[0.14em] text-stone-500">DUNS 101595748</p>
                </div>
            </div>
        </aside>
    </div>
</section>

<section class="pt-16">
    <div class="site-wrap">
        <div class="mb-8">
            <p class="eyebrow">Core Values</p>
            <h2 class="mt-3 text-5xl font-bold uppercase leading-none tracking-[0.04em] text-white md:text-6xl">Standards that shape every assignment</h2>
        </div>

        <div class="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {#each values as value}
                <article class="section-card p-6">
                    <h3 class="text-4xl font-bold uppercase leading-none tracking-[0.04em] text-white">{value.title}</h3>
                    <p class="mt-4 text-sm leading-7 text-stone-300">{value.copy}</p>
                </article>
            {/each}
        </div>
    </div>
</section>

<section class="pt-16">
    <div class="site-wrap grid gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(320px,0.9fr)]">
        <div class="section-card p-8">
            <p class="eyebrow">Training Profile</p>
            <h2 class="mt-3 text-5xl font-bold uppercase leading-none tracking-[0.04em] text-white md:text-6xl">A stronger training baseline</h2>
            <ul class="mt-6 grid gap-3">
                {#each training as item}
                    <li class="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm leading-7 text-stone-200">
                        <i class="fas fa-check-circle mt-1 text-brand-red-bright"></i>
                        <span>{item}</span>
                    </li>
                {/each}
            </ul>
        </div>

        <div class="section-card-light p-8 md:p-10">
            <p class="eyebrow">Mission</p>
            <h3 class="mt-3 text-5xl font-bold uppercase leading-none tracking-[0.04em] text-stone-900">We help make the world a safer place</h3>
            <p class="mt-5 text-base leading-8 text-stone-700">
                By combining specialized guarding services with world-class technology, SAPS delivers professional, adaptable security at a higher operational standard.
            </p>
            <div class="mt-8 flex flex-wrap gap-3">
                <a href="/contact" class="btn-primary">Contact SAPS</a>
                <a href="/services" class="btn-dark">View Services</a>
            </div>
        </div>
    </div>
</section>
