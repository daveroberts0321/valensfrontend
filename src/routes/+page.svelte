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

	/** Dribbble TNF-style hero: stacked display lines (readability at large sizes) */
	const heroTitleLines = ['World class', 'security,', 'decades of', 'excellence'];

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

<!-- homeNorthFaceHero: full-bleed video, left stacked type, glass panel, spec strip — https://dribbble.com/shots/17827282-THE-NORTH-FACE-Hero-Header-Concept-Outdoor-Clothes-Shop -->
<section class="bg-brand-black text-white" aria-label="Main hero">
	<div
		class="relative min-h-[min(100svh,52rem)] w-full overflow-hidden md:min-h-[min(90svh,56rem)]"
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
		<!-- read copy on left, keep some atmosphere on the right (TNF-style left scrim) -->
		<div
			class="absolute inset-0 z-[1] bg-[radial-gradient(ellipse_90%_60%_at_90%_20%,rgba(199,7,5,0.12),transparent_50%),linear-gradient(90deg,rgba(8,8,8,0.9)_0%,rgba(8,8,8,0.55)_40%,rgba(8,8,8,0.2)_70%,rgba(8,8,8,0.5)_100%)]"
			aria-hidden="true"
		></div>
		<div
			class="absolute inset-x-0 bottom-0 z-[2] h-36 bg-gradient-to-b from-transparent to-[rgba(8,8,8,0.75)]"
			aria-hidden="true"
		></div>

		<div
			class="relative z-10 mx-auto flex w-[min(100%-1rem,82rem)] flex-col justify-between pt-40 pb-0 sm:pt-44 md:pt-48 lg:pt-[12.5rem] md:pb-0"
		>
			<!-- homeHeroNavSep: hairline + padding so copy clears the fixed nav + logo row -->
			<div
				class="mb-4 w-full border-t border-white/25 sm:mb-5 md:mb-6"
				aria-hidden="true"
			></div>
			<div
				class="grid min-h-[min(78svh,44rem)] items-end gap-10 px-2 pb-8 md:min-h-0 md:px-0 md:pb-10 lg:grid-cols-[minmax(0,1.15fr)_min(100%,20rem)] lg:items-end lg:gap-12 xl:min-h-[32rem] xl:grid-cols-[1fr_22.5rem]"
			>
				<div class="pl-0.5 sm:pl-0">
					<div class="mb-4 flex items-center gap-4">
						<span class="bg-brand-red h-0.5 w-12 shrink-0" aria-hidden="true"></span>
						<p class="eyebrow m-0 text-sm text-white/90">Built Strong. Priced Right.</p>
					</div>
					<!-- homeNorthFaceHero: stacked store-window headline -->
					<h1
						class="font-display text-[clamp(2.4rem,7.2vw,5.8rem)] leading-[0.88] font-extrabold tracking-[0.04em] text-white uppercase"
					>
						{#each heroTitleLines as line, i (i)}
							<span class="block text-balance drop-shadow-[0_2px_32px_rgba(0,0,0,0.45)]"
								>{line}</span
							>
						{/each}
					</h1>
					<p class="mt-6 max-w-md text-pretty text-base leading-relaxed text-stone-200/95 md:max-w-xl md:text-lg">
						Licensed, insured, and ready—specialized security and training built for how you work
						today.
					</p>
					<div class="mt-8 flex flex-wrap items-center gap-3 md:mt-10">
						<a href="/services" class="btn-primary">Discover our services</a>
						<a
							href="/contact"
							class="font-display border-2 border-white/90 bg-transparent px-5 py-2.5 text-base font-bold tracking-[0.1em] text-white uppercase transition hover:-translate-y-0.5 hover:border-white hover:bg-white/10"
						>
							Request a quote
						</a>
					</div>
				</div>

				<!-- homeNorthFaceHero: floating “product” glass card -->
				<aside
					class="flex max-h-[min(52vh,28rem)] flex-col overflow-hidden rounded-2xl border border-white/10 bg-[rgba(12,12,14,0.55)] text-white shadow-[0_24px_70px_rgba(0,0,0,0.45)] ring-1 ring-white/10 backdrop-blur-md lg:max-h-[min(64vh,34rem)] lg:justify-self-end"
				>
					<div
						class="shrink-0 border-b border-white/10 bg-[rgba(255,255,255,0.04)] px-5 py-4 md:px-6"
					>
						<p class="font-display text-xl font-bold text-white uppercase md:text-2xl">About S.A.P.S.</p>
						<p class="mt-1.5 text-sm text-stone-300">Squadron Augmented Protection Services</p>
					</div>
					<div class="min-h-0 flex-1 space-y-4 overflow-y-auto px-5 py-4 md:px-6">
						<p class="text-sm leading-6 text-stone-200">
							Primary provider of single-source security management and advanced response. All SAPS
							personnel are trained and licensed well above common industry baselines.
						</p>
						<p class="font-display text-xs font-bold tracking-[0.14em] text-stone-400 uppercase">
							Capability highlights
						</p>
						<ul class="grid gap-2">
							{#each trainingItems.slice(0, 4) as item (item)}
								<li
									class="flex items-start gap-2.5 rounded-lg border border-white/8 bg-white/[0.04] px-3 py-2.5 text-sm leading-snug text-stone-200"
								>
									<i class="fas fa-check text-brand-red-bright mt-0.5 shrink-0 text-xs"></i>
									<span>{item}</span>
								</li>
							{/each}
						</ul>
						<a
							href="/services"
							class="font-display text-brand-red-bright inline-flex items-center gap-2 text-sm font-bold tracking-wider uppercase hover:text-white"
						>
							Full service list
							<i class="fas fa-arrow-right text-xs"></i>
						</a>
					</div>
				</aside>
			</div>
		</div>

		<!-- homeNorthFaceHero: bottom spec bar like outdoor retail headers -->
		<div
			class="relative z-10 w-full border-t border-white/10 bg-[rgba(6,6,7,0.6)] backdrop-blur-md"
		>
			<div
				class="mx-auto flex w-[min(100%,82rem)] max-w-full flex-col divide-y divide-white/10 sm:flex-row sm:divide-x sm:divide-y-0"
			>
				{#each metrics as metric (metric.label)}
					<div class="min-w-0 flex-1 px-4 py-4 text-left sm:px-5 md:px-7 md:py-5">
						<p
							class="font-display text-2xl leading-none font-extrabold tracking-wide text-white uppercase md:text-3xl"
						>
							{metric.value}
						</p>
						<p
							class="mt-2 text-[0.7rem] font-semibold tracking-[0.12em] text-stone-400 uppercase md:text-xs"
						>
							{metric.label}
						</p>
					</div>
				{/each}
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
