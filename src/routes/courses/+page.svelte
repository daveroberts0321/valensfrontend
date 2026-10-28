<script lang="ts">
	import { browser } from '$app/environment';
	import { goto } from '$app/navigation';
	import { onMount } from 'svelte';
	import { addItem } from '$lib/stores/cartStore';
	import { courseApi, type Course } from '$lib/api/course';
	import CourseCard from '$lib/components/courses/CourseCard.svelte';
	import PageHero from '$lib/components/site/PageHero.svelte';
	import {
		trackAddToCart,
		trackSelectItem,
		trackViewCollection
	} from '$lib/utils/analytics';

	let courses = $state<Course[]>([]);
	let loading = $state(true);
	let error = $state('');
	let selectedStateCertification = $state('all');
	let collectionTracked = false;

	const stateCertificationOptions = $derived(
		[
			...new Set(
				courses
					.map((course) => course.state_license?.trim())
					.filter((stateLicense): stateLicense is string => Boolean(stateLicense))
			)
		].sort((a, b) => a.localeCompare(b))
	);

	const filteredCourses = $derived(
		selectedStateCertification === 'all'
			? courses
			: courses.filter((course) => course.state_license?.trim() === selectedStateCertification)
	);

	$effect(() => {
		if (
			selectedStateCertification !== 'all' &&
			!stateCertificationOptions.includes(selectedStateCertification)
		) {
			selectedStateCertification = 'all';
		}
	});

	async function loadCourses() {
		try {
			courses = await courseApi.getCourses();
			error = '';
			// view_collection_stape once the catalog is available
			if (!collectionTracked && courses.length) {
				trackViewCollection(courses);
				collectionTracked = true;
			}
		} catch (err) {
			error =
				err instanceof Error ? err.message : 'Failed to load courses. Please try again later.';
		} finally {
			loading = false;
		}
	}

	onMount(() => {
		if (browser) {
			loadCourses();
		}
	});

	function handleCourseClick(course: Course) {
		const index = filteredCourses.findIndex((c) => c.id === course.id) + 1;
		trackSelectItem(course, { index: index || 1 });
		goto(`/courses/${course.id}`);
	}

	function handleAddToCart(course: Course, event: Event) {
		event.stopPropagation();
		const selectedSchedule = courseApi.hasLimitedEnrollment(course)
			? courseApi.getNextSchedule(course)
			: undefined;
		// Mutate cart first so cart_state matches Stape add_to_cart payload
		addItem(course, selectedSchedule ?? undefined);
		trackAddToCart(course, { variantId: selectedSchedule?.id || course.id });
		goto('/cart/checkout');
	}
</script>

<svelte:head>
	<title>Available Courses - TNSAPS</title>
	<meta
		name="description"
		content="Browse available security training courses and register for upcoming classes."
	/>
</svelte:head>

<PageHero
	eyebrow="Training"
	title="Operational security courses"
	copy="Browse classes, pick a session, and enroll."
	backgroundImage="https://saps.simplesaasllc.com/Photo%205.jpeg"
	stats={[
		{ value: 'Live', label: 'Upcoming class sessions' },
		{ value: 'Licensed', label: 'State-focused training tracks' },
		{ value: 'Direct', label: 'Checkout and enrollment flow' }
	]}
/>

<!-- Custom training contact: static mailto link to lee@tnsaps.com and brent@tnsaps.com -->
<section class="pt-16">
	<div class="site-wrap">
		<div
			class="border-brand-border flex flex-col gap-5 border bg-white p-6 shadow-[0_10px_28px_rgba(15,23,42,0.06)] md:flex-row md:items-center md:justify-between"
		>
			<div>
				<p class="eyebrow">Custom Training</p>
				<h2 class="font-display mt-1 text-3xl leading-none font-bold text-stone-950 uppercase">
					Contact us for custom training
				</h2>
				<p class="mt-2 text-sm font-medium text-slate-600">
					Need training built around your team, site, or schedule? Reach out directly.
				</p>
			</div>
			<a
				href="mailto:lee@tnsaps.com,brent@tnsaps.com?subject=Custom%20Training%20Inquiry"
				class="btn-primary shrink-0"
			>
				<i class="fas fa-envelope"></i> Email
			</a>
		</div>
	</div>
</section>

<section class="pt-8">
	<div class="site-wrap">
		{#if loading}
			<div class="section-card p-12 text-center">
				<div
					class="border-t-brand-red-bright mx-auto h-12 w-12 animate-spin rounded-full border-4 border-white/10"
				></div>
				<p class="mt-5 text-sm tracking-[0.16em] text-stone-400 uppercase">Loading courses</p>
			</div>
		{:else if error}
			<div class="rounded-[1.5rem] border border-red-400/30 bg-red-500/10 p-8 text-center">
				<p class="font-display text-4xl font-bold tracking-[0.04em] text-white uppercase">
					Unable to load courses
				</p>
				<p class="mt-3 text-sm leading-7 text-red-100">{error}</p>
			</div>
		{:else if courses.length === 0}
			<div class="section-card-light p-12 text-center">
				<p class="font-display text-4xl font-bold tracking-[0.04em] text-stone-900 uppercase">
					No courses available
				</p>
				<p class="mt-3 text-sm leading-7 text-black">Check back later for new class offerings.</p>
			</div>
		{:else}
			<div
				class="border-brand-border mb-5 flex flex-col gap-4 border bg-white p-4 shadow-[0_10px_28px_rgba(15,23,42,0.06)] md:flex-row md:items-end md:justify-between"
			>
				<div>
					<p class="eyebrow">Shop By Certification</p>
					<h2 class="font-display mt-1 text-3xl leading-none font-bold text-stone-950 uppercase">
						Training catalog
					</h2>
					<p class="mt-2 text-sm font-medium text-slate-600">
						Showing {filteredCourses.length} of {courses.length} current courses.
					</p>
				</div>

				<label class="w-full md:w-72">
					<span class="field-label">State Certification</span>
					<select class="field-input mt-2" bind:value={selectedStateCertification}>
						<option value="all">All certified states</option>
						{#each stateCertificationOptions as stateCertification}
							<option value={stateCertification}>{stateCertification}</option>
						{/each}
					</select>
				</label>
			</div>

			{#if filteredCourses.length === 0}
				<div class="section-card-light p-10 text-center">
					<p class="font-display text-4xl leading-none font-bold text-stone-900 uppercase">
						No matching courses
					</p>
					<p class="mt-3 text-sm leading-7 text-black">
						Choose another certification state to see available training.
					</p>
				</div>
			{:else}
				<div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
					{#each filteredCourses as course (course.id)}
						<CourseCard {course} onView={handleCourseClick} onAddToCart={handleAddToCart} />
					{/each}
				</div>
			{/if}
		{/if}
	</div>
</section>
