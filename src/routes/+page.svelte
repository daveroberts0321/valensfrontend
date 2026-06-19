<script lang="ts">
	import { onMount } from 'svelte';

	const serviceCards = [
		{
			title: 'Executive Protection',
			copy: 'Professional dignitary security and executive protection services for high-profile individuals.',
			href: '/services#executive-protection',
			icon: 'fa-user-shield'
		},
		{
			title: 'Executive Driver',
			copy: 'Defensive driving combined with protection capabilities for secure transportation.',
			href: '/services',
			icon: 'fa-car'
		},
		{
			title: 'Business Intelligence',
			copy: 'Comprehensive corporate security and internet threat analysis services.',
			href: '/services#business-intelligence',
			icon: 'fa-binoculars'
		},
		{
			title: 'Estate Security',
			copy: '24/7 protection, access control, and emergency response for high-value residences.',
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
		'Crisis Medicine TC2 / Stop the Bleed',
		'Crowd Management & Critical Incident Response',
		'Tennessee Armed Guard License Certification',
		'Advanced Weapon Certifications',
		'In-Custody Subject Management / Protective Methodology',
		'Emergency Communication & Site Control',
		'Surveillance, Monitoring & Observation',
		'SAPS Executive Protocol & Procedure'
	];

	const HERO_VIDEO_SRC = 'https://pub-71bcfe7a98d14f6a8549dff811efa64c.r2.dev/ScreenRecording_02-19-2025%2011-19-19_1.mp4';

	const heroTitleLines = ['Security', 'services provider', 'Professional', 'Dependable Experienced'];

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
			copy: 'Specialized explosives detection and multi-purpose K9 units with highly trained handlers.'
		},
		{
			title: 'Event Security',
			copy: 'Professional staffing for entertainment tours, concerts, and events with crowd management expertise.'
		},
		{
			title: 'Specialist Support',
			copy: 'Expert consulting, risk assessments, and customized solutions across healthcare, finance, government, and more.'
		}
	];

	/** Named gallery slots — swap src in when photos are ready */
	const gallerySlots = [
		{ label: 'Field Operations', featured: true },
		{ label: 'K9 Unit', featured: false },
		{ label: 'Event Security', featured: false },
		{ label: 'Training Exercise', featured: false },
		{ label: 'Executive Protection', featured: false }
	];
</script>

<svelte:head>
	<title>TNSAPS - Security Solutions</title>
	<meta
		name="description"
		content="Professional security provider with decades of industry experience serving TN, AL, and FL."
	/>
</svelte:head>

