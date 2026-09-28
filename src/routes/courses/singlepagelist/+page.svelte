<script lang="ts">
	import type { Course } from '$lib/api/course';
	import { formatDateRange, formatTimeRange } from '$lib/utils/course-format';

	let { data } = $props();

	const courses = $derived(data.courses);

	function singlePageHref(course: Course) {
		return `/courses/singlepage/${course.id}`;
	}

	function schedulesFor(course: Course) {
		return course.class_schedules ?? [];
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

<!-- singlepagelist: page header -->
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

<!-- singlepagelist: course cards with thumbnails and full details -->
<section class="site-wrap py-8 md:py-10">
	{#if courses.length === 0}
		<div class="section-card-light p-10 text-center">
			<p class="font-display text-4xl leading-none font-bold text-stone-900 uppercase">
				No Courses Available
			</p>
			<p class="mt-3 text-sm leading-7 text-stone-600">No single page course links can be shown yet.</p>
		</div>
	{:else}
		<div class="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
			{#each courses as course (course.id)}
				{@const schedules = schedulesFor(course)}
				<article class="section-card-light flex h-full flex-col overflow-hidden">
					<a href={singlePageHref(course)} class="relative block aspect-[16/10] overflow-hidden bg-[linear-gradient(135deg,rgba(199,7,5,0.8),rgba(16,16,16,0.95))]">
						{#if course.thumbnail_url}
							<img
								src={course.thumbnail_url}
								alt={course.title}
								class="h-full w-full object-cover object-center"
								onerror={(e) => {
									const target = e.currentTarget as HTMLImageElement;
									const fallback = target.nextElementSibling as HTMLElement;
									target.style.display = 'none';
									if (fallback) fallback.style.display = 'flex';
								}}
							/>
						{/if}
						<div
							class={`absolute inset-0 items-center justify-center ${course.thumbnail_url ? 'hidden' : 'flex'}`}
						>
							<i class="fas fa-graduation-cap text-5xl text-white"></i>
						</div>
						<div
							class="absolute top-4 right-4 rounded-full border border-white/10 bg-black/80 px-4 py-2 font-display text-xl font-bold tracking-[0.05em] text-white uppercase"
						>
							${course.price.toFixed(2)}
						</div>
					</a>

					<div class="flex flex-1 flex-col gap-5 p-6">
						<div class="space-y-3">
							<div class="flex flex-wrap gap-2">
								<span
									class="rounded-full border border-stone-900/10 bg-stone-900/5 px-3 py-1 text-xs font-semibold tracking-[0.12em] text-stone-700 uppercase"
								>
									{course.class_type === 'in-person' ? 'In Person' : course.class_type === 'recorded' ? 'On Demand' : 'Streaming'}
								</span>
								<span
									class="rounded-full border border-stone-900/10 bg-stone-900/5 px-3 py-1 text-xs font-semibold tracking-[0.12em] text-stone-700 uppercase"
								>
									{course.state_license}
								</span>
							</div>

							<a href={singlePageHref(course)} class="group block">
								<h2
									class="font-display group-hover:text-brand-red text-4xl leading-none font-bold tracking-[0.04em] text-stone-900 uppercase"
								>
									{course.title}
								</h2>
							</a>
							<p class="text-sm leading-6 text-stone-600">{course.short_description}</p>
						</div>

						<div class="grid gap-3 md:grid-cols-2">
							<div class="rounded-2xl border border-stone-900/10 bg-stone-900/5 p-4">
								<p class="font-display text-xl font-bold tracking-[0.05em] text-stone-900 uppercase">
									Instructor
								</p>
								<p class="mt-1 text-sm text-stone-600">{course.instructor?.name || 'TBA'}</p>
							</div>
							<div class="rounded-2xl border border-stone-900/10 bg-stone-900/5 p-4">
								<p class="font-display text-xl font-bold tracking-[0.05em] text-stone-900 uppercase">
									Location
								</p>
								<p class="mt-1 text-sm text-stone-600">{course.location || 'TBA'}</p>
							</div>
						</div>

						<div class="rounded-2xl border border-stone-900/10 bg-white/70 p-4">
							<p class="font-display text-xl font-bold tracking-[0.05em] text-stone-900 uppercase">
								Sessions
							</p>
							{#if schedules.length === 0}
								<p class="mt-2 text-sm text-stone-600">No Classes Scheduled</p>
							{:else}
								<ul class="mt-3 space-y-3">
									{#each schedules as schedule (schedule.id)}
										<li class="border-t border-stone-900/10 pt-3 first:border-t-0 first:pt-0">
											<p class="text-sm font-semibold text-stone-800">
												{formatDateRange(schedule.start_date, schedule.end_date)}
											</p>
											<p class="mt-1 text-xs text-stone-500">
												{formatTimeRange(schedule.start_date, schedule.end_date)}
											</p>
											<p class="mt-1 text-xs font-semibold tracking-[0.08em] text-brand-red uppercase">
												{schedule.unlimited_seats
													? 'Unlimited seats'
													: `${schedule.available_seats} seats available`}
											</p>
										</li>
									{/each}
								</ul>
							{/if}
						</div>

						<div class="mt-auto space-y-3">
							<a
								href={singlePageHref(course)}
								class="block rounded-md border border-brand-border bg-slate-50 px-4 py-3 font-mono text-xs break-all text-slate-700 hover:border-brand-red hover:bg-red-50"
							>
								{singlePageHref(course)}
							</a>
							<a href={singlePageHref(course)} class="btn-primary w-full">Open Checkout Page</a>
						</div>
					</div>
				</article>
			{/each}
		</div>
	{/if}
</section>
