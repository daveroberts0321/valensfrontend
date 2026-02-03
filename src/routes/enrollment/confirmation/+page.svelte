<script lang="ts">
    import { page } from '$app/stores';
    import { onMount } from 'svelte';
    
    // Get order number from URL params
    const orderNumber = $page.url.searchParams.get('orderNumber');
    
    onMount(() => {
        // Clear cart on successful enrollment (if not already cleared)
        if (typeof window !== 'undefined' && localStorage) {
            localStorage.removeItem('cart');
        }
    });
</script>

<svelte:head>
    <title>Enrollment Confirmation - SAPS Training</title>
</svelte:head>

<div class="container py-5">
    <div class="row justify-content-center">
        <div class="col-lg-8">
            <!-- Success Header -->
            <div class="text-center mb-5">
                <div class="mb-4">
                    <i class="fas fa-check-circle text-success" style="font-size: 5rem;"></i>
                </div>
                <h1 class="display-4 mb-3">Enrollment Successful!</h1>
                <p class="lead text-muted">
                    Thank you for enrolling. Your payment has been processed and your enrollment is confirmed.
                </p>
            </div>

            <!-- Order Details Card -->
            <div class="card shadow-sm mb-4">
                <div class="card-header bg-primary text-white">
                    <h5 class="mb-0">
                        <i class="fas fa-receipt me-2"></i>
                        Order Confirmation
                    </h5>
                </div>
                <div class="card-body">
                    {#if orderNumber}
                        <div class="row mb-4">
                            <div class="col-md-6">
                                <p class="text-muted mb-1">Order Number</p>
                                <h4 class="text-primary mb-0">{orderNumber}</h4>
                            </div>
                            <div class="col-md-6 text-md-end">
                                <p class="text-muted mb-1">Date</p>
                                <h5 class="mb-0">{new Date().toLocaleDateString()}</h5>
                            </div>
                        </div>
                    {/if}

                    <div class="alert alert-info" role="alert">
                        <div class="d-flex">
                            <div class="me-3">
                                <i class="fas fa-info-circle fa-2x"></i>
                            </div>
                            <div>
                                <h6 class="alert-heading mb-2">What's Next?</h6>
                                <p class="mb-2">
                                    <strong>Check your email</strong> for:
                                </p>
                                <ul class="mb-0">
                                    <li>Order confirmation and receipt</li>
                                    <li>Class details and schedule</li>
                                    <li>Login credentials (if you're a new student)</li>
                                    <li>Instructions for accessing your account</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Next Steps Card -->
            <div class="card shadow-sm mb-4">
                <div class="card-header">
                    <h5 class="mb-0">
                        <i class="fas fa-clipboard-list me-2"></i>
                        Next Steps
                    </h5>
                </div>
                <div class="card-body">
                    <div class="row">
                        <div class="col-md-6 mb-3">
                            <div class="d-flex align-items-start">
                                <div class="me-3">
                                    <div class="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center" style="width: 40px; height: 40px;">
                                        <strong>1</strong>
                                    </div>
                                </div>
                                <div>
                                    <h6 class="mb-1">Check Your Email</h6>
                                    <p class="text-muted small mb-0">
                                        Your confirmation and login credentials have been sent to your email address.
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div class="col-md-6 mb-3">
                            <div class="d-flex align-items-start">
                                <div class="me-3">
                                    <div class="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center" style="width: 40px; height: 40px;">
                                        <strong>2</strong>
                                    </div>
                                </div>
                                <div>
                                    <h6 class="mb-1">Login to Your Account</h6>
                                    <p class="text-muted small mb-0">
                                        Use your email and the temporary password to access your student portal.
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div class="col-md-6 mb-3">
                            <div class="d-flex align-items-start">
                                <div class="me-3">
                                    <div class="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center" style="width: 40px; height: 40px;">
                                        <strong>3</strong>
                                    </div>
                                </div>
                                <div>
                                    <h6 class="mb-1">View Your Classes</h6>
                                    <p class="text-muted small mb-0">
                                        Access your enrolled classes, schedules, and course materials.
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div class="col-md-6 mb-3">
                            <div class="d-flex align-items-start">
                                <div class="me-3">
                                    <div class="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center" style="width: 40px; height: 40px;">
                                        <strong>4</strong>
                                    </div>
                                </div>
                                <div>
                                    <h6 class="mb-1">Prepare for Class</h6>
                                    <p class="text-muted small mb-0">
                                        Review class requirements and prepare necessary documents.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Action Buttons -->
            <div class="d-grid gap-2 d-md-flex justify-content-md-center">
                <a href="/auth/login" class="btn btn-primary btn-lg">
                    <i class="fas fa-sign-in-alt me-2"></i>
                    Login to Your Account
                </a>
                <a href="/courses" class="btn btn-outline-secondary btn-lg">
                    <i class="fas fa-book me-2"></i>
                    Browse More Courses
                </a>
            </div>

            <!-- Support Card -->
            <div class="card border-0 bg-light mt-4">
                <div class="card-body text-center">
                    <h6 class="mb-2">Need Help?</h6>
                    <p class="text-muted small mb-3">
                        If you have any questions or didn't receive your confirmation email, please contact us.
                    </p>
                    <div class="d-flex justify-content-center gap-3 flex-wrap">
                        <a href="mailto:support@saps.com" class="text-decoration-none">
                            <i class="fas fa-envelope me-1"></i>
                            Email Support
                        </a>
                        <a href="tel:+1234567890" class="text-decoration-none">
                            <i class="fas fa-phone me-1"></i>
                            Call Us
                        </a>
                    </div>
                </div>
            </div>

            <!-- Print Receipt Link -->
            <div class="text-center mt-4">
                <button 
                    class="btn btn-link" 
                    on:click={() => window.print()}
                >
                    <i class="fas fa-print me-2"></i>
                    Print This Confirmation
                </button>
            </div>
        </div>
    </div>
</div>

<style>
    @media print {
        .btn, .card-header {
            display: none !important;
        }
    }
</style>