<!-- ─── Hero ─────────────────────────────────────────────────── -->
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
			<div class="mb-4 w-full border-t border-white/25 sm:mb-5 md:mb-6" aria-hidden="true"></div>
			<div
				class="grid min-h-[min(78svh,44rem)] items-end gap-10 px-2 pb-8 md:min-h-0 md:px-0 md:pb-10 lg:grid-cols-[minmax(0,1.15fr)_min(100%,20rem)] lg:items-end lg:gap-12 xl:min-h-[32rem] xl:grid-cols-[1fr_22.5rem]"
			>
				<div class="pl-0.5 sm:pl-0">
					<div class="mb-4 flex items-center gap-4">
						<span class="bg-brand-red h-0.5 w-12 shrink-0" aria-hidden="true"></span>
						<p class="eyebrow m-0 text-sm text-white/90">
							Licensed. Insured. Bonded. in Florida, Tennessee, and Alabama
						</p>
					</div>
					<h1
						class="font-display text-[clamp(2.4rem,7.2vw,5.8rem)] leading-[0.88] font-extrabold tracking-[0.04em] text-white uppercase"
					>
						{#each heroTitleLines as line, i (i)}
							<span class="block text-balance drop-shadow-[0_2px_32px_rgba(0,0,0,0.45)]"
								>{line}</span
							>
						{/each}
					</h1>
					<p
						class="mt-6 max-w-md text-pretty text-base leading-relaxed text-stone-200/95 md:max-w-xl md:text-lg"
					>
						Providing Site Security, Executive Protection, K9, and Security Training. Decades of Industry Experience.
					</p>
					<div class="mt-8 flex flex-wrap items-center gap-3 md:mt-10">
						<a href="/services" class="btn-primary">Discover Our Services</a>
						<a
							href="/contact"
							class="font-display border-2 border-white/90 bg-transparent px-5 py-2.5 text-base font-bold tracking-[0.1em] text-white uppercase transition hover:-translate-y-0.5 hover:border-white hover:bg-white/10"
						>
							Request a Quote
						</a>
					</div>
				</div>

				<aside
					class="flex max-h-[min(52vh,28rem)] flex-col overflow-hidden rounded-2xl border border-white/10 bg-[rgba(12,12,14,0.55)] text-white shadow-[0_24px_70px_rgba(0,0,0,0.45)] ring-1 ring-white/10 backdrop-blur-md lg:max-h-[min(64vh,34rem)] lg:justify-self-end"
				>
					<div
						class="shrink-0 border-b border-white/10 bg-[rgba(255,255,255,0.04)] px-5 py-4 md:px-6"
					>
						<p class="font-display text-xl font-bold text-white uppercase md:text-2xl">
							About S.A.P.S.
						</p>
						<p class="mt-1.5 text-sm text-stone-300">Squadron Augmented Protection Services, LLC</p>
					</div>
					<div class="min-h-0 flex-1 space-y-4 overflow-y-auto px-5 py-4 md:px-6">
						<p class="text-sm leading-6 text-stone-200">
							Primary provider of one-source security management and training.
						</p>
						<p class="font-display text-xs font-bold tracking-[0.14em] text-stone-400 uppercase">
							Upcoming Training Courses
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
							href="/training"
							class="font-display text-brand-red-bright inline-flex items-center gap-2 text-sm font-bold tracking-wider uppercase hover:text-white"
						>
							Full Course list
							<i class="fas fa-arrow-right text-xs"></i>
						</a>
					</div>
				</aside>
			</div>
		</div>

		<!-- Spec strip -->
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

<!-- ─── Critical Security Tasking ─────────────────────────────── -->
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
		<p class="mb-8 max-w-2xl text-base leading-8 text-slate-600">
			Elite professionals handling high-risk situations, providing protection for sensitive
			environments and executive security details.
		</p>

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

<!-- ─── Operations & Training Gallery ─────────────────────────── -->
<section class="bg-brand-black py-14">
	<div class="site-wrap">
		<div class="mb-8 flex items-end justify-between gap-4">
			<div>
				<p class="eyebrow">In the Field</p>
				<h2
					class="font-display mt-2 text-5xl leading-none font-extrabold text-white uppercase md:text-6xl"
				>
					Operations &amp; Training
				</h2>
			</div>
			<a
				href="/about"
				class="font-display text-brand-red-bright hidden text-xl font-bold tracking-[0.08em] uppercase hover:text-white md:inline-flex"
				>About SAPS</a
			>
		</div>

		<!-- Mobile: 2-col grid · lg: featured left + 2 right + 2 bottom -->
		<div class="grid grid-cols-2 gap-3 lg:grid-cols-3">
			<!-- Featured: full width on mobile, spans 2 cols on lg -->
			<div
				class="group relative col-span-2 flex aspect-video items-end overflow-hidden rounded-xl border border-white/8 bg-brand-panel lg:col-span-2 lg:row-span-2 lg:aspect-auto lg:min-h-[28rem]"
			>
				<div class="absolute inset-0 flex items-center justify-center text-stone-700">
					<i class="fas fa-camera text-6xl opacity-40"></i>
				</div>
				<!-- Gradient overlay -->
				<div
					class="absolute inset-0 bg-gradient-to-t from-[rgba(8,8,8,0.75)] via-transparent to-transparent"
				></div>
				<div class="relative z-10 w-full px-6 py-5">
					<span
						class="font-display inline-block border border-brand-red/60 bg-brand-red/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-brand-red-bright"
					>
						Featured
					</span>
					<p class="font-display mt-2 text-3xl font-extrabold uppercase text-white">
						Field Operations
					</p>
					<p class="mt-1 text-sm text-stone-400">Photo coming soon</p>
				</div>
			</div>

			<!-- Right column: K9 Unit -->
			<div
				class="group relative flex aspect-[4/3] items-end overflow-hidden rounded-xl border border-white/8 bg-brand-panel"
			>
				<div class="absolute inset-0 flex items-center justify-center text-stone-700">
					<i class="fas fa-camera text-4xl opacity-40"></i>
				</div>
				<div
					class="absolute inset-0 bg-gradient-to-t from-[rgba(8,8,8,0.7)] via-transparent to-transparent"
				></div>
				<div class="relative z-10 w-full px-4 py-4">
					<p class="font-display text-xl font-bold uppercase text-white">K9 Unit</p>
					<p class="text-[11px] uppercase tracking-[0.12em] text-stone-500">Photo coming soon</p>
				</div>
			</div>

			<!-- Right column: Event Security -->
			<div
				class="group relative flex aspect-[4/3] items-end overflow-hidden rounded-xl border border-white/8 bg-brand-panel"
			>
				<div class="absolute inset-0 flex items-center justify-center text-stone-700">
					<i class="fas fa-camera text-4xl opacity-40"></i>
				</div>
				<div
					class="absolute inset-0 bg-gradient-to-t from-[rgba(8,8,8,0.7)] via-transparent to-transparent"
				></div>
				<div class="relative z-10 w-full px-4 py-4">
					<p class="font-display text-xl font-bold uppercase text-white">Event Security</p>
					<p class="text-[11px] uppercase tracking-[0.12em] text-stone-500">Photo coming soon</p>
				</div>
			</div>

			<!-- Bottom row: 3 across on lg -->
			<div
				class="group relative flex aspect-[4/3] items-end overflow-hidden rounded-xl border border-white/8 bg-brand-panel"
			>
				<div class="absolute inset-0 flex items-center justify-center text-stone-700">
					<i class="fas fa-camera text-4xl opacity-40"></i>
				</div>
				<div
					class="absolute inset-0 bg-gradient-to-t from-[rgba(8,8,8,0.7)] via-transparent to-transparent"
				></div>
				<div class="relative z-10 w-full px-4 py-4">
					<p class="font-display text-xl font-bold uppercase text-white">Training Exercise</p>
					<p class="text-[11px] uppercase tracking-[0.12em] text-stone-500">Photo coming soon</p>
				</div>
			</div>
			<div
				class="group relative flex aspect-[4/3] items-end overflow-hidden rounded-xl border border-white/8 bg-brand-panel"
			>
				<div class="absolute inset-0 flex items-center justify-center text-stone-700">
					<i class="fas fa-camera text-4xl opacity-40"></i>
				</div>
				<div
					class="absolute inset-0 bg-gradient-to-t from-[rgba(8,8,8,0.7)] via-transparent to-transparent"
				></div>
				<div class="relative z-10 w-full px-4 py-4">
					<p class="font-display text-xl font-bold uppercase text-white">Executive Protection</p>
					<p class="text-[11px] uppercase tracking-[0.12em] text-stone-500">Photo coming soon</p>
				</div>
			</div>
			<div
				class="group relative col-span-2 flex aspect-[4/3] items-end overflow-hidden rounded-xl border border-white/8 bg-brand-panel sm:col-span-1 lg:col-span-1"
			>
				<div class="absolute inset-0 flex items-center justify-center text-stone-700">
					<i class="fas fa-camera text-4xl opacity-40"></i>
				</div>
				<div
					class="absolute inset-0 bg-gradient-to-t from-[rgba(8,8,8,0.7)] via-transparent to-transparent"
				></div>
				<div class="relative z-10 w-full px-4 py-4">
					<p class="font-display text-xl font-bold uppercase text-white">Site Assessment</p>
					<p class="text-[11px] uppercase tracking-[0.12em] text-stone-500">Photo coming soon</p>
				</div>
			</div>
		</div>
	</div>
</section>

<!-- ─── Training + Additional Services ────────────────────────── -->
<section class="py-10">
	<div class="site-wrap grid gap-6 xl:grid-cols-[minmax(0,1.2fr)_minmax(300px,0.8fr)]">
		<!-- Training: placeholder for dynamic content -->
		<div class="section-card-light p-6 md:p-8">
			<p class="eyebrow">Professional Security Training</p>
			<h2 class="section-heading mt-3">Field-focused security training</h2>
			<div class="mt-4 space-y-2 text-sm leading-7 text-stone-600">
				<p>Nashville, Tennessee campus &mdash; with worldwide mobile training options.</p>
				<p>
					Expertise in protection, K9 services, special operations, EOD, law enforcement, and
					intelligence operations.
				</p>
			</div>

			<!-- Dynamic training course placeholder -->
			<div
				class="mt-6 overflow-hidden rounded-xl border border-dashed border-stone-300 bg-white/70"
			>
				<div class="border-b border-stone-200 bg-white/50 px-5 py-3">
					<p
						class="font-display text-xs font-bold uppercase tracking-[0.16em] text-stone-500"
					>
						Upcoming courses
					</p>
				</div>
				<div class="grid gap-2 p-4">
					{#each trainingItems.slice(0, 3) as item (item)}
						<div
							class="flex items-center gap-3 rounded-lg border border-stone-100 bg-white px-4 py-3 opacity-40"
						>
							<i class="fas fa-graduation-cap text-brand-red shrink-0"></i>
							<p class="text-sm font-medium text-stone-800">{item}</p>
							<span
								class="ml-auto rounded-full bg-stone-100 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-stone-400"
								>Coming soon</span
							>
						</div>
					{/each}
					<div
						class="flex items-center justify-center gap-2 rounded-lg border border-dashed border-stone-200 px-4 py-4 text-stone-400"
					>
						<i class="fas fa-rotate text-sm"></i>
						<p class="text-xs font-semibold uppercase tracking-[0.12em]">
							Course catalog — dynamically loaded
						</p>
					</div>
				</div>
			</div>

			<div class="mt-6 flex flex-wrap gap-3">
				<a href="/courses" class="btn-primary">View Training Programs</a>
			</div>
		</div>

		<!-- Additional services -->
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

<!-- ─── Video Showcase ─────────────────────────────────────────── -->
<section class="bg-brand-black py-14">
	<div
		class="site-wrap grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center"
	>
		<!-- Copy -->
		<div>
			<p class="eyebrow">See Us in Action</p>
			<h2
				class="font-display mt-3 text-5xl leading-none font-extrabold text-white uppercase md:text-6xl"
			>
				Operations Showcase
			</h2>
			<p class="mt-5 max-w-sm text-base leading-8 text-stone-400">
				Watch SAPS teams execute protection details, training exercises, K9 sweeps, and event
				deployments in real operational environments.
			</p>
			<ul class="mt-6 grid gap-2">
				{#each ['Close protection details', 'K9 detection demonstrations', 'Live training exercises', 'Event security deployments'] as item (item)}
					<li class="flex items-center gap-3 text-sm text-stone-300">
						<span class="bg-brand-red h-1 w-1 shrink-0 rounded-full"></span>
						{item}
					</li>
				{/each}
			</ul>
		</div>

		<!-- Video placeholders: mobile stacked, lg side-by-side -->
		<div class="grid gap-3">
			<!-- Primary video -->
			<div
				class="group relative flex aspect-video cursor-pointer items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-brand-panel"
			>
				<div
					class="flex h-16 w-16 items-center justify-center rounded-full border-2 border-white/20 bg-white/10 transition group-hover:border-brand-red group-hover:bg-brand-red/20"
				>
					<i class="fas fa-play text-white text-xl pl-1"></i>
				</div>
				<div class="absolute bottom-0 left-0 right-0 border-t border-white/10 bg-[rgba(8,8,8,0.6)] px-5 py-4 backdrop-blur-sm">
					<p class="font-display text-base font-bold uppercase text-white">Operations Video</p>
					<p class="text-[11px] uppercase tracking-[0.12em] text-stone-500">Video coming soon</p>
				</div>
			</div>
			<!-- Secondary video -->
			<div
				class="group relative flex aspect-video cursor-pointer items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-brand-panel"
			>
				<div
					class="flex h-16 w-16 items-center justify-center rounded-full border-2 border-white/20 bg-white/10 transition group-hover:border-brand-red group-hover:bg-brand-red/20"
				>
					<i class="fas fa-play text-white text-xl pl-1"></i>
				</div>
				<div class="absolute bottom-0 left-0 right-0 border-t border-white/10 bg-[rgba(8,8,8,0.6)] px-5 py-4 backdrop-blur-sm">
					<p class="font-display text-base font-bold uppercase text-white">Training Showcase</p>
					<p class="text-[11px] uppercase tracking-[0.12em] text-stone-500">Video coming soon</p>
				</div>
			</div>
		</div>
	</div>
</section>

<!-- ─── CTA ────────────────────────────────────────────────────── -->
<section class="py-10">
	<div
		class="site-wrap overflow-hidden rounded-lg bg-[linear-gradient(135deg,#111214,#1c1f24)] text-white shadow-[0_18px_45px_rgba(15,23,42,0.18)]"
	>
		<!-- Red accent line -->
		<div class="h-1 w-full bg-gradient-to-r from-brand-red via-brand-red-bright to-brand-red"></div>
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
					Contact SAPS today to discuss your security requirements and training needs.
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
