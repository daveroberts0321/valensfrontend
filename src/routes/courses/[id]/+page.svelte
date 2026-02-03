<!-- Course Detail Page - Ecommerce-style product page with enrollment -->
<script lang="ts">
    import { onMount } from 'svelte';
    import { page } from '$app/stores';
    import { goto } from '$app/navigation';
    import { browser } from '$app/environment';
    import { courseApi, type Course, type ClassSchedule } from '$lib/api/course';
    import { addItem } from '$lib/stores/cartStore';

    // Get course ID from URL params
    const courseId = $page.params.id;

    // State variables
    let course: Course | null = null;
    let loading = true;
    let error = '';
    let selectedSchedule: ClassSchedule | null = null;
    let showAllSchedules = false;

    // Debug: Log when component is created
    console.log('🏗️ Course Detail component created for ID:', courseId);

    // Fetch course details
    onMount(async () => {
        console.log('🚀 Course Detail onMount called');
        
        if (!browser) {
            console.log('❌ Not in browser, skipping fetch');
            return;
        }

        if (!courseId) {
            error = 'Course ID not found';
            loading = false;
            return;
        }

        try {
            console.log('🔄 Fetching course details for ID:', courseId);
            const courses = await courseApi.getCourses();
            course = courses.find(c => c.id === courseId) || null;
            
            if (!course) {
                error = 'Course not found';
            } else {
                console.log('✅ Course found:', course.title);
                // Set first available schedule as default
                if (course.class_schedules && course.class_schedules.length > 0) {
                    selectedSchedule = course.class_schedules[0];
                }
            }
        } catch (err) {
            console.error('❌ Error fetching course:', err);
            error = err instanceof Error ? err.message : 'Failed to load course details';
        } finally {
            loading = false;
        }
    });

    // Handle add to cart
    function handleAddToCart() {
        if (!course) return;
        console.log('Adding course to cart:', course.title);
        
        // Add course to cart with selected schedule and navigate to cart
        addItem(course, selectedSchedule || undefined, () => {
            goto('/cart/checkout');
        });
        
        // Show success feedback
        console.log('✅ Course added to cart successfully');
    }

    // Handle schedule selection
    function selectSchedule(schedule: ClassSchedule) {
        selectedSchedule = schedule;
    }

    // Toggle showing all schedules
    function toggleAllSchedules() {
        showAllSchedules = !showAllSchedules;
    }

    // Format date for display
    function formatDate(dateString: string) {
        return new Date(dateString).toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }

    // Format time for display
    function formatTime(dateString: string) {
        return new Date(dateString).toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: '2-digit',
            hour12: true
        });
    }

    // Format time range for display
    function formatTimeRange(startDate: string, endDate: string) {
        const startTime = formatTime(startDate);
        const endTime = formatTime(endDate);
        return `${startTime} - ${endTime}`;
    }

    // Format date range for display
    function formatDateRange(startDate: string, endDate: string) {
        const start = new Date(startDate);
        const end = new Date(endDate);
        
        // Check if it's the same day
        if (start.toDateString() === end.toDateString()) {
            return formatDate(startDate);
        }
        
        // Different days - show range
        const startFormatted = start.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric'
        });
        const endFormatted = end.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
        
        return `${startFormatted} - ${endFormatted}`;
    }
</script>

<svelte:head>
    <title>{course?.title || 'Course Details'} - TNSAPS</title>
    <meta name="description" content={course?.short_description || 'Professional security training course'} />
</svelte:head>

