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
</script>

<div
    class="section-card-light group flex h-full cursor-pointer flex-col overflow-hidden"
    role="button"
    tabindex="0"
    onclick={() => onView(course)}
    onkeydown={(e) => e.key === 'Enter' && onView(course)}
>
    <div class="relative aspect-[16/10] overflow-hidden bg-[linear-gradient(135deg,rgba(199,7,5,0.8),rgba(16,16,16,0.95))]">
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
        <div class={`absolute inset-0 items-center justify-center ${course.thumbnail_url ? 'hidden' : 'flex'}`}>
            <i class="fas fa-graduation-cap text-5xl text-white"></i>
        </div>
        <div class="absolute right-4 top-4 rounded-full border border-white/10 bg-black/80 px-4 py-2 font-display text-xl font-bold uppercase tracking-[0.05em] text-white">
            ${course.price.toFixed(2)}
        </div>
    </div>

    <div class="flex flex-1 flex-col gap-5 p-6">
        <div class="space-y-3">
            <div class="flex flex-wrap gap-2">
                <span class="rounded-full border border-stone-900/10 bg-stone-900/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-stone-700">
                    {course.class_type === 'in-person' ? 'In Person' : course.class_type === 'recorded' ? 'On Demand' : 'Streaming'}
                </span>
                <span class="rounded-full border border-stone-900/10 bg-stone-900/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-stone-700">
                    {course.state_license}
                </span>
            </div>

            <h2 class="font-display text-4xl font-bold uppercase leading-none tracking-[0.04em] text-stone-900">{course.title}</h2>
            <p class="line-clamp-2 text-sm leading-6 text-stone-600">{course.short_description}</p>
        </div>

        <div class="grid gap-3 md:grid-cols-2">
            <div class="rounded-2xl border border-stone-900/10 bg-stone-900/5 p-4">
                <p class="font-display text-xl font-bold uppercase tracking-[0.05em] text-stone-900">Instructor</p>
                <p class="mt-1 text-sm text-stone-600">{course.instructor.name}</p>
            </div>
            <div class="rounded-2xl border border-stone-900/10 bg-stone-900/5 p-4">
                <p class="font-display text-xl font-bold uppercase tracking-[0.05em] text-stone-900">Location</p>
                <p class="mt-1 text-sm text-stone-600">{course.location}</p>
            </div>
        </div>

        {#if (course.class_schedules ?? []).length === 0}
            <div class="rounded-2xl border border-stone-900/10 bg-white/70 p-4">
                <p class="font-display text-xl font-bold uppercase tracking-[0.05em] text-stone-900">Availability</p>
                <p class="mt-1 text-sm text-stone-600">No Classes Scheduled</p>
            </div>
        {:else if courseApi.hasLimitedEnrollment(course)}
            {@const nextSchedule = courseApi.getNextSchedule(course)}
            {#if nextSchedule}
                <div class="rounded-2xl border border-stone-900/10 bg-white/70 p-4">
                    <p class="font-display text-xl font-bold uppercase tracking-[0.05em] text-stone-900">Next Session</p>
                    <p class="mt-1 text-sm text-stone-600">{courseApi.formatDate(nextSchedule.start_date)} at {courseApi.formatTime(nextSchedule.start_date)}</p>
                    <p class="mt-1 text-sm font-semibold uppercase tracking-[0.08em] text-brand-red">
                        {nextSchedule.unlimited_seats ? 'Unlimited seats' : `${nextSchedule.available_seats} seats available`}
                    </p>
                </div>
            {/if}
        {:else}
            <div class="rounded-2xl border border-stone-900/10 bg-white/70 p-4">
                <p class="font-display text-xl font-bold uppercase tracking-[0.05em] text-stone-900">Availability</p>
                <p class="mt-1 text-sm text-stone-600">Start training immediately.</p>
            </div>
        {/if}

        <div class="mt-auto flex flex-wrap gap-3">
            <button type="button" class="btn-dark" onclick={(e) => { e.stopPropagation(); onView(course); }}>
                View Details
            </button>
            <button type="button" class="btn-primary" onclick={(e) => onAddToCart(course, e)}>
                Add to Cart
            </button>
        </div>
    </div>
</div>
