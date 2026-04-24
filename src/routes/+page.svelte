<script lang="ts">
	import { onMount } from 'svelte';

	const serviceCards = [
		{
			title: 'Executive Protection',
			copy: 'Professional dignitary security and executive protection services for high-profile individuals, corporate executives, and VIPs with specialized training in threat assessment and risk mitigation.',
			href: '/services#executive-protection',
			icon: 'fa-user-shield'
		},
		{
			title: 'Executive Driver',
			copy: 'Professionally trained security drivers combining defensive driving expertise with executive protection capabilities for secure transportation in any environment.',
			href: '/services',
			icon: 'fa-car'
		},
		{
			title: 'Business Intelligence',
			copy: 'Comprehensive corporate security and internet threat analysis services to identify, monitor, and neutralize potential threats to your organization and personnel.',
			href: '/services#business-intelligence',
			icon: 'fa-binoculars'
		},
		{
			title: 'Estate Security',
			copy: 'Customized security solutions for residential properties, including 24/7 protection, access control systems, and emergency response protocols tailored to high-value residences.',
			href: '/services#estate-security',
			icon: 'fa-house'
		}
	];

	const metrics = [
		{ value: '13702', label: 'Tennessee license' },
		{ value: '00531', label: 'Alabama license' },
		{ value: 'B3400481', label: 'Florida class "B"' },
		{ value: 'Insured', label: 'Operational status' }
	];

	const trainingItems = [
		'Crisis Medicine TC2 Tactical Casualty Care/ Stop the Bleed',
		'Crowd Management & Critical Incident Response',
		'Tennessee Armed Guard License Certification',
		'Advanced Weapon Certifications',
		'In-Custody Subject Management/ Protective Methodology',
		'Emergency Communication & Site Control',
		'Surveillance, Monitoring & Observation',
		'SAPS Executive Protocol & Procedure'
	];

	const HERO_VIDEO_SRC = 'https://saps.simplesaasllc.com/herobackground.mp4';

	let heroVideo: HTMLVideoElement | null = null;

	onMount(() => {
		if (!heroVideo) return;

		let cancelled = false;

		const tryPlay = async () => {
			if (!heroVideo || cancelled) return;

			heroVideo.muted = true;
			heroVideo.defaultMuted = true;
			heroVideo.autoplay = true;
			heroVideo.loop = false;
			heroVideo.playsInline = true;

			try {
				await heroVideo.play();
			} catch {
				// Retry after data is ready; some browsers defer autoplay until then.
			}
		};

		const handleCanPlay = () => {
			void tryPlay();
		};

		heroVideo.addEventListener('canplay', handleCanPlay);
		heroVideo.load();
		void tryPlay();

		return () => {
			cancelled = true;
			heroVideo?.removeEventListener('canplay', handleCanPlay);
		};
	});

	const sectors = [
		{
			title: 'K9 Services',
			copy: 'Specialized explosives detection and multi-purpose K9 units with highly trained handlers for venue security, events, and threat mitigation with professional detection capabilities.'
		},
		{
			title: 'Event Security',
			copy: 'Professional security staffing for entertainment tours, concerts, and special events with experienced personnel trained in crowd management and critical incident response.'
		},
		{
			title: 'Security Training',
			copy: 'Our security immersion training programs are taught on site at our Nashville, Tennessee campus and we can schedule training at your location anywhere in the world.'
		}
	];
</script>

<svelte:head>
	<title>TNSAPS - Security Solutions</title>
	<meta
		name="description"
		content="We help make the world a safer place by combining specialized guarding services with world-class technology."
	/>
</svelte:head>

