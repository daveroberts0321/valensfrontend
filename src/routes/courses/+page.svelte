<!-- Courses page - displays available courses in clickable cards -->
<script lang="ts">
    import { onMount } from 'svelte';
    import { goto } from '$app/navigation';
    import { browser } from '$app/environment';
    import { courseApi, type Course, type ClassSchedule } from '$lib/api/course';
    import { addItem } from '$lib/stores/cartStore';

    // State variables
    let courses: Course[] = [];
    let loading = true;
    let error = '';

    // Debug: Log when component is created
    console.log('🏗️ Courses component created');

    // Fetch courses from API using the service
    onMount(async () => {
        console.log('🚀 Courses page onMount called');
        console.log('📊 Initial state - loading:', loading, 'courses:', courses.length, 'error:', error);
        console.log('🌐 Browser environment:', browser);
        
        try {
            console.log('🔄 About to call courseApi.getCourses()');
            courses = await courseApi.getCourses();
            console.log('✅ Successfully got courses:', courses.length);
        } catch (err) {
            console.error('❌ Error fetching courses:', err);
            error = err instanceof Error ? err.message : 'Failed to load courses. Please try again later.';
        } finally {
            console.log('🏁 Setting loading to false');
            loading = false;
        }
    });

    // Also try to fetch immediately if in browser
    if (browser) {
        console.log('🌐 Running in browser, attempting immediate fetch');
        courseApi.getCourses().then(data => {
            console.log('🚀 Immediate fetch successful:', data.length);
            courses = data;
            loading = false;
        }).catch(err => {
            console.error('💥 Immediate fetch failed:', err);
            error = err.message;
            loading = false;
        });
    }

    // Handle course card click
    function handleCourseClick(course: Course) {
        // Navigate to course detail page
        console.log('Course clicked:', course.title);
        goto(`/courses/${course.id}`);
    }

    // Handle add to cart
    function handleAddToCart(course: Course, event: Event) {
        event.stopPropagation(); // Prevent card click
        
        console.log('Adding course to cart:', course.title);
        
        // For courses with limited enrollment, get the next available schedule
        const selectedSchedule = courseApi.hasLimitedEnrollment(course) 
            ? courseApi.getNextSchedule(course) 
            : undefined;
        
        // Add item and navigate to cart
        addItem(course, selectedSchedule, () => {
            goto('/cart/checkout');
        });
        
        // Show success feedback (optional)
        console.log('✅ Course added to cart successfully');
    }
</script>

<svelte:head>
    <title>Available Courses - TNSAPS</title>
    <meta name="description" content="Browse our available security training courses and enroll today." />
</svelte:head>

