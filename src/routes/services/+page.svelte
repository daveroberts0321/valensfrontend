<script lang="ts">
    import PageHero from '$lib/components/site/PageHero.svelte';

    const services = [
        {
            id: 'executive-protection',
            title: 'Executive Protection',
            copy: 'Close protection details for executives, principals, and high-visibility personnel who require discreet movement and layered risk mitigation.',
            features: ['Close personal protection', 'Route planning and advance work', 'Travel security coordination', 'Residential detail support']
        },
        {
            id: 'business-intelligence',
            title: 'Business Intelligence',
            copy: 'Threat monitoring, investigative support, and due diligence for organizations dealing with reputational, digital, or insider risk exposure.',
            features: ['Corporate threat monitoring', 'Background investigations', 'Internet and social analysis', 'Actionable intelligence reporting']
        },
        {
            id: 'estate-security',
            title: 'Estate Security',
            copy: 'Residential security posture built around controlled access, perimeter coverage, technology integration, and family confidence.',
            features: ['24/7 on-site personnel', 'Visitor management', 'Perimeter patrols', 'Alarm and surveillance oversight']
        },
        {
            id: 'k9-services',
            title: 'K9 Services',
            copy: 'Certified K9 and handler teams for explosive detection, venue sweeps, deterrence, and support during high-traffic events.',
            features: ['Explosives detection', 'Venue sweeps', 'School and campus support', 'Handler teams on demand']
        },
        {
            id: 'event-security',
            title: 'Event Security',
            copy: 'Structured staffing for tours, venues, corporate gatherings, and public-facing events where access control and response planning matter.',
            features: ['Crowd management', 'Credential and gate control', 'VIP coordination', 'Emergency response coverage']
        },
        {
            id: 'executive-driver',
            title: 'Executive Driver',
            copy: 'Security-trained drivers who combine professional transport with route awareness, threat recognition, and defensive driving capability.',
            features: ['Defensive driving', 'Recon and route prep', 'Airport and multi-stop movement', 'Integrated protective transport']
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
</script>

<svelte:head>
    <title>Security Services - TNSAPS</title>
    <meta name="description" content="Executive protection, intelligence, estate security, K9 services, event staffing, and secure executive transport." />
</svelte:head>

<PageHero
    eyebrow="Services"
    title="Security services for complex operating conditions"
    copy="SAPS deploys personnel, planning, and technology in service packages that can scale from principal protection to event and estate support."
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
                            <i class="fas fa-check-circle mt-1 text-rc-red-bright"></i>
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
    <div class="site-wrap grid gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(320px,0.9fr)]">
        <div class="section-card-light p-8 md:p-10">
            <p class="eyebrow">Additional Support</p>
            <h2 class="mt-3 text-5xl font-bold uppercase leading-none tracking-[0.04em] text-stone-900 md:text-6xl">Broader planning and advisory coverage</h2>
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
                    <p class="mt-2 text-sm leading-7 text-brand-copy">Multi-state compliance and insured operations create a cleaner engagement path for high-trust assignments.</p>
                </div>
                <div class="rounded-[1.25rem] border border-slate-200 bg-slate-50 p-5">
                    <p class="font-display text-2xl font-bold uppercase tracking-[0.05em] text-slate-950">Elite Training</p>
                    <p class="mt-2 text-sm leading-7 text-brand-copy">Agents train above commodity baseline standards and are prepared for real-world escalation points.</p>
                </div>
                <div class="rounded-[1.25rem] border border-slate-200 bg-slate-50 p-5">
                    <p class="font-display text-2xl font-bold uppercase tracking-[0.05em] text-slate-950">Flexible Posture</p>
                    <p class="mt-2 text-sm leading-7 text-brand-copy">Coverage plans are tailored to estate, event, executive, and investigative requirements instead of being templated.</p>
                </div>
            </div>
            <div class="mt-6">
                <a href="/contact" class="btn-primary">Schedule Consultation</a>
            </div>
        </div>
    </div>
</section>