<section class="bg-brand-black py-6 text-white">
	<div class="site-wrap">
		<div
			class="relative overflow-hidden rounded-lg border border-white/10 bg-[#111214] shadow-[0_22px_60px_rgba(0,0,0,0.28)]"
		>
			<video
				bind:this={heroVideo}
				class="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover"
				src={HERO_VIDEO_SRC}
				autoplay
				muted
				playsinline
				preload="auto"
				aria-hidden="true"
			></video>
			<div
				class="absolute inset-0 z-[1] bg-[radial-gradient(circle_at_top_right,rgba(199,7,5,0.2),transparent_24%),linear-gradient(90deg,rgba(17,18,20,0.84)_0%,rgba(17,18,20,0.52)_42%,rgba(17,18,20,0.28)_66%,rgba(17,18,20,0.62)_100%)]"
				aria-hidden="true"
			></div>
			<div
				class="absolute inset-x-0 bottom-0 z-[2] h-32 bg-[linear-gradient(180deg,transparent,rgba(17,18,20,0.85))]"
				aria-hidden="true"
			></div>

			<div
				class="relative z-10 grid min-h-[42rem] gap-8 px-6 py-8 md:px-10 md:py-10 xl:grid-cols-[minmax(0,1.1fr)_24rem] xl:items-end"
			>
				<div class="flex flex-col justify-between gap-8">
					<div class="max-w-3xl pt-4 md:pt-8">
						<p class="eyebrow text-white/85">Built Strong. Priced Right.</p>
						<h1
							class="font-display mt-4 max-w-[11ch] text-5xl leading-none font-bold tracking-[0.03em] text-white uppercase md:text-7xl xl:text-[5.75rem]"
						>
							Security that Sees the World Differently
						</h1>
						<p class="mt-5 max-w-2xl text-base leading-7 text-stone-200 md:text-lg">
							World Class Security Services, Decades of Experience, Licensed and Insured.
						</p>
						<div class="mt-8 flex flex-wrap gap-3">
							<a href="/services" class="btn-primary">Discover Our Services</a>
							<a
								href="/contact"
								class="btn-secondary border-white/20 bg-white/10 text-white backdrop-blur hover:bg-white/16 hover:text-white"
							>
								Request a Quote
							</a>
						</div>
					</div>

					<div class="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
						{#each metrics as metric}
							<div class="rounded-md border border-white/12 bg-black/35 px-4 py-4 backdrop-blur-sm">
								<p class="font-display text-3xl leading-none font-bold text-white uppercase">
									{metric.value}
								</p>
								<p class="mt-2 text-xs font-semibold tracking-[0.14em] text-stone-300 uppercase">
									{metric.label}
								</p>
							</div>
						{/each}
					</div>
				</div>

				<aside
					class="section-card self-end border-white/10 bg-[rgba(25,27,31,0.9)] text-white backdrop-blur-md"
				>
					<div class="border-b border-white/10 px-5 py-4">
						<p class="font-display text-2xl font-bold text-white uppercase">About S.A.P.S.</p>
						<p class="mt-2 text-sm leading-6 text-stone-400">Excellence in provision...</p>
					</div>
					<div class="grid gap-4 px-5 py-5">
						<div class="bg-brand-panel-2 rounded-md border border-white/10 px-4 py-3">
							<p class="mt-1 text-sm leading-6 text-stone-200">
								Squadron Augmented Protection Services, LLC. is a primary provider of one source
								security management and advanced response. All SAPS personnel are trained and
								licensed far above the standard industry requirements.
							</p>
						</div>
						<ul class="grid gap-3">
							{#each trainingItems as item}
								<li
									class="flex items-start gap-3 rounded-md border border-white/10 bg-white/[0.04] px-4 py-3 text-sm leading-6 text-stone-200"
								>
									<i class="fas fa-check text-brand-red-bright mt-1"></i>
									<span>{item}</span>
								</li>
							{/each}
						</ul>
					</div>
				</aside>
			</div>
		</div>
	</div>
</section>

<section class="py-12">
	<div class="site-wrap">
		<div class="mb-6 flex items-end justify-between gap-4">
			<div>
				<p class="eyebrow">Top Categories</p>
				<h2 class="section-heading mt-2">Critical Security Tasking</h2>
			</div>
			<a
				href="/services"
				class="font-display text-brand-red hidden text-xl font-bold tracking-[0.08em] uppercase md:inline-flex"
				>Learn More</a
			>
		</div>

		<div class="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
			{#each serviceCards as service}
				<a href={service.href} class="group section-card flex h-full flex-col bg-white">
					<div
						class="flex min-h-40 items-end justify-between bg-[linear-gradient(135deg,#191b1f,#2a2e35)] p-5 text-white"
					>
						<p class="font-display max-w-[9ch] text-3xl leading-none font-bold uppercase">
							{service.title}
						</p>
						<i
							class={`fas ${service.icon} text-brand-red-bright text-3xl transition group-hover:scale-105`}
						></i>
					</div>
					<div class="flex flex-1 flex-col px-5 py-5">
						<p class="text-brand-copy text-sm leading-7">{service.copy}</p>
						<span
							class="font-display text-brand-red mt-6 inline-flex items-center gap-2 text-xl font-bold tracking-[0.08em] uppercase"
						>
							Learn More
							<i class="fas fa-arrow-right text-sm"></i>
						</span>
					</div>
				</a>
			{/each}
		</div>
	</div>
</section>

<section class="py-8">
	<div class="site-wrap grid gap-6 xl:grid-cols-[minmax(0,1.2fr)_minmax(300px,0.8fr)]">
		<div class="section-card-light p-6 md:p-8">
			<p class="eyebrow">Professional Security Training</p>
			<h2 class="section-heading mt-3">
				Enhance your security capabilities with our specialized training programs
			</h2>
			<div class="mt-5 space-y-4 text-base leading-8 text-slate-700">
				<p>
					Our security immersion training programs are taught on site at our Nashville, Tennessee
					campus and we can schedule training at your location anywhere in the world.
				</p>
				<p>
					The SAPS Mobile Training Team (MTT) is staffed with subject matter experts in protection,
					K9 services, special operations, EOD, law enforcement, and intelligence operations.
				</p>
			</div>
			<div class="mt-7 flex flex-wrap gap-3">
				<a href="/courses" class="btn-primary">View Training Programs</a>
			</div>
		</div>

		<div class="section-card p-6 md:p-8">
			<p class="eyebrow">Additional Services</p>
			<div class="mt-4 grid gap-4">
				{#each sectors as sector}
					<div class="rounded-md border border-slate-200 bg-white px-4 py-4">
						<p class="font-display text-2xl leading-none font-bold text-slate-950 uppercase">
							{sector.title}
						</p>
						<p class="text-brand-copy mt-3 text-sm leading-7">{sector.copy}</p>
					</div>
				{/each}
			</div>
		</div>
	</div>
</section>

<section class="py-10">
	<div
		class="site-wrap overflow-hidden rounded-lg bg-[linear-gradient(135deg,#111214,#1c1f24)] text-white shadow-[0_18px_45px_rgba(15,23,42,0.18)]"
	>
		<div
			class="grid gap-6 px-6 py-8 md:px-10 md:py-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end"
		>
			<div>
				<p class="eyebrow">Immediate Support</p>
				<h2
					class="font-display mt-3 text-5xl leading-none font-bold text-white uppercase md:text-6xl"
				>
					Ready for Professional Security Solutions?
				</h2>
				<p class="mt-4 max-w-2xl text-base leading-7 text-stone-300">
					Contact SAPS today to discuss your security requirements and training needs
				</p>
			</div>
			<div class="flex flex-wrap gap-3">
				<a href="/contact" class="btn-primary">Contact Us Today</a>
				<a
					href="tel:+16155606631"
					class="btn-secondary border-white/15 bg-white/5 text-white hover:bg-white/10 hover:text-white"
				>
					Call +1 (615) 560-6631
				</a>
			</div>
		</div>
	</div>
</section>