<div class="container-fluid py-4 py-md-5 py-lg-5" style="background-color: var(--light-color);">
    <div class="row">
        <div class="col-12 px-3 px-md-4 px-lg-5">
            <!-- Page Header -->
            <div class="text-center mb-5">
                <h1 class="display-4 fw-bold mb-3" style="color: var(--primary-color);">Available Courses</h1>
                <p class="lead text-muted">Professional security training courses designed to enhance your skills and advance your career.</p>
            </div>

            <!-- Loading State -->
            {#if loading}
                <div class="text-center py-5">
                    <div class="spinner-border text-primary" role="status">
                        <span class="visually-hidden">Loading...</span>
                    </div>
                    <p class="mt-3 text-muted">Loading courses...</p>
                </div>
            {/if}

            <!-- Error State -->
            {#if error}
                <div class="alert alert-danger text-center" role="alert">
                    <i class="fas fa-exclamation-triangle me-2"></i>
                    {error}
                </div>
            {/if}

            <!-- Courses Grid -->
            {#if !loading && !error && courses.length > 0}
                <div class="row g-4 px-2 px-md-3 px-lg-4">
                    {#each courses as course (course.id)}
                        <div class="col-lg-4 col-md-6">
                            <div class="card course-card h-100 shadow-sm" role="button" tabindex="0" on:click={() => handleCourseClick(course)} on:keydown={(e) => e.key === 'Enter' && handleCourseClick(course)}>
                                <!-- Course Thumbnail -->
                                <div class="course-thumbnail-container">
                                    {#if course.thumbnail_url}
                                        <img 
                                            src={course.thumbnail_url} 
                                            alt={course.title}
                                            class="course-thumbnail"
                                            on:error={(e) => {
                                                const target = e.currentTarget as HTMLImageElement;
                                                const fallback = target.nextElementSibling as HTMLElement;
                                                target.style.display = 'none';
                                                if (fallback) {
                                                    fallback.style.display = 'flex';
                                                }
                                            }}
                                        />
                                    {/if}
                                    <div class="course-thumbnail-fallback" style="display: {course.thumbnail_url ? 'none' : 'flex'}">
                                        <i class="fas fa-graduation-cap fa-3x text-white"></i>
                                    </div>
                                    
                                    <!-- Price Badge -->
                                    <div class="price-badge">
                                        ${course.price.toFixed(2)}
                                    </div>
                                </div>

                                <!-- Course Content -->
                                <div class="card-body d-flex flex-column">
                                    <!-- Course Title and Description -->
                                    <h5 class="card-title text-primary mb-2">{course.title}</h5>
                                    <p class="card-text text-muted mb-3 flex-grow-1">{course.short_description}</p>

                                    <!-- Instructor Info -->
                                    <div class="instructor-info mb-3">
                                        <small class="text-muted">
                                            <i class="fas fa-user me-1"></i>
                                            Instructor: {course.instructor.name}
                                        </small>
                                    </div>

                                    <!-- Location and State License -->
                                    <div class="course-details mb-3">
                                        <small class="text-muted d-block">
                                            <i class="fas fa-map-marker-alt me-1"></i>
                                            {course.location}
                                        </small>
                                        <small class="text-muted d-block">
                                            <i class="fas fa-certificate me-1"></i>
                                            {course.state_license} License
                                        </small>
                                    </div>

                                    <!-- Schedule Information -->
                                    {#if courseApi.hasLimitedEnrollment(course)}
                                        {@const nextSchedule = courseApi.getNextSchedule(course)}
                                        {#if nextSchedule}
                                            <div class="schedule-info mb-3">
                                                <h6 class="text-success mb-2">
                                                    <i class="fas fa-calendar-alt me-1"></i>
                                                    Next Class
                                                </h6>
                                                <div class="schedule-details">
                                                    <small class="text-muted d-block">
                                                        <strong>Start:</strong> {courseApi.formatDate(nextSchedule.start_date)} at {courseApi.formatTime(nextSchedule.start_date)}
                                                    </small>
                                                    <small class="text-muted d-block">
                                                        <strong>End:</strong> {courseApi.formatDate(nextSchedule.end_date)} at {courseApi.formatTime(nextSchedule.end_date)}
                                                    </small>
                                                    <small class="text-muted d-block">
                                                        <strong>Seats Available:</strong> 
                                                        {nextSchedule.unlimited_seats ? 'Unlimited' : nextSchedule.available_seats}
                                                    </small>
                                                </div>
                                            </div>
                                        {/if}
                                    {:else}
                                        <div class="unlimited-enrollment mb-3">
                                            <h6 class="text-info mb-2">
                                                <i class="fas fa-laptop me-1"></i>
                                                Online Class
                                            </h6>
                                            <small class="text-muted">Join Now - Start anytime</small>
                                        </div>
                                    {/if}

                                    <!-- Action Buttons -->
                                    <div class="mt-auto">
                                        <div class="d-grid gap-2">
                                            <button class="btn btn-primary" on:click|stopPropagation={() => handleCourseClick(course)}>
                                                <i class="fas fa-info-circle me-2"></i>
                                                View Details
                                            </button>
                                            <button class="btn btn-outline-primary" on:click={(e) => handleAddToCart(course, e)}>
                                                <i class="fas fa-shopping-cart me-2"></i>
                                                Add to Cart
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    {/each}
                </div>
            {/if}

            <!-- No Courses State -->
            {#if !loading && !error && courses.length === 0}
                <div class="text-center py-5">
                    <i class="fas fa-graduation-cap fa-5x text-muted mb-3"></i>
                    <h3 class="text-muted">No Courses Available</h3>
                    <p class="text-muted">Check back later for new course offerings.</p>
                </div>
            {/if}
        </div>
    </div>
</div>

<style>
    /* Course Card Styles - matching website design */
    .course-card {
        cursor: pointer;
        transition: all 0.3s ease;
        border: none;
        border-radius: 0;
        overflow: hidden;
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    }

    .course-card:hover,
    .course-card:focus {
        transform: translateY(-5px);
        box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1) !important;
        outline: none;
    }

    .course-card:focus {
        outline: 2px solid var(--primary-color);
        outline-offset: 2px;
    }

    /* Thumbnail Container */
    .course-thumbnail-container {
        position: relative;
        aspect-ratio: 16/9;
        min-height: 180px;
        max-height: 250px;
        overflow: hidden;
        background: linear-gradient(135deg, var(--primary-color), #1a1a1a);
    }

    .course-thumbnail {
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: center top;
        transition: transform 0.3s ease;
    }

    .course-card:hover .course-thumbnail {
        transform: scale(1.05);
    }

    .course-thumbnail-fallback {
        width: 100%;
        height: 100%;
        background: linear-gradient(135deg, var(--primary-color), #1a1a1a);
        display: flex;
        align-items: center;
        justify-content: center;
    }

    /* Price Badge */
    .price-badge {
        position: absolute;
        top: 15px;
        right: 15px;
        background: var(--secondary-color);
        color: white;
        padding: 8px 12px;
        border-radius: 20px;
        font-weight: bold;
        font-size: 0.9rem;
        backdrop-filter: blur(10px);
    }

    /* Schedule Info */
    .schedule-info {
        background: var(--light-color);
        padding: 15px;
        border-radius: 10px;
        border-left: 4px solid var(--secondary-color);
    }

    .schedule-details {
        font-size: 0.85rem;
    }

    /* Unlimited Enrollment */
    .unlimited-enrollment {
        background: #e3f2fd;
        padding: 15px;
        border-radius: 10px;
        border-left: 4px solid var(--primary-color);
    }

    /* Instructor Info */
    .instructor-info {
        padding: 10px;
        background: var(--light-color);
        border-radius: 8px;
        border-left: 3px solid var(--primary-color);
    }

    /* Course Details */
    .course-details {
        font-size: 0.85rem;
    }

    /* Responsive adjustments */
    @media (max-width: 768px) {
        .course-thumbnail-container {
            min-height: 150px;
            max-height: 200px;
        }
        
        .price-badge {
            font-size: 0.8rem;
            padding: 6px 10px;
        }
    }

    @media (max-width: 576px) {
        .course-thumbnail-container {
            min-height: 140px;
            max-height: 180px;
        }
    }

    /* Card body flex layout */
    .card-body {
        padding: 1.5rem;
    }

    /* Button hover effects - matching website design */
    .btn-primary {
        border-radius: 0;
        font-weight: 600;
        transition: all 0.3s ease;
        background-color: var(--secondary-color);
        border-color: var(--secondary-color);
    }

    .btn-primary:hover {
        transform: translateY(-2px);
        box-shadow: 0 5px 15px rgba(173, 20, 20, 0.3);
        background-color: #c10000;
        border-color: #c10000;
    }
</style>
