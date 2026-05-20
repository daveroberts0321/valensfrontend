<script lang="ts">
    import PageHero from '$lib/components/site/PageHero.svelte';

    const services = [
        {
            id: 'executive-protection',
            title: 'Executive Protection',
            copy: 'Professional dignitary security and executive protection services for high-profile individuals.',
            features: ['Close protection', 'Advance work', 'Travel support', 'Residential detail']
        },
        {
            id: 'business-intelligence',
            title: 'Business Intelligence',
            copy: 'Comprehensive corporate security and internet threat analysis services.',
            features: ['Threat monitoring', 'Background checks', 'Social analysis', 'Intel reports']
        },
        {
            id: 'estate-security',
            title: 'Estate Security',
            copy: '24/7 protection, access control, and emergency response for high-value residences.',
            features: ['On-site personnel', 'Visitor control', 'Perimeter patrols', 'Alarm oversight']
        },
        {
            id: 'k9-services',
            title: 'K9 Services',
            copy: 'Specialized explosives detection and multi-purpose K9 units with highly trained handlers.',
            features: ['Explosives detection', 'Venue sweeps', 'Campus support', 'Handler teams']
        },
        {
            id: 'event-security',
            title: 'Event Security',
            copy: 'Professional staffing for entertainment tours, concerts, and events with crowd management expertise.',
            features: ['Crowd management', 'Gate control', 'VIP coordination', 'Response coverage']
        },
        {
            id: 'executive-driver',
            title: 'Executive Driver',
            copy: 'Defensive driving combined with protection capabilities for secure transportation.',
            features: ['Defensive driving', 'Route prep', 'Airport movement', 'Protective transport']
        }
    ];

    const extras = [
        'Security consulting',
        'Risk assessment',
        'Technology integration',
        'Emergency planning',
        'Investigations',
        'Training programs'
    ];

    const servicePhotos = [
        { label: 'Executive Protection' },
        { label: 'K9 Operations' },
        { label: 'Event Security' }
    ];
</script>

<svelte:head>
    <title>Security Services - TNSAPS</title>
    <meta name="description" content="Executive protection, intelligence, estate security, K9 services, event staffing, and secure executive transport." />
</svelte:head>

<PageHero
    eyebrow="Services"
    title="Security services built to deploy"
    copy="Choose the service track you need. SAPS scopes the plan and staffing around the assignment."
    stats={[
        { value: '6', label: 'Primary service tracks' },
        { value: '24/7', label: 'Emergency availability' },
        { value: 'Custom', label: 'Posture built per assignment' }
    ]}
/>

<section class="pt-10">
    <div class="site-wrap flex flex-wrap gap-3">
        {#each services as service}
            <a href={`#${service.id}`} class="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold uppercase tracking-[0.12em] text-slate-800 hover:border-slate-300 hover:bg-slate-100">
                {service.title}
            </a>
        {/each}
    </div>
</section>

<section class="pt-16">
    <div class="site-wrap grid gap-5 xl:grid-cols-2">
        {#each services as service}
            <article id={service.id} class="section-card p-7 md:p-8">
                <p class="eyebrow">Service Track</p>
                <h2 class="mt-3 text-5xl font-bold uppercase leading-none tracking-[0.04em] text-slate-950">{service.title}</h2>
                <p class="mt-5 text-base leading-8 text-brand-copy">{service.copy}</p>
                <ul class="mt-6 grid gap-3">
                    {#each service.features as feature}
                        <li class="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm leading-7 text-slate-800">
                            <i class="fas fa-check-circle mt-1 text-brand-red-bright"></i>
                            <span>{feature}</span>
                        </li>
                    {/each}
                </ul>
                <div class="mt-6">
                    <a href="/contact" class="btn-primary">Request {service.title}</a>
                </div>
            </article>
        {/each}
    </div>
</section>

<section class="pt-16">
    <div class="site-wrap">
        <div class="mb-6">
            <p class="eyebrow">In the Field</p>
            <h2 class="mt-2 text-5xl font-bold uppercase leading-none tracking-[0.04em] text-white md:text-6xl">Service Operations</h2>
        </div>
        <div class="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {#each servicePhotos as photo}
                <div class="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-lg border border-white/10 bg-white/[0.03]">
                    <div class="text-center text-stone-500">
                        <i class="fas fa-image block text-4xl"></i>
                        <p class="mt-2 text-xs font-semibold uppercase tracking-[0.12em]">{photo.label}</p>
                        <p class="mt-1 text-[10px] uppercase tracking-[0.1em] text-stone-600">Photo coming soon</p>
                    </div>
                </div>
            {/each}
        </div>
    </div>
</section>

<section class="pt-10">
    <div class="site-wrap grid gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(320px,0.9fr)]">
        <div class="section-card-light p-8 md:p-10">
            <p class="eyebrow">Additional Support</p>
            <h2 class="mt-3 text-5xl font-bold uppercase leading-none tracking-[0.04em] text-stone-900 md:text-6xl">More ways we support the mission</h2>
            <div class="mt-6 grid gap-3 sm:grid-cols-2">
                {#each extras as extra}
                    <div class="rounded-2xl border border-stone-900/10 bg-white/70 px-4 py-4 text-sm font-semibold uppercase tracking-[0.12em] text-stone-800">
                        {extra}
                    </div>
                {/each}
            </div>
        </div>

        <div class="section-card p-8">
            <p class="eyebrow">Why Clients Choose SAPS</p>
            <div class="mt-6 grid gap-4">
                <div class="rounded-[1.25rem] border border-slate-200 bg-slate-50 p-5">
                    <p class="font-display text-2xl font-bold uppercase tracking-[0.05em] text-slate-950">Licensed and Insured</p>
                    <p class="mt-2 text-sm leading-7 text-brand-copy">Multi-state coverage with insured operations.</p>
                </div>
                <div class="rounded-[1.25rem] border border-slate-200 bg-slate-50 p-5">
                    <p class="font-display text-2xl font-bold uppercase tracking-[0.05em] text-slate-950">Elite Training</p>
                    <p class="mt-2 text-sm leading-7 text-brand-copy">Teams train for real-world escalation.</p>
                </div>
                <div class="rounded-[1.25rem] border border-slate-200 bg-slate-50 p-5">
                    <p class="font-display text-2xl font-bold uppercase tracking-[0.05em] text-slate-950">Flexible Posture</p>
                    <p class="mt-2 text-sm leading-7 text-brand-copy">Coverage is scoped to the assignment.</p>
                </div>
            </div>
            <div class="mt-6">
                <a href="/contact" class="btn-primary">Schedule Consultation</a>
            </div>
        </div>
    </div>
</section>
