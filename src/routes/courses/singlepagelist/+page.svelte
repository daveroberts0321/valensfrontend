<script lang="ts">
	import type { Course } from '$lib/api/course';
	import { formatDateRange } from '$lib/utils/course-format';

	let { data } = $props();

	const courses: Course[] = data.courses;

	function singlePageHref(course: Course) {
		return `/courses/singlepage/${course.id}`;
	}
</script>

<svelte:head>
	<title>Single Page Course Links | SAPS Security Training</title>
	<meta
		name="description"
		content="Unlisted SAPS course link directory for direct single-page course checkout URLs."
	/>
	<meta name="robots" content="noindex, nofollow" />
</svelte:head>

<section class="bg-brand-black text-white">
	<div class="site-wrap py-10 md:py-14">
		<p class="eyebrow">Unlisted Utility</p>
		<h1 class="mt-3 max-w-4xl text-5xl leading-none font-extrabold text-white md:text-7xl">
			Single Page Course Links
		</h1>
		<p class="mt-5 max-w-3xl text-base leading-7 text-stone-300 md:text-lg">
			Direct landing-page checkout URLs for social campaigns, SEO checks, and course-specific sharing.
		</p>
	</div>
</section>

<section class="site-wrap py-8 md:py-10">
	{#if courses.length === 0}
		<div class="section-card-light p-10 text-center">
			<p class="font-display text-4xl leading-none font-bold text-stone-900 uppercase">
				No Courses Available
			</p>
			<p class="mt-3 text-sm leading-7 text-stone-600">No single page course links can be shown yet.</p>
		</div>
	{:else}
		<div class="grid gap-4">
			{#each courses as course (course.id)}
				<article class="section-card bg-white">
					<div class="grid gap-0 lg:grid-cols-[15rem_minmax(0,1fr)_auto]">
						<a href={singlePageHref(course)} class="block bg-brand-panel">
							{#if course.thumbnail_url}
								<img
									src={course.thumbnail_url}
									alt={course.title}
									class="h-48 w-full object-cover lg:h-full"
								/>
							{:else}
								<div class="flex h-48 items-center justify-center text-white lg:h-full">
									<i class="fas fa-shield-halved text-5xl"></i>
								</div>
							{/if}
						</a>

						<div class="p-5 md:p-6">
							<div class="flex flex-wrap gap-2">
								<span
									class="rounded-sm border border-stone-900/10 bg-stone-900/5 px-3 py-1 text-xs font-bold tracking-[0.12em] text-stone-700 uppercase"
								>
									{course.state_license}
								</span>
								<span
									class="rounded-sm border border-stone-900/10 bg-stone-900/5 px-3 py-1 text-xs font-bold tracking-[0.12em] text-stone-700 uppercase"
								>
									{course.class_type === 'in-person' ? 'In Person' : 'Streaming'}
								</span>
							</div>

							<a href={singlePageHref(course)} class="group mt-4 block">
								<h2
									class="group-hover:text-brand-red text-4xl leading-none font-extrabold tracking-[0.04em] text-stone-950 uppercase"
								>
									{course.title}
								</h2>
							</a>
							<p class="mt-3 max-w-3xl text-sm leading-6 text-stone-600">
								{course.short_description}
							</p>

							<div class="mt-5 grid gap-3 text-sm text-stone-600 md:grid-cols-3">
								<p>
									<span class="field-label block text-stone-500">Instructor</span>
									{course.instructor.name}
								</p>
								<p>
									<span class="field-label block text-stone-500">Location</span>
									{course.location}
								</p>
								<p>
									<span class="field-label block text-stone-500">Next Session</span>
									{#if course.class_schedules[0]}
										{formatDateRange(course.class_schedules[0].start_date, course.class_schedules[0].end_date)}
									{:else}
										Online enrollment
									{/if}
								</p>
							</div>

							<a
								href={singlePageHref(course)}
								class="mt-5 block rounded-md border border-brand-border bg-slate-50 px-4 py-3 font-mono text-xs text-slate-700 hover:border-brand-red hover:bg-red-50"
							>
								{singlePageHref(course)}
							</a>
						</div>

						<div
							class="flex flex-col justify-between gap-4 border-t border-brand-border bg-brand-sand p-5 lg:min-w-52 lg:border-t-0 lg:border-l"
						>
							<div>
								<p class="field-label text-stone-500">Price</p>
								<p class="font-display text-brand-red mt-1 text-4xl leading-none font-extrabold">
									${course.price.toFixed(2)}
								</p>
							</div>
							<a href={singlePageHref(course)} class="btn-primary w-full">Open Page</a>
						</div>
					</div>
				</article>
			{/each}
		</div>
	{/if}
</section>
