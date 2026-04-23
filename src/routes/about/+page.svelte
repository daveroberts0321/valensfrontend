<script lang="ts">
    import PageHero from '$lib/components/site/PageHero.svelte';

    const values = [
        { title: 'Professionalism', copy: 'Disciplined appearance, disciplined reporting, and disciplined conduct in every operating environment.' },
        { title: 'Integrity', copy: 'Clients trust us with assets, people, and reputation. That requires direct communication and consistent standards.' },
        { title: 'Vigilance', copy: 'Threat recognition starts before the incident. We work to identify indicators, not just react to consequences.' },
        { title: 'Discretion', copy: 'Executive and estate work demands low-profile execution without sacrificing readiness or command presence.' },
        { title: 'Adaptability', copy: 'Security postures shift with venue, threat profile, and principal needs. We adjust without losing structure.' },
        { title: 'Readiness', copy: 'Training, licensing, and operational reps stay central so teams can execute under pressure.' }
    ];

    const training = [
        'Crisis medicine and tactical casualty care',
        'Crowd management and critical incident response',
        'Defensive driving and executive transportation',
        'Surveillance, monitoring, and observation',
        'Threat assessment and risk analysis',
        'Legal and procedural aspects of security operations'
    ];
</script>

<svelte:head>
    <title>About SAPS - TNSAPS</title>
    <meta name="description" content="Learn about SAPS, our licensing footprint, mission, and the operational standards behind our security services." />
</svelte:head>

<PageHero
    eyebrow="About SAPS"
    title="Operational security backed by credentials"
    copy="Squadron Augmented Protection Services provides security management, advanced response, and training with a focus on disciplined field execution."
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
            <h2 class="mt-3 text-5xl font-bold uppercase leading-none tracking-[0.04em] text-stone-900 md:text-6xl">One source for protection, planning, and response</h2>
            <div class="mt-6 space-y-5 text-base leading-8 text-stone-700">
                <p>
                    SAPS is built around the idea that security service quality comes from training depth, operational discipline, and clear client communication. The company serves organizations and principals who need more than basic guard coverage.
                </p>
                <p>
                    Our teams combine protective services, investigative support, and tailored response planning. That means matching the posture to the assignment instead of forcing every client into the same playbook.
                </p>
                <p>
                    The revised site presentation mirrors that posture with a more assertive visual system: dense contrast, strong category hierarchy, and direct calls to action that make each service easier to understand and compare.
                </p>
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
            <h2 class="mt-3 text-5xl font-bold uppercase leading-none tracking-[0.04em] text-white md:text-6xl">Every agent clears a stronger baseline</h2>
            <ul class="mt-6 grid gap-3">
                {#each training as item}
                    <li class="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm leading-7 text-stone-200">
                        <i class="fas fa-check-circle mt-1 text-rc-red-bright"></i>
                        <span>{item}</span>
                    </li>
                {/each}
            </ul>
        </div>

        <div class="section-card-light p-8 md:p-10">
            <p class="eyebrow">Mission</p>
            <h3 class="mt-3 text-5xl font-bold uppercase leading-none tracking-[0.04em] text-stone-900">Make the world safer through specialized guarding and technology</h3>
            <p class="mt-5 text-base leading-8 text-stone-700">
                The company mission is straightforward: provide professional, adaptable security service with a stronger operational standard than clients usually receive from commodity providers.
            </p>
            <div class="mt-8 flex flex-wrap gap-3">
                <a href="/contact" class="btn-primary">Contact SAPS</a>
                <a href="/services" class="btn-dark">View Services</a>
            </div>
        </div>
    </div>
</section>
