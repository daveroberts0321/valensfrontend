<script lang="ts">
	import type { Course } from '$lib/api/course';
	import { courseApi } from '$lib/api/course';

	let {
		course,
		onView,
		onAddToCart
	}: {
		course: Course;
		onView: (course: Course) => void;
		onAddToCart: (course: Course, event: Event) => void;
	} = $props();

	const classTypeLabel = $derived(
		course.class_type === 'in-person'
			? 'In Person'
			: course.class_type === 'recorded' || course.class_type === 'online'
				? 'On Demand'
				: 'Streaming'
	);

	const nextSchedule = $derived(courseApi.getNextSchedule(course));
	const hasLimitedEnrollment = $derived(courseApi.hasLimitedEnrollment(course));
	const hasSchedules = $derived((course.class_schedules ?? []).length > 0);
</script>

<div
	class="section-card-light group hover:border-brand-red/40 flex h-full cursor-pointer flex-col overflow-hidden bg-white transition hover:-translate-y-1 hover:shadow-[0_18px_38px_rgba(15,23,42,0.12)]"
	role="button"
	tabindex="0"
	onclick={() => onView(course)}
	onkeydown={(e) => e.key === 'Enter' && onView(course)}
>
	<div
		class="relative aspect-[16/8.5] overflow-hidden bg-[linear-gradient(135deg,rgba(199,7,5,0.82),rgba(16,16,16,0.96))]"
	>
		{#if course.thumbnail_url}
			<img
				src={course.thumbnail_url}
				alt={course.title}
				class="h-full w-full object-cover object-center transition duration-300 group-hover:scale-105"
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
			<i class="fas fa-graduation-cap text-4xl text-white"></i>
		</div>
		<div
			class="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/80 to-transparent"
		></div>
		<div
			class="bg-brand-red font-display absolute top-3 left-3 rounded px-3 py-1.5 text-sm font-bold tracking-[0.1em] text-white uppercase"
		>
			{course.state_license}
		</div>
		<div
			class="font-display absolute right-3 bottom-3 bg-black/90 px-3 py-2 text-2xl leading-none font-bold tracking-[0.04em] text-white uppercase"
		>
			${course.price.toFixed(2)}
		</div>
	</div>

	<div class="flex flex-1 flex-col p-4">
		<div class="flex flex-wrap items-center gap-2">
			<span
				class="border border-stone-900/10 bg-stone-900/5 px-2.5 py-1 text-[0.7rem] font-bold tracking-[0.12em] text-black uppercase"
			>
				{classTypeLabel}
			</span>
			<span
				class="border border-stone-900/10 bg-white px-2.5 py-1 text-[0.7rem] font-bold tracking-[0.12em] text-black uppercase"
			>
				State Certified
			</span>
		</div>

		<h2
			class="font-display group-hover:text-brand-red mt-3 line-clamp-2 min-h-[3.25rem] text-3xl leading-[0.95] font-bold tracking-[0.04em] text-stone-950 uppercase transition"
		>
			{course.title}
		</h2>
		<p class="text-brand-copy/75 mt-2 line-clamp-2 min-h-10 text-sm leading-5">
			{course.short_description}
		</p>

		<div class="border-brand-border mt-4 grid gap-2 border-y py-3 text-sm">
			<div class="flex items-center justify-between gap-3">
				<span class="font-display text-xs font-bold tracking-[0.14em] text-slate-500 uppercase"
					>Location</span
				>
				<span class="truncate font-semibold text-stone-950">{course.location || 'TBA'}</span>
			</div>
			<div class="flex items-center justify-between gap-3">
				<span class="font-display text-xs font-bold tracking-[0.14em] text-slate-500 uppercase"
					>Next</span
				>
				<span class="text-right font-semibold text-stone-950">
					{#if !hasSchedules}
						No Classes Scheduled
					{:else if hasLimitedEnrollment && nextSchedule}
						{courseApi.formatDate(nextSchedule.start_date)}
					{:else}
						Start Immediately
					{/if}
				</span>
			</div>
		</div>

		{#if hasLimitedEnrollment && nextSchedule}
			<p class="text-brand-red mt-3 text-xs font-bold tracking-[0.12em] uppercase">
				{nextSchedule.unlimited_seats
					? 'Unlimited seats'
					: `${nextSchedule.available_seats} seats available`}
			</p>
		{:else}
			<p class="text-brand-red mt-3 text-xs font-bold tracking-[0.12em] uppercase">
				Checkout available now
			</p>
		{/if}

		<div class="mt-auto grid grid-cols-[0.8fr_1fr] gap-2 pt-4">
			<button
				type="button"
				class="btn-dark min-h-10 px-3 text-sm"
				onclick={(e) => {
					e.stopPropagation();
					onView(course);
				}}
			>
				Details
			</button>
			<button
				type="button"
				class="btn-primary min-h-10 px-3 text-sm shadow-[0_8px_18px_rgba(199,7,5,0.18)]"
				onclick={(e) => onAddToCart(course, e)}
			>
				Add to Cart
			</button>
		</div>
	</div>
</div>
