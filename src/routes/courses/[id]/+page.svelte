<script lang="ts">
    import { browser } from '$app/environment';
    import { goto } from '$app/navigation';
    import { onMount } from 'svelte';
    import { addItem } from '$lib/stores/cartStore';
    import { courseApi, type ClassSchedule, type Course } from '$lib/api/course';
    import CourseDetailView from '$lib/components/courses/CourseDetailView.svelte';
    import { trackAddToCart, trackCoursePageView } from '$lib/utils/analytics';

    let { data } = $props();

    const courseId = data.courseId;

    let course = $state<Course | null>(null);
    let loading = $state(true);
    let error = $state('');
    let selectedSchedule = $state<ClassSchedule | null>(null);
    let showAllSchedules = $state(false);

    onMount(async () => {
        if (!browser) return;

        if (!courseId) {
            error = 'Course ID not found';
            loading = false;
            return;
        }

        try {
            course = await courseApi.getCourseById(courseId);
            if (course?.class_schedules?.length) {
                selectedSchedule = course.class_schedules[0];
            }
            // page_view_stape + view_item_stape with full course product fields
            if (course) {
                trackCoursePageView(course);
            }
        } catch (err) {
            error = err instanceof Error ? err.message : 'Failed to load course details';
        } finally {
            loading = false;
        }
    });

    function handleAddToCart() {
        if (!course) return;

        // Mutate cart first so cart_state matches Stape add_to_cart payload
        addItem(course, selectedSchedule || undefined);
        trackAddToCart(course, { variantId: selectedSchedule?.id || course.id });
        goto('/cart/checkout');
    }

    function selectSchedule(schedule: ClassSchedule) {
        selectedSchedule = schedule;
    }

    function toggleAllSchedules() {
        showAllSchedules = !showAllSchedules;
    }
</script>

<svelte:head>
    <title>{course?.title || 'Course Details'} - TNSAPS</title>
    <meta name="description" content={course?.short_description || 'Professional security training course'} />
</svelte:head>

{#if loading}
    <section class="pt-16">
        <div class="site-wrap">
            <div class="section-card p-12 text-center">
                <div class="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-white/10 border-t-brand-red-bright"></div>
                <p class="mt-5 text-sm uppercase tracking-[0.16em] text-stone-400">Loading course details</p>
            </div>
        </div>
    </section>
{:else if error}
    <section class="pt-16">
        <div class="site-wrap">
            <div class="rounded-[1.5rem] border border-red-400/30 bg-red-500/10 p-8 text-center">
                <p class="font-display text-4xl font-bold uppercase tracking-[0.04em] text-white">Course unavailable</p>
                <p class="mt-3 text-sm leading-7 text-red-100">{error}</p>
            </div>
        </div>
    </section>
{:else if course}
    <CourseDetailView
        {course}
        {selectedSchedule}
        {showAllSchedules}
        onSelectSchedule={selectSchedule}
        onToggleAllSchedules={toggleAllSchedules}
        onAddToCart={handleAddToCart}
    />
{/if}
