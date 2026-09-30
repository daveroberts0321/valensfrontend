<script lang="ts">
    import type { ClassSchedule, Course } from '$lib/api/course';
    import { formatDateRange, formatTimeRange } from '$lib/utils/course-format';

    let {
        course,
        selectedSchedule,
        showAllSchedules,
        onSelectSchedule,
        onToggleAllSchedules,
        onAddToCart
    }: {
        course: Course;
        selectedSchedule: ClassSchedule | null;
        showAllSchedules: boolean;
        onSelectSchedule: (schedule: ClassSchedule) => void;
        onToggleAllSchedules: () => void;
        onAddToCart: () => void;
    } = $props();

    const schedules = $derived(course.class_schedules ?? []);
</script>

<section class="pt-10 md:pt-14">
    <div class="site-wrap grid gap-6 xl:grid-cols-[minmax(0,1.1fr)_minmax(340px,0.9fr)]">
        <div class="section-card overflow-hidden">
            <div class="relative aspect-[4/3] bg-[linear-gradient(135deg,rgba(199,7,5,0.75),rgba(10,10,10,0.94))]">
                {#if course.thumbnail_url}
                    <img src={course.thumbnail_url} alt={course.title} class="h-full w-full object-cover object-center" />
                {:else}
                    <div class="flex h-full items-center justify-center">
                        <i class="fas fa-graduation-cap text-7xl text-white"></i>
                    </div>
                {/if}
            </div>
        </div>

        <div class="section-card-light p-7 md:p-8">
            <div class="flex flex-wrap gap-2">
                <span class="rounded-full border border-stone-900/10 bg-stone-900/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-black">{course.state_license}</span>
                <span class="rounded-full border border-stone-900/10 bg-stone-900/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-black">
                    {course.class_type === 'in-person' ? 'In Person' : course.class_type === 'recorded' ? 'On Demand' : course.class_type === 'online' ? 'Online Only' : 'Streaming'}
                </span>
            </div>

            <h1 class="mt-4 font-display text-5xl font-bold uppercase leading-none tracking-[0.04em] text-stone-900 md:text-6xl">
                {course.title}
            </h1>
            <p class="mt-4 text-lg leading-8 text-black">{course.short_description}</p>

            <div class="mt-6 flex items-end gap-3">
                <span class="font-display text-6xl font-bold uppercase leading-none tracking-[0.04em] text-brand-red">${course.price.toFixed(2)}</span>
                <span class="pb-1 text-sm uppercase tracking-[0.14em] text-black">Per course</span>
            </div>

            <div class="mt-6 grid gap-3 md:grid-cols-3">
                <div class="rounded-2xl border border-stone-900/10 bg-white/70 p-4">
                    <p class="font-display text-xl font-bold uppercase tracking-[0.05em] text-stone-900">Instructor</p>
                    <p class="mt-1 text-sm text-black">{course.instructors?.[0]?.name ?? 'TBA'}</p>
                </div>
                <div class="rounded-2xl border border-stone-900/10 bg-white/70 p-4">
                    <p class="font-display text-xl font-bold uppercase tracking-[0.05em] text-stone-900">Location</p>
                    <p class="mt-1 text-sm text-black">{course.location}</p>
                </div>
                <div class="rounded-2xl border border-stone-900/10 bg-white/70 p-4">
                    <p class="font-display text-xl font-bold uppercase tracking-[0.05em] text-stone-900">Format</p>
                    <p class="mt-1 text-sm text-black">{course.class_type === 'in-person' ? 'Classroom training' : course.class_type === 'recorded' ? 'Recorded instruction, watch anytime' : course.class_type === 'online' ? 'Self-paced online course' : 'Remote live instruction'}</p>
                </div>
            </div>

            <div class="mt-8 rounded-[1.25rem] border border-stone-900/10 bg-stone-950 p-6 text-white">
                <p class="eyebrow">{course.class_type === 'online' ? 'Course Access' : 'Select Session'}</p>
                {#if course.class_type === 'online'}
                    <div class="mt-4 rounded-[1rem] border border-white/10 bg-white/[0.03] p-4">
                        <p class="font-display text-2xl font-bold uppercase tracking-[0.04em]">Self-paced online</p>
                        <p class="mt-1 text-sm text-stone-300">Start after enrollment and continue from your student dashboard.</p>
                        <p class="mt-2 text-xs font-semibold uppercase tracking-[0.12em] text-stone-400">Slides, readings, video, and assessments</p>
                    </div>
                {:else if schedules.length > 0}
                    <div class="mt-4 grid gap-3">
                        {#each schedules.slice(0, showAllSchedules ? schedules.length : 3) as schedule}
                            <button
                                type="button"
                                class={`rounded-[1rem] border p-4 text-left transition ${
                                    selectedSchedule?.id === schedule.id
                                        ? 'border-brand-red-bright bg-brand-red/15'
                                        : 'border-white/10 bg-white/[0.03] hover:border-white/20 hover:bg-white/[0.06]'
                                }`}
                                onclick={() => onSelectSchedule(schedule)}
                            >
                                <p class="font-display text-2xl font-bold uppercase tracking-[0.04em]">{formatDateRange(schedule.start_date, schedule.end_date)}</p>
                                <p class="mt-1 text-sm text-stone-300">{formatTimeRange(schedule.start_date, schedule.end_date)}</p>
                                <p class="mt-2 text-xs font-semibold uppercase tracking-[0.12em] text-stone-400">
                                    {schedule.unlimited_seats ? 'Unlimited enrollment' : `${schedule.available_seats} seats available`}
                                </p>
                            </button>
                        {/each}
                    </div>

                    {#if schedules.length > 3}
                        <button type="button" class="mt-4 text-sm font-semibold uppercase tracking-[0.14em] text-brand-red-bright" onclick={onToggleAllSchedules}>
                            {showAllSchedules ? 'Show Fewer Sessions' : `Show All ${schedules.length} Sessions`}
                        </button>
                    {/if}
                {:else}
                    <p class="mt-4 text-sm text-stone-300">No Classes Scheduled</p>
                {/if}

                <div class="mt-6 rounded-[1rem] border border-white/10 bg-white/[0.04] p-4">
                    {#if selectedSchedule}
                        <p class="text-xs font-semibold uppercase tracking-[0.14em] text-stone-400">Selected Session</p>
                        <p class="mt-2 font-display text-2xl font-bold uppercase tracking-[0.04em]">
                            {formatDateRange(selectedSchedule.start_date, selectedSchedule.end_date)}
                        </p>
                        <p class="mt-1 text-sm text-stone-300">{formatTimeRange(selectedSchedule.start_date, selectedSchedule.end_date)}</p>
                    {:else}
                        <p class="text-sm text-stone-300">{course.class_type === 'online' ? 'Enrollment unlocks the online course in your student dashboard.' : 'Select a session to continue to checkout.'}</p>
                    {/if}
                </div>

                <button type="button" class="btn-primary mt-6 w-full" onclick={onAddToCart} disabled={course.class_type !== 'online' && !selectedSchedule}>
                    Add to Cart - ${course.price.toFixed(2)}
                </button>
                <p class="mt-3 text-center text-xs uppercase tracking-[0.14em] text-black">Secure checkout and instant registration confirmation</p>
            </div>
        </div>
    </div>

    <div class="site-wrap mt-8 grid gap-6 xl:grid-cols-[minmax(0,1.15fr)_minmax(280px,0.85fr)]">
        <article class="section-card-light p-7 md:p-8">
            <p class="eyebrow">Course Breakdown</p>
            <div class="prose prose-stone mt-5 max-w-none prose-headings:font-display prose-headings:uppercase prose-headings:tracking-[0.04em] prose-p:leading-8">
                {@html course.long_description || course.short_description}
            </div>
        </article>

        <aside class="grid gap-6">
            <div class="section-card p-6">
                <p class="eyebrow">Schedule Overview</p>
                <div class="mt-4 grid gap-3">
                    {#each schedules as schedule}
                        <div class="rounded-[1rem] border border-white/10 bg-white/[0.03] p-4">
                            <p class="font-display text-2xl font-bold uppercase tracking-[0.04em] text-white">
                                {formatDateRange(schedule.start_date, schedule.end_date)}
                            </p>
                            <p class="mt-1 text-sm text-stone-300">{formatTimeRange(schedule.start_date, schedule.end_date)}</p>
                            <p class="mt-2 text-xs font-semibold uppercase tracking-[0.12em] text-black">
                                {schedule.unlimited_seats ? 'Unlimited enrollment' : `${schedule.available_seats} seats available`}
                            </p>
                        </div>
                    {:else}
                        <p class="text-sm text-stone-300">{course.class_type === 'online' ? 'Self-paced course available after enrollment.' : 'No Classes Scheduled'}</p>
                    {/each}
                </div>
            </div>

            <div class="section-card p-6">
                <p class="eyebrow">Lead Instructor</p>
                <div class="mt-4 flex items-start gap-4">
                    <div class="flex h-16 w-16 items-center justify-center rounded-full border border-white/10 bg-white/[0.04]">
                        <i class="fas fa-user-shield text-2xl text-white"></i>
                    </div>
                    <div>
                        <p class="font-display text-3xl font-bold uppercase tracking-[0.04em] text-white">{course.instructors?.[0]?.name ?? 'TBA'}</p>
                        <p class="mt-2 text-sm leading-7 text-stone-300">
                            Operational instruction for licensing, readiness, and response.
                        </p>
                    </div>
                </div>
            </div>
        </aside>
    </div>
</section>