<div class="container-fluid py-4 py-md-5 py-lg-5" style="background-color: var(--light-color);">
    <div class="row">
        <div class="col-12 px-3 px-md-4 px-lg-5">
            <!-- Loading State -->
            {#if loading}
                <div class="text-center py-5">
                    <div class="spinner-border text-primary" role="status">
                        <span class="visually-hidden">Loading...</span>
                    </div>
                    <p class="mt-3 text-muted">Loading course details...</p>
                </div>
            {/if}

            <!-- Error State -->
            {#if error}
                <div class="alert alert-danger text-center" role="alert">
                    <i class="fas fa-exclamation-triangle me-2"></i>
                    {error}
                </div>
            {/if}

            <!-- Course Details -->
            {#if course && !loading && !error}
                <div class="row g-4">
                    <!-- Course Images -->
                    <div class="col-lg-6">
                        <div class="course-image-container">
                            {#if course.thumbnail_url}
                                <img 
                                    src={course.thumbnail_url} 
                                    alt={course.title}
                                    class="course-main-image"
                                    loading="lazy"
                                />
                            {:else}
                                <div class="course-image-placeholder">
                                    <i class="fas fa-graduation-cap fa-5x text-white"></i>
                                </div>
                            {/if}
                        </div>
                    </div>

                    <!-- Course Information -->
                    <div class="col-lg-6">
                        <div class="course-info">
                            <!-- Course Title -->
                            <h1 class="course-title mb-3" style="color: var(--primary-color);">
                                {course.title}
                            </h1>

                            <!-- Price -->
                            <div class="course-price mb-4">
                                <span class="price-amount">${course.price.toFixed(2)}</span>
                                <span class="price-label">per course</span>
                            </div>

                            <!-- Course Description -->
                            <div class="course-description mb-4">
                                <p class="lead">{course.short_description}</p>
                            </div>

                            <!-- Course Details -->
                            <div class="course-details mb-4">
                                <div class="detail-item">
                                    <i class="fas fa-map-marker-alt me-2" style="color: var(--primary-color);"></i>
                                    <strong>Location:</strong> {course.location}
                                    {#if course.class_type === 'in-person'}
                                        <span class="in-person-badge ms-2">In-Person Only</span>
                                    {/if}
                                </div>
                                <div class="detail-item">
                                    <i class="fas fa-certificate me-2" style="color: var(--primary-color);"></i>
                                    <strong>License:</strong> {course.state_license}
                                </div>
                                <div class="detail-item">
                                    <i class="fas fa-user me-2" style="color: var(--primary-color);"></i>
                                    <strong>Instructor:</strong> {course.instructor.name}
                                </div>
                            </div>

                            <!-- Schedule Selection -->
                            {#if course.class_schedules && course.class_schedules.length > 0}
                                <div class="schedule-selection mb-4">
                                    <h5 class="mb-3" style="color: var(--primary-color);">
                                        <i class="fas fa-calendar-alt me-2"></i>
                                        Available Sessions
                                    </h5>
                                    
                                    <div class="schedule-options">
                                        {#each course.class_schedules.slice(0, showAllSchedules ? course.class_schedules.length : 3) as schedule}
                                            <div 
                                                class="schedule-option {selectedSchedule?.id === schedule.id ? 'selected' : ''}"
                                                on:click={() => selectSchedule(schedule)}
                                                role="button"
                                                tabindex="0"
                                                on:keydown={(e) => e.key === 'Enter' && selectSchedule(schedule)}
                                            >
                                                <div class="schedule-date">
                                                    <strong>{formatDateRange(schedule.start_date, schedule.end_date)}</strong>
                                                </div>
                                                <div class="schedule-time">
                                                    {formatTimeRange(schedule.start_date, schedule.end_date)}
                                                </div>
                                                <div class="schedule-seats">
                                                    {schedule.unlimited_seats ? 'Unlimited Seats' : `${schedule.available_seats} Seats Available`}
                                                </div>
                                            </div>
                                        {/each}
                                    </div>

                                    {#if course.class_schedules.length > 3}
                                        <button 
                                            class="btn btn-link p-0 mt-2" 
                                            on:click={toggleAllSchedules}
                                        >
                                            {showAllSchedules ? 'Show Less' : `Show All ${course.class_schedules.length} Sessions`}
                                        </button>
                                    {/if}
                                </div>
                            {/if}

                            <!-- Enrollment Section -->
                            <div class="enrollment-section">
                                {#if selectedSchedule}
                                    <div class="selected-schedule mb-3">
                                        <small class="text-muted">Selected Session:</small>
                                        <div class="fw-bold">
                                            {formatDateRange(selectedSchedule.start_date, selectedSchedule.end_date)}
                                        </div>
                                        <div class="text-muted">
                                            {formatTimeRange(selectedSchedule.start_date, selectedSchedule.end_date)}
                                        </div>
                                    </div>
                                {/if}

                                <div class="enrollment-actions">
                                    <button 
                                        class="btn btn-primary btn-lg w-100 mb-3" 
                                        on:click={handleAddToCart}
                                        disabled={!selectedSchedule}
                                    >
                                        <i class="fas fa-shopping-cart me-2"></i>
                                        Add to Cart - ${course.price.toFixed(2)}
                                    </button>
                                    
                                    <div class="text-center">
                                        <small class="text-muted">
                                            <i class="fas fa-shield-alt me-1"></i>
                                            Secure checkout • Instant confirmation
                                        </small>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Course Details Tabs -->
                <div class="row mt-5">
                    <div class="col-12">
                        <div class="course-tabs">
                            <ul class="nav nav-tabs" role="tablist">
                                <li class="nav-item" role="presentation">
                                    <button class="nav-link active" data-bs-toggle="tab" data-bs-target="#description" type="button" role="tab">
                                        <i class="fas fa-info-circle me-2"></i>Description
                                    </button>
                                </li>
                                <li class="nav-item" role="presentation">
                                    <button class="nav-link" data-bs-toggle="tab" data-bs-target="#schedule" type="button" role="tab">
                                        <i class="fas fa-calendar me-2"></i>Schedule
                                    </button>
                                </li>
                                <li class="nav-item" role="presentation">
                                    <button class="nav-link" data-bs-toggle="tab" data-bs-target="#instructor" type="button" role="tab">
                                        <i class="fas fa-user me-2"></i>Instructor
                                    </button>
                                </li>
                            </ul>
                            
                            <div class="tab-content mt-4">
                                <!-- Description Tab -->
                                <div class="tab-pane fade show active" id="description" role="tabpanel">
                                    <div class="course-long-description">
                                        {@html course.long_description || course.short_description}
                                    </div>
                                </div>

                                <!-- Schedule Tab -->
                                <div class="tab-pane fade" id="schedule" role="tabpanel">
                                    <div class="schedule-list">
                                        {#each course.class_schedules as schedule}
                                            <div class="schedule-item">
                                                <div class="row align-items-center">
                                                    <div class="col-md-4">
                                                        <div class="schedule-date-large">
                                                            <strong>{formatDateRange(schedule.start_date, schedule.end_date)}</strong>
                                                        </div>
                                                        <div class="schedule-time-large">
                                                            {formatTimeRange(schedule.start_date, schedule.end_date)}
                                                        </div>
                                                    </div>
                                                    <div class="col-md-4">
                                                        <div class="schedule-seats-large">
                                                            {schedule.unlimited_seats ? 'Unlimited Enrollment' : `${schedule.available_seats} Seats Available`}
                                                        </div>
                                                    </div>
                                                    <div class="col-md-4 text-md-end">
                                                        <button 
                                                            class="btn btn-outline-primary"
                                                            on:click={() => selectSchedule(schedule)}
                                                        >
                                                            Select This Session
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        {/each}
                                    </div>
                                </div>

                                <!-- Instructor Tab -->
                                <div class="tab-pane fade" id="instructor" role="tabpanel">
                                <div class="instructor-profile">
                                    <div class="row">
                                        <div class="col-md-3">
                                            <div class="instructor-avatar">
                                                <i class="fas fa-user-circle fa-5x" style="color: var(--primary-color);"></i>
                                            </div>
                                        </div>
                                        <div class="col-md-9">
                                            <h4>{course.instructor.name}</h4>
                                            <p>Experienced security professional with extensive training and certification in security operations and management.</p>
                                        </div>
                                    </div>
                                </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            {/if}
        </div>
    </div>
</div>

<style>
    /* Course Image Styling */
    .course-image-container {
        position: relative;
        border-radius: 8px;
        overflow: hidden;
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    }

    .course-main-image {
        width: 100%;
        height: 400px;
        object-fit: cover;
        object-position: center top;
    }

    .course-image-placeholder {
        width: 100%;
        height: 400px;
        background: linear-gradient(135deg, var(--primary-color), #1a1a1a);
        display: flex;
        align-items: center;
        justify-content: center;
    }

    /* Course Information Styling */
    .course-info {
        padding: 20px 0;
    }

    .course-title {
        font-size: 2.5rem;
        font-weight: 700;
        line-height: 1.2;
    }

    .course-price {
        display: flex;
        align-items: baseline;
        gap: 10px;
    }

    .price-amount {
        font-size: 3rem;
        font-weight: 700;
        color: var(--secondary-color);
    }

    .price-label {
        font-size: 1.2rem;
        color: #666;
    }

    .course-description {
        font-size: 1.1rem;
        line-height: 1.6;
    }

    .course-details .detail-item {
        margin-bottom: 10px;
        font-size: 1rem;
    }

    /* Schedule Selection Styling */
    .schedule-options {
        display: flex;
        flex-direction: column;
        gap: 10px;
    }

    .schedule-option {
        border: 2px solid #e9ecef;
        border-radius: 8px;
        padding: 15px;
        cursor: pointer;
        transition: all 0.3s ease;
        background: white;
    }

    .schedule-option:hover {
        border-color: var(--primary-color);
        box-shadow: 0 2px 8px rgba(32, 44, 84, 0.1);
    }

    .schedule-option.selected {
        border-color: var(--secondary-color);
        background-color: #fff5f5;
    }

    .schedule-date {
        font-size: 1.1rem;
        margin-bottom: 5px;
    }

    .schedule-time {
        color: #666;
        font-size: 0.9rem;
        margin-bottom: 5px;
    }

    .schedule-seats {
        font-size: 0.85rem;
        color: var(--secondary-color);
        font-weight: 600;
    }

    /* Enrollment Section */
    .enrollment-section {
        background: #f8f9fa;
        padding: 25px;
        border-radius: 8px;
        border-left: 4px solid var(--secondary-color);
    }

    .selected-schedule {
        background: white;
        padding: 15px;
        border-radius: 6px;
        border: 1px solid #e9ecef;
    }

    .enrollment-actions .btn {
        font-size: 1.2rem;
        padding: 15px 30px;
        border-radius: 0;
    }

    /* Course Tabs */
    .course-tabs .nav-tabs {
        border-bottom: 2px solid var(--primary-color);
    }

    .course-tabs .nav-link {
        color: var(--primary-color);
        border: none;
        border-bottom: 3px solid transparent;
        padding: 15px 25px;
        font-weight: 600;
    }

    .course-tabs .nav-link:hover {
        border-bottom-color: var(--primary-color);
        background: none;
    }

    .course-tabs .nav-link.active {
        color: var(--secondary-color);
        border-bottom-color: var(--secondary-color);
        background: none;
    }

    .tab-content {
        background: white;
        padding: 30px;
        border-radius: 8px;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    }

    /* Schedule List */
    .schedule-list {
        display: flex;
        flex-direction: column;
        gap: 15px;
    }

    .schedule-item {
        background: #f8f9fa;
        padding: 20px;
        border-radius: 8px;
        border-left: 4px solid var(--primary-color);
    }

    .schedule-date-large {
        font-size: 1.2rem;
        color: var(--primary-color);
    }

    .schedule-time-large {
        color: #666;
        font-size: 0.9rem;
    }

    .schedule-seats-large {
        color: var(--secondary-color);
        font-weight: 600;
    }

    /* Instructor Profile */
    .instructor-profile {
        background: #f8f9fa;
        padding: 30px;
        border-radius: 8px;
    }

    .instructor-avatar {
        text-align: center;
    }

    /* In-Person Badge */
    .in-person-badge {
        display: inline-block;
        background-color: var(--secondary-color);
        color: white;
        font-size: 0.7rem;
        font-weight: 600;
        padding: 2px 8px;
        border-radius: 12px;
        text-transform: uppercase;
        letter-spacing: 0.5px;
        vertical-align: middle;
    }

    /* Responsive Design */
    @media (max-width: 768px) {
        .course-title {
            font-size: 2rem;
        }
        
        .price-amount {
            font-size: 2.5rem;
        }
        
        .course-main-image,
        .course-image-placeholder {
            height: 300px;
        }
    }
</style>
