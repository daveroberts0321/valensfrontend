<script lang="ts">
	import PageHero from '$lib/components/site/PageHero.svelte';

	const services = [
		{
			id: 'executive-protection',
			title: 'Executive Protection',
			copy: 'Professional dignitary security and executive protection services for high-profile individuals.',
			features: ['Close protection', 'Advance work', 'Travel support', 'Residential detail'],
			image: 'https://saps.simplesaasllc.com/IMG_9695.JPG'
		},
		{
			id: 'business-intelligence',
			title: 'Business Intelligence',
			copy: 'Comprehensive corporate security and internet threat analysis services.',
			features: ['Threat monitoring', 'Background checks', 'Social analysis', 'Intel reports'],
			image: 'https://saps.simplesaasllc.com/Photo%207.jpeg'
		},
		{
			id: 'estate-security',
			title: 'Estate Security',
			copy: '24/7 protection, access control, and emergency response for high-value residences.',
			features: ['On-site personnel', 'Visitor control', 'Perimeter patrols', 'Alarm oversight'],
			image: 'https://saps.simplesaasllc.com/IMG_5806.JPG'
		},
		{
			id: 'k9-services',
			title: 'K9 Services',
			copy: 'Specialized explosives detection and multi-purpose K9 units with highly trained handlers.',
			features: ['Explosives detection', 'Venue sweeps', 'Campus support', 'Handler teams'],
			image: 'https://saps.simplesaasllc.com/Photo%203.jpg'
		},
		{
			id: 'event-security',
			title: 'Event Security',
			copy: 'Professional staffing for entertainment tours, concerts, and events with crowd management expertise.',
			features: ['Crowd management', 'Gate control', 'VIP coordination', 'Response coverage'],
			image: 'https://saps.simplesaasllc.com/IMG_5806.JPG'
		},
		{
			id: 'executive-driver',
			title: 'Executive Driver',
			copy: 'Defensive driving combined with protection capabilities for secure transportation.',
			features: ['Defensive driving', 'Route prep', 'Airport movement', 'Protective transport'],
			image: 'https://saps.simplesaasllc.com/IMG_5805.JPG'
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
		{ label: 'VIP Protection', src: 'https://saps.simplesaasllc.com/IMG_9695.JPG' },
		{ label: 'K9 Operations', src: 'https://saps.simplesaasllc.com/Doggo%20copy.jpeg' },
		{ label: 'Protective Movement', src: 'https://saps.simplesaasllc.com/IMG_5805.JPG' }
	];
</script>

<svelte:head>
	<title>Security Services - TNSAPS</title>
	<meta
		name="description"
		content="Executive protection, intelligence, estate security, K9 services, event staffing, and secure executive transport."
	/>
</svelte:head>

<PageHero
	eyebrow="Services"
	title="Security services built to deploy"
	copy="Choose the service track you need. SAPS scopes the plan and staffing around the assignment."
	backgroundImage="https://saps.simplesaasllc.com/IMG_9695.JPG"
	stats={[
		{ value: '6', label: 'Primary service tracks' },
		{ value: '24/7', label: 'Emergency availability' },
		{ value: 'Custom', label: 'Posture built per assignment' }
	]}
/>

<section class="pt-10">
	<div class="site-wrap flex flex-wrap gap-3">
		{#each services as service}
			<a
				href={`#${service.id}`}
				class="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold tracking-[0.12em] text-slate-800 uppercase hover:border-slate-300 hover:bg-slate-100"
			>
				{service.title}
			</a>
		{/each}
	</div>
</section>

<section class="pt-16">
	<div class="site-wrap grid gap-5 xl:grid-cols-2">
		{#each services as service}
			<article id={service.id} class="section-card p-7 md:p-8">
				<div
					class="-mx-7 -mt-7 mb-6 aspect-[16/9] overflow-hidden border-b border-white/10 md:-mx-8 md:-mt-8"
				>
					<img
						src={service.image}
						alt={service.title}
						class="h-full w-full object-cover"
						loading="lazy"
					/>
				</div>
				<p class="eyebrow">Service Track</p>
				<h2 class="mt-3 text-5xl leading-none font-bold tracking-[0.04em] text-slate-950 uppercase">
					{service.title}
				</h2>
				<p class="text-brand-copy mt-5 text-base leading-8">{service.copy}</p>
				<ul class="mt-6 grid gap-3">
					{#each service.features as feature}
						<li
							class="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm leading-7 text-slate-800"
						>
							<i class="fas fa-check-circle text-brand-red-bright mt-1"></i>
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
			<h2
				class="mt-2 text-5xl leading-none font-bold tracking-[0.04em] text-white uppercase md:text-6xl"
			>
				Service Operations
			</h2>
		</div>
		<div class="grid grid-cols-1 gap-3 sm:grid-cols-3">
			{#each servicePhotos as photo}
				<div
					class="group relative flex aspect-[4/3] items-end overflow-hidden rounded-lg border border-white/10 bg-white/[0.03]"
				>
					<img
						src={photo.src}
						alt={photo.label}
						class="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
						loading="lazy"
					/>
					<div
						class="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent"
					></div>
					<p
						class="font-display relative p-4 text-2xl font-bold tracking-[0.04em] text-white uppercase"
					>
						{photo.label}
					</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<section class="pt-10">
	<div class="site-wrap grid gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(320px,0.9fr)]">
		<div class="section-card-light p-8 md:p-10">
			<p class="eyebrow">Additional Support</p>
			<h2
				class="mt-3 text-5xl leading-none font-bold tracking-[0.04em] text-stone-900 uppercase md:text-6xl"
			>
				More ways we support the mission
			</h2>
			<div class="mt-6 grid gap-3 sm:grid-cols-2">
				{#each extras as extra}
					<div
						class="rounded-2xl border border-stone-900/10 bg-white/70 px-4 py-4 text-sm font-semibold tracking-[0.12em] text-stone-800 uppercase"
					>
						{extra}
					</div>
				{/each}
			</div>
		</div>

		<div class="section-card p-8">
			<p class="eyebrow">Why Clients Choose SAPS</p>
			<div class="mt-6 grid gap-4">
				<div class="rounded-[1.25rem] border border-slate-200 bg-slate-50 p-5">
					<p class="font-display text-2xl font-bold tracking-[0.05em] text-slate-950 uppercase">
						Licensed and Insured
					</p>
					<p class="text-brand-copy mt-2 text-sm leading-7">
						Multi-state coverage with insured operations.
					</p>
				</div>
				<div class="rounded-[1.25rem] border border-slate-200 bg-slate-50 p-5">
					<p class="font-display text-2xl font-bold tracking-[0.05em] text-slate-950 uppercase">
						Elite Training
					</p>
					<p class="text-brand-copy mt-2 text-sm leading-7">
						Teams train for real-world escalation.
					</p>
				</div>
				<div class="rounded-[1.25rem] border border-slate-200 bg-slate-50 p-5">
					<p class="font-display text-2xl font-bold tracking-[0.05em] text-slate-950 uppercase">
						Flexible Posture
					</p>
					<p class="text-brand-copy mt-2 text-sm leading-7">
						Coverage is scoped to the assignment.
					</p>
				</div>
			</div>
			<div class="mt-6">
				<a href="/contact" class="btn-primary">Schedule Consultation</a>
			</div>
		</div>
	</div>
</section>
