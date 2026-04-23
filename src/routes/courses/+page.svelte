<script lang="ts">
    import { browser } from '$app/environment';
    import { goto } from '$app/navigation';
    import { onMount } from 'svelte';
    import { addItem } from '$lib/stores/cartStore';
    import { courseApi, type Course } from '$lib/api/course';
    import CourseCard from '$lib/components/courses/CourseCard.svelte';
    import PageHero from '$lib/components/site/PageHero.svelte';

    let courses = $state<Course[]>([]);
    let loading = $state(true);
    let error = $state('');

    async function loadCourses() {
        try {
            courses = await courseApi.getCourses();
            error = '';
        } catch (err) {
            error = err instanceof Error ? err.message : 'Failed to load courses. Please try again later.';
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
        goto(`/courses/${course.id}`);
    }

    function handleAddToCart(course: Course, event: Event) {
        event.stopPropagation();
        const selectedSchedule = courseApi.hasLimitedEnrollment(course) ? courseApi.getNextSchedule(course) : undefined;
        addItem(course, selectedSchedule ?? undefined, () => {
            goto('/cart/checkout');
        });
    }
</script>

<svelte:head>
    <title>Available Courses - TNSAPS</title>
    <meta name="description" content="Browse available security training courses and register for upcoming classes." />
</svelte:head>

<PageHero
    eyebrow="Training"
    title="Security courses with operational focus"
    copy="Browse current class offerings, review upcoming sessions, and enroll directly from the catalog."
    stats={[
        { value: 'Live', label: 'Upcoming class sessions' },
        { value: 'Licensed', label: 'State-focused training tracks' },
        { value: 'Direct', label: 'Checkout and enrollment flow' }
    ]}
/>

<section class="pt-16">
    <div class="site-wrap">
        {#if loading}
            <div class="section-card p-12 text-center">
                <div class="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-white/10 border-t-rc-red-bright"></div>
                <p class="mt-5 text-sm uppercase tracking-[0.16em] text-stone-400">Loading courses</p>
            </div>
        {:else if error}
            <div class="rounded-[1.5rem] border border-red-400/30 bg-red-500/10 p-8 text-center">
                <p class="font-display text-4xl font-bold uppercase tracking-[0.04em] text-white">Unable to load courses</p>
                <p class="mt-3 text-sm leading-7 text-red-100">{error}</p>
            </div>
        {:else if courses.length === 0}
            <div class="section-card-light p-12 text-center">
                <p class="font-display text-4xl font-bold uppercase tracking-[0.04em] text-stone-900">No courses available</p>
                <p class="mt-3 text-sm leading-7 text-stone-600">Check back later for new class offerings.</p>
            </div>
        {:else}
            <div class="grid gap-5 xl:grid-cols-3 md:grid-cols-2">
                {#each courses as course (course.id)}
                    <CourseCard course={course} onView={handleCourseClick} onAddToCart={handleAddToCart} />
                {/each}
            </div>
        {/if}
    </div>
</section>
