<script lang="ts">
	import { onMount } from 'svelte';
	import { courseApi, type Course } from '$lib/api/course';

	const serviceCards = [
		{
			title: 'Executive Protection',
			copy: 'Professional dignitary security and executive protection services for high-profile individuals.',
			href: '/services#executive-protection',
			icon: 'fa-user-shield',
			image: 'https://saps.simplesaasllc.com/IMG_9695.JPG'
		},
		{
			title: 'Executive Driver',
			copy: 'Defensive driving combined with protection capabilities for secure transportation.',
			href: '/services',
			icon: 'fa-car',
			image: 'https://saps.simplesaasllc.com/IMG_5805.JPG'
		},
		{
			title: 'Business Intelligence',
			copy: 'Comprehensive corporate security and internet threat analysis services.',
			href: '/services#business-intelligence',
			icon: 'fa-binoculars',
			image: 'https://saps.simplesaasllc.com/Photo%207.jpeg'
		},
		{
			title: 'Estate Security',
			copy: '24/7 protection, access control, and emergency response for high-value residences.',
			href: '/services#estate-security',
			icon: 'fa-house',
			image: 'https://saps.simplesaasllc.com/IMG_5806.JPG'
		}
	];

	const metrics = [
		{ label: 'Tennessee License:', value: '13702' },
		{ label: 'Alabama License:', value: '00531' },
		{ label: 'Florida Class B License:', value: 'B3600280' },
		{ label: 'Florida Class DS License:', value: 'DS3600003' },
		{ label: 'State Licensed Training', value: 'Security Training' }
	];

	const HERO_VIDEO_SRC = 'https://saps.simplesaasllc.com/SAPS%20Reel.mp4';

	const GALLERY_PHOTOS = {
		fieldOperations: 'https://saps.simplesaasllc.com/Photo%207.jpeg',
		k9Unit: 'https://saps.simplesaasllc.com/Photo%203.jpg',
		eventSecurity: 'https://saps.simplesaasllc.com/IMG_5806.JPG',
		trainingExercise: 'https://saps.simplesaasllc.com/Doggo%20copy.jpeg',
		executiveProtection: 'https://saps.simplesaasllc.com/IMG_5805.JPG',
		siteAssessment: 'https://saps.simplesaasllc.com/Photo%205.jpeg'
	};

	const SHOWCASE_VIDEOS = {
		operations: 'https://saps.simplesaasllc.com/SAPS%20Reel.mp4'
	};

	const showcaseVideos = [{ label: 'Operations Video', src: SHOWCASE_VIDEOS.operations }];

	/** Track showcase clips that fail browser decode (common with iOS HEVC screen recordings) */
	let showcaseVideoErrors = $state<Record<string, boolean>>({});
	let trainingCourses = $state<Course[]>([]);
	let trainingCoursesLoading = $state(true);
	let trainingCoursesError = $state('');

	function handleShowcaseVideoError(label: string) {
		showcaseVideoErrors[label] = true;
	}

	async function loadTrainingCourses() {
		try {
			trainingCourses = await courseApi.getCourses();
			trainingCoursesError = '';
		} catch (err) {
			trainingCoursesError =
				err instanceof Error ? err.message : 'Unable to load upcoming courses.';
		} finally {
			trainingCoursesLoading = false;
		}
	}

	function getHomepageCourses(limit: number) {
		return [...trainingCourses]
			.sort((a, b) => {
				const aSchedule = courseApi.getNextSchedule(a);
				const bSchedule = courseApi.getNextSchedule(b);
				const aTime = aSchedule
					? new Date(aSchedule.start_date).getTime()
					: Number.MAX_SAFE_INTEGER;
				const bTime = bSchedule
					? new Date(bSchedule.start_date).getTime()
					: Number.MAX_SAFE_INTEGER;
				return aTime - bTime;
			})
			.slice(0, limit);
	}

	function getCourseMeta(course: Course) {
		const nextSchedule = courseApi.getNextSchedule(course);
		if (nextSchedule) {
			return `${courseApi.formatDate(nextSchedule.start_date)} · ${course.location || 'Location TBA'}`;
		}

		return course.location || 'Schedule TBA';
	}

	const heroTitleLines = [
		'Security',
		'Services Provider',
		'Professional',
		'Dependable Experienced'
	];

	let heroVideo: HTMLVideoElement | null = null;

	onMount(() => {
		void loadTrainingCourses();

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

	const gallerySlots = [
		{
			label: 'Field Operations',
			featured: true,
			layout: 'featured',
			src: GALLERY_PHOTOS.fieldOperations
		},
		{
			label: 'K9 Unit',
			layout: 'default',
			src: GALLERY_PHOTOS.k9Unit
		},
		{
			label: 'Event Security',
			layout: 'default',
			src: GALLERY_PHOTOS.eventSecurity
		},
		{
			label: 'Training Exercise',
			layout: 'default',
			src: GALLERY_PHOTOS.trainingExercise
		},
		{
			label: 'Executive Protection',
			layout: 'default',
			src: GALLERY_PHOTOS.executiveProtection
		},
		{
			label: 'Site Assessment',
			layout: 'wide-mobile',
			src: GALLERY_PHOTOS.siteAssessment
		}
	];

	const galleryLayoutClasses: Record<string, string> = {
		featured: 'col-span-2 aspect-video lg:col-span-2 lg:row-span-2 lg:aspect-auto lg:min-h-[28rem]',
		default: 'aspect-[4/3]',
		'wide-mobile': 'col-span-2 aspect-[4/3] sm:col-span-1 lg:col-span-1'
	};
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
			class="relative z-10 mx-auto flex w-[min(100%-1rem,82rem)] flex-col justify-between pt-40 pb-0 sm:pt-44 md:pt-48 md:pb-0 lg:pt-[12.5rem]"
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
						class="mt-6 max-w-md text-base leading-relaxed text-pretty text-stone-200/95 md:max-w-xl md:text-lg"
					>
						Providing Site Security, Executive Protection, K9, and Security Training. Decades of
						Industry Experience.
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
							{#if trainingCoursesLoading}
								{#each Array.from({ length: 3 }) as _, i (i)}
									<li
										class="flex items-start gap-2.5 rounded-lg border border-white/8 bg-white/[0.04] px-3 py-2.5 text-sm leading-snug text-stone-300"
									>
										<i
											class="fas fa-circle-notch text-brand-red-bright mt-0.5 shrink-0 animate-spin text-xs"
										></i>
										<span>Loading course catalog</span>
									</li>
								{/each}
							{:else if trainingCoursesError}
								<li
									class="flex items-start gap-2.5 rounded-lg border border-red-400/25 bg-red-500/10 px-3 py-2.5 text-sm leading-snug text-red-100"
								>
									<i class="fas fa-triangle-exclamation mt-0.5 shrink-0 text-xs"></i>
									<span>Course catalog is unavailable. Open the full list to retry.</span>
								</li>
							{:else if trainingCourses.length === 0}
								<li
									class="flex items-start gap-2.5 rounded-lg border border-white/8 bg-white/[0.04] px-3 py-2.5 text-sm leading-snug text-stone-300"
								>
									<i class="fas fa-calendar text-brand-red-bright mt-0.5 shrink-0 text-xs"></i>
									<span>No courses are currently listed.</span>
								</li>
							{:else}
								{#each getHomepageCourses(4) as course (course.id)}
									<li
										class="flex items-start gap-2.5 rounded-lg border border-white/8 bg-white/[0.04] px-3 py-2.5 text-sm leading-snug text-stone-200"
									>
										<i class="fas fa-check text-brand-red-bright mt-0.5 shrink-0 text-xs"></i>
										<span>{course.title}</span>
									</li>
								{/each}
							{/if}
						</ul>
						<a
							href="/courses"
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
							class="text-[0.7rem] font-semibold tracking-[0.12em] text-stone-400 uppercase md:text-xs"
						>
							{metric.label}
						</p>
						<p
							class="font-display mt-2 text-2xl leading-none font-extrabold tracking-wide text-white uppercase md:text-3xl"
						>
							{metric.value}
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
		<p class="mb-8 max-w-2xl text-base leading-8 text-black">
			Elite professionals handling high-risk situations, providing protection for sensitive
			environments and executive security details.
		</p>

		<div class="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
			{#each serviceCards as service}
				<a href={service.href} class="group section-card flex h-full flex-col bg-white">
					<div
						class="bg-brand-black relative flex min-h-40 items-end justify-between overflow-hidden p-5 text-white"
					>
						<img
							src={service.image}
							alt=""
							class="absolute inset-0 h-full w-full object-cover opacity-70 transition duration-500 group-hover:scale-105 group-hover:opacity-85"
							loading="lazy"
						/>
						<div
							class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/10"
						></div>
						<p class="font-display relative max-w-[9ch] text-3xl leading-none font-bold uppercase">
							{service.title}
						</p>
						<i
							class={`fas ${service.icon} text-brand-red-bright relative text-3xl transition group-hover:scale-105`}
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
			{#each gallerySlots as slot (slot.label)}
				<div
					class={`group bg-brand-panel relative flex items-end overflow-hidden rounded-xl border border-white/8 ${galleryLayoutClasses[slot.layout]}`}
				>
					<!-- gallerySlots: photo background from CDN -->
					<div
						class="absolute inset-0 bg-cover bg-center transition duration-500 group-hover:scale-105"
						style={`background-image: url('${slot.src}')`}
						role="img"
						aria-label={slot.label}
					></div>
					<div
						class={`absolute inset-0 bg-gradient-to-t ${slot.featured ? 'from-[rgba(8,8,8,0.75)]' : 'from-[rgba(8,8,8,0.7)]'} via-transparent to-transparent`}
					></div>
					<div class={`relative z-10 w-full ${slot.featured ? 'px-6 py-5' : 'px-4 py-4'}`}>
						{#if slot.featured}
							<span
								class="font-display border-brand-red/60 bg-brand-red/15 text-brand-red-bright inline-block border px-2.5 py-1 text-[10px] font-bold tracking-[0.18em] uppercase"
							>
								Featured
							</span>
						{/if}
						<p
							class={`font-display font-extrabold text-white uppercase ${slot.featured ? 'mt-2 text-3xl' : 'text-xl'}`}
						>
							{slot.label}
						</p>
					</div>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- ─── Training + Additional Services ────────────────────────── -->
<section class="py-10">
	<div class="site-wrap grid gap-6 xl:grid-cols-[minmax(0,1.2fr)_minmax(300px,0.8fr)]">
		<div class="section-card-light p-6 md:p-8">
			<p class="eyebrow">Professional Security Training</p>
			<h2 class="section-heading mt-3">Field-focused security training</h2>
			<div class="mt-4 space-y-2 text-sm leading-7 text-black">
				<p>Nashville, Tennessee campus &mdash; with worldwide mobile training options.</p>
				<p>
					Expertise in protection, K9 services, special operations, EOD, law enforcement, and
					intelligence operations.
				</p>
			</div>

			<div class="mt-6 overflow-hidden rounded-xl border border-stone-300 bg-white">
				<div class="border-b border-stone-200 bg-white/50 px-5 py-3">
					<p class="font-display text-xs font-bold tracking-[0.16em] text-black uppercase">
						Upcoming courses
					</p>
				</div>
				<div class="grid gap-2 p-4">
					{#if trainingCoursesLoading}
						{#each Array.from({ length: 3 }) as _, i (i)}
							<div
								class="flex items-center gap-3 rounded-lg border border-stone-100 bg-white px-4 py-3"
							>
								<i class="fas fa-circle-notch text-brand-red shrink-0 animate-spin"></i>
								<p class="text-sm font-medium text-black">Loading course catalog</p>
							</div>
						{/each}
					{:else if trainingCoursesError}
						<div
							class="flex items-center gap-3 rounded-lg border border-red-200 bg-red-50 px-4 py-3"
						>
							<i class="fas fa-triangle-exclamation shrink-0 text-red-600"></i>
							<p class="text-sm font-medium text-red-700">{trainingCoursesError}</p>
						</div>
					{:else if trainingCourses.length === 0}
						<div
							class="flex items-center gap-3 rounded-lg border border-stone-100 bg-white px-4 py-3"
						>
							<i class="fas fa-calendar text-brand-red shrink-0"></i>
							<p class="text-sm font-medium text-black">No courses are currently listed.</p>
						</div>
					{:else}
						{#each getHomepageCourses(3) as course (course.id)}
							<a
								href={`/courses/${course.id}`}
								class="group flex items-start gap-3 rounded-lg border border-stone-100 bg-white px-4 py-3 hover:border-stone-300 hover:shadow-sm"
							>
								<i class="fas fa-graduation-cap text-brand-red mt-0.5 shrink-0"></i>
								<span class="min-w-0 flex-1">
									<span
										class="group-hover:text-brand-red block text-sm font-semibold text-stone-900"
									>
										{course.title}
									</span>
									<span
										class="mt-1 block text-xs font-medium tracking-[0.08em] text-black uppercase"
									>
										{getCourseMeta(course)}
									</span>
								</span>
								<i class="fas fa-arrow-right mt-1 shrink-0 text-xs text-stone-400"></i>
							</a>
						{/each}
					{/if}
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
	<div class="site-wrap grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center">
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

		<!-- showcaseVideos: CDN-hosted showcase clips (H.264 required for Chrome/Firefox) -->
		<div class="grid gap-3">
			{#each showcaseVideos as video (video.label)}
				<figure class="bg-brand-panel overflow-hidden rounded-xl border border-white/10">
					{#if showcaseVideoErrors[video.label]}
						<div
							class="bg-brand-panel flex aspect-video flex-col items-center justify-center gap-3 px-6 text-center"
						>
							<i class="fas fa-video-slash text-3xl text-stone-500"></i>
							<p class="text-sm text-stone-400">
								This clip uses a format your browser cannot play. Re-upload as H.264 MP4 (like the
								hero reel) for universal playback.
							</p>
							<a
								href={video.src}
								target="_blank"
								rel="noopener noreferrer"
								class="font-display text-brand-red-bright text-sm font-bold tracking-wider uppercase hover:text-white"
							>
								Open video file
							</a>
						</div>
					{:else}
						<!-- svelte-ignore a11y_media_has_caption -->
						<video
							class="aspect-video w-full bg-black"
							src={video.src}
							controls
							playsinline
							preload="auto"
							title={video.label}
							onerror={() => handleShowcaseVideoError(video.label)}
						></video>
					{/if}
					<figcaption
						class="border-t border-white/10 bg-[rgba(8,8,8,0.6)] px-5 py-4 backdrop-blur-sm"
					>
						<p class="font-display text-base font-bold text-white uppercase">{video.label}</p>
					</figcaption>
				</figure>
			{/each}
		</div>
	</div>
</section>

<!-- ─── CTA ────────────────────────────────────────────────────── -->
<section class="py-10">
	<div
		class="site-wrap overflow-hidden rounded-lg bg-[linear-gradient(135deg,#111214,#1c1f24)] text-white shadow-[0_18px_45px_rgba(15,23,42,0.18)]"
	>
		<!-- Red accent line -->
		<div class="from-brand-red via-brand-red-bright to-brand-red h-1 w-full bg-gradient-to-r"></div>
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
					href="tel:+16153008415"
					class="btn-secondary border-white/15 bg-white/5 text-white hover:bg-white/10 hover:text-white"
				>
					Call (615) 300-8415
				</a>
			</div>
		</div>
	</div>
</section>
