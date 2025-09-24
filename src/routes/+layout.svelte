<svelte:head>
    <title>TNSAPS - Security Solutions</title>
    <meta charset="utf-8" />
    <meta http-equiv="x-ua-compatible" content="IE=edge" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet" />
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
    <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
</svelte:head>

<script lang="ts">
    import '../app.css';
    import { onMount } from 'svelte';
    import { goto } from '$app/navigation';
    import { invalidate } from '$app/navigation';

    // LayoutAuth: Simple authentication buttons
    let { children } = $props();

    // Video control functionality for homepage hero video
    onMount(() => {
        // Initialize Bootstrap components after DOM is ready
        const initializeBootstrap = () => {
            if (typeof window !== 'undefined' && (window as any).bootstrap) {
                // Initialize all collapse components
                const collapseElements = document.querySelectorAll('[data-bs-toggle="collapse"]');
                collapseElements.forEach(element => {
                    new (window as any).bootstrap.Collapse(element, {
                        toggle: false
                    });
                });
            } else {
                // If Bootstrap isn't loaded yet, wait a bit and try again
                setTimeout(initializeBootstrap, 100);
            }
        };
        
        // Initialize Bootstrap components
        initializeBootstrap();

        // Get video element and control buttons
        const video = document.getElementById('hero-video') as HTMLVideoElement | null;
        const toggleBtn = document.getElementById('toggle-video');
        const fullscreenBtn = document.getElementById('fullscreen-video');

        // Set initial video state - no default controls
        if (video) {
            video.controls = false;
        }

        // Handle play/pause toggle functionality
        toggleBtn?.addEventListener('click', () => {
            if (!video) return;
            if (video.paused) {
                video.play();
                toggleBtn.innerHTML = '<i class="fas fa-pause"></i>';
            } else {
                video.pause();
                toggleBtn.innerHTML = '<i class="fas fa-play"></i>';
            }
        });

        // Handle fullscreen toggle functionality
        fullscreenBtn?.addEventListener('click', () => {
            if (!video) return;
            // Enable controls when going fullscreen
            video.controls = true;
            const v: any = video;
            
            // Try different fullscreen methods for cross-browser compatibility
            if (video.requestFullscreen) {
                video.requestFullscreen();
            } else if (v.webkitRequestFullscreen) {
                v.webkitRequestFullscreen();
            } else if (v.msRequestFullscreen) {
                v.msRequestFullscreen();
            } else if (v.webkitEnterFullscreen) {
                v.webkitEnterFullscreen();
            }

            // Function to handle exiting fullscreen mode
            function exitHandler() {
                // Check if we're no longer in fullscreen mode
                if (
                    !document.fullscreenElement &&
                    !(document as any).webkitIsFullScreen &&
                    !(document as any).mozFullScreen &&
                    !(document as any).msFullscreenElement
                ) {
                    // Disable controls when exiting fullscreen
                    if (video) video.controls = false;
                }
            }

            // Add event listeners for different browsers' fullscreen events
            document.addEventListener('fullscreenchange', exitHandler);
            document.addEventListener('webkitfullscreenchange', exitHandler);
            document.addEventListener('mozfullscreenchange', exitHandler);
            document.addEventListener('MSFullscreenChange', exitHandler);
        });
    });
</script>

<style>
    /* CSS Custom Properties for consistent theming */
    :root {
        --primary-color: #202C54;
        --secondary-color: #ad1414;
        --dark-color: #1a1a1a;
        --light-color: #f8f9fa;
        --text-color: #333333;
    }

    /* Bootstrap override for primary background */
    .bg-primary {
        background-color: var(--primary-color) !important;
    }

    /* Base body styling */
    body {
        font-family: Arial, sans-serif;
        color: var(--text-color);
    }

    /* Header component styles */
    .header-top {
        background-color: var(--light-color);
        padding: 8px 0;
        font-size: 0.9rem;
    }

    .header-middle {
        padding: 15px 0;
        border-bottom: 1px solid #e9e9e9;
    }

    .header-logo img {
        height: 50px;
    }

    /* Navigation bar styling */
    .header-nav {
        background-color: var(--primary-color);
        color: white;
    }

    .header-nav .nav-link {
        color: white;
        padding: 15px;
        font-weight: 500;
    }

    .header-nav .nav-link:hover {
        background-color: rgba(255, 255, 255, 0.1);
    }

    /* Dropdown menu functionality and styling */
    .header-nav .dropdown:hover .dropdown-menu {
        display: block;
    }

    .header-nav .dropdown-menu {
        margin-top: 0;
        border-radius: 0;
        border: none;
        box-shadow: 0 6px 12px rgba(0, 0, 0, 0.175);
        background-color: var(--light-color);
    }
    .min-vh-75 {
        min-height: 75vh;
    }

    /* Video control button styling and positioning */
    .video-controls {
        position: absolute;
        bottom: 20px;
        right: 20px;
        z-index: 3;
        display: flex;
        gap: 10px;
    }

    .btn-control {
        background-color: rgba(0, 0, 0, 0.5);
        color: white;
        border: 1px solid rgba(255, 255, 255, 0.3);
        border-radius: 50%;
        width: 40px;
        height: 40px;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.2s ease;
    }

    .btn-control:hover {
        background-color: rgba(0, 0, 0, 0.7);
        color: white;
        border-color: rgba(255, 255, 255, 0.5);
    }

    /* Feature card styling with hover effects */
    .feature-card {
        transition: transform 0.3s;
        margin-bottom: 30px;
        height: 100%;
        border: none;
        border-radius: 0;
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    }

    .feature-card:hover {
        transform: translateY(-5px);
    }

    .feature-card img {
        height: 200px;
        object-fit: cover;
    }

    .feature-card img.card-img-top {
        object-fit: cover;
        object-position: top;
        height: 200px;
        width: 100%;
    }

    /* Services section styling */
    .services-grid {
        margin-top: 50px;
    }

    .service-item {
        text-align: center;
        padding: 30px 20px;
        margin-bottom: 30px;
        transition: all 0.3s;
        border: 1px solid #e9e9e9;
    }

    .service-item:hover {
        box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
    }

    .service-icon {
        font-size: 3rem;
        margin-bottom: 20px;
        color: var(--primary-color);
    }

    /* Call to action section styling */
    .cta-section {
        background-color: var(--primary-color);
        color: white;
        padding: 60px 0;
    }

    /* Footer component styling */
    footer {
        background-color: var(--dark-color);
        color: white;
        padding: 60px 0 30px;
    }

    footer h5 {
        color: white;
        margin-bottom: 20px;
        font-weight: 600;
    }

    footer ul {
        padding-left: 0;
        list-style: none;
    }

    footer ul li {
        margin-bottom: 10px;
    }

    footer ul li a {
        color: #ccc;
        text-decoration: none;
    }

    footer ul li a:hover {
        color: white;
        text-decoration: underline;
    }

    /* Footer logo sizing */
    footer img[src*="logo-white"] {
        height: 50px;
        width: auto;
        max-width: 100%;
    }

    /* Social media icon styling */
    .social-icons a {
        color: white;
        font-size: 1.5rem;
        margin-right: 15px;
    }

    /* Button styling overrides */
    .btn-primary {
        background-color: var(--secondary-color);
        border-color: var(--secondary-color);
    }

    .btn-primary:hover {
        background-color: #c10000;
        border-color: #c10000;
    }

    .btn-outline-light:hover {
        color: var(--primary-color);
    }

    /* Mobile navigation button styling */
    .btn-link {
        color: white !important;
        text-decoration: none;
        border: none;
        background: none;
        padding: 8px 12px;
    }

    .btn-link:hover {
        color: rgba(255, 255, 255, 0.8) !important;
        background-color: rgba(255, 255, 255, 0.1);
    }

    .btn-link i {
        font-size: 1.2rem;
        transition: all 0.2s ease;
    }

    /* Ensure mobile nav button is always visible on mobile */
    @media (max-width: 767px) {
        .d-md-none {
            display: block !important;
        }
    }

    /* Responsive design adjustments */
    @media (max-width: 992px) {
        .video-hero {
            height: 70vh;
        }
    }

    @media (max-width: 768px) {
        .video-hero {
            height: 60vh;
        }
    }
</style>

<!-- Skip link for accessibility -->
<a class="visually-hidden-focusable" href="#main-content">Skip to main content</a>

<!-- Site header with logo and navigation -->
<header>
    <!-- Header middle section with logo and CTA button -->
    <div class="header-middle">
        <div class="container">
            <div class="row align-items-center">
                <div class="col-md-3 header-logo">
                    <a href="/">
                        <img src="\logo.png" alt="TN SAPS" />
                    </a>
                </div>
                <div class="col-md-9 text-end">
                    <a href="/contact" class="btn btn-primary me-2">Request a Quote</a>
                    
                    <!-- LayoutAuth: Authentication buttons -->
                    <a href="/auth/login" class="btn btn-light btn-sm me-2">Login</a>
                    <a href="/auth/registration" class="btn btn-light btn-sm">Register</a>
                    
                    <!-- Mobile navigation toggle button -->
                    <button class="btn btn-link d-md-none" type="button" data-bs-toggle="collapse" data-bs-target="#primaryNav" aria-label="Toggle mobile navigation menu">
                        <i class="fas fa-bars"></i>
                    </button>
                </div>
            </div>
        </div>
    </div>

    <!-- Primary navigation menu -->
    <nav class="header-nav">
        <div class="container">
            <!-- Desktop navigation - always visible on md and up -->
            <div class="d-none d-md-block">
                <ul class="nav">
                    <li class="nav-item">
                        <a class="nav-link active" href="/">Home</a>
                    </li>
                    <li class="nav-item dropdown">
                        <a class="nav-link dropdown-toggle" href="/services">Services</a>
                        <ul class="dropdown-menu">
                            <li><a class="dropdown-item" href="/services#executive-protection">Executive Protection</a></li>
                            <li><a class="dropdown-item" href="/services#business-intelligence">Business Intelligence</a></li>
                            <li><a class="dropdown-item" href="/services#estate-security">Estate Security</a></li>
                            <li><a class="dropdown-item" href="/services#k9-services">K9 Services</a></li>
                            <li><a class="dropdown-item" href="/services#event-security">Event Security</a></li>
                        </ul>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="/about">About Us</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="/courses">Security Training</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="/contact">Contact</a>
                    </li>
                </ul>
            </div>
            
            <!-- Mobile navigation - collapsible on small screens -->
            <div class="collapse d-md-none" id="primaryNav">
                <ul class="nav flex-column">
                    <li class="nav-item">
                        <a class="nav-link active" href="/">Home</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="/services">Services</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="/about">About Us</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="/courses">Security Training</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="/contact">Contact</a>
                    </li>
                </ul>
            </div>
        </div>
    </nav>
</header>

<!-- Main content area - individual pages render here -->
<main id="main-content">
    {@render children()}
</main>

<!-- Site footer with company information and links -->
<footer>
    <div class="container">
        <div class="row mb-5">
            <!-- Company information and licensing details -->
            <div class="col-lg-3 col-md-6 mb-4 mb-lg-0">
                <img src="/logo.png" alt="SAPS Logo" class="mb-4" />
                <p>Your trusted partner in comprehensive security solutions and professional security training.</p>
                <p class="mt-3">
                    <strong>Tennessee Armed Contract Security Company</strong><br />
                    License #: 13702<br />
                    <strong>Alabama Contract Security Company</strong><br />
                    License #: 00531<br />
                    <strong>Florida Class "B" Security Agency</strong><br />
                    License #: B3400481<br />
                    Fully Insured<br />
                    DUNS: 101595748
                </p>
            </div>
            
            <!-- Main navigation links -->
            <div class="col-lg-3 col-md-6 mb-4 mb-lg-0">
                <h5>NAVIGATION</h5>
                <ul>
                    <li><a href="/">Home</a></li>
                    <li><a href="/about">About</a></li>
                    <li><a href="/services">Services</a></li>
                    <li><a href="/courses">Security Training</a></li>
                    <li><a href="/contact">Contact</a></li>
                </ul>
            </div>
            
            <!-- Security services links -->
            <div class="col-lg-3 col-md-6 mb-4 mb-lg-0">
                <h5>SECURITY SERVICES</h5>
                <ul>
                    <li><a href="/services#executive-protection">Executive Protection</a></li>
                    <li><a href="/services#business-intelligence">Business Intelligence</a></li>
                    <li><a href="/services#estate-security">Estate Security</a></li>
                    <li><a href="/services#k9-services">K9 Services</a></li>
                    <li><a href="/services#event-security">Event Security</a></li>
                </ul>
            </div>
            
            <!-- Contact information and social media -->
            <div class="col-lg-3 col-md-6">
                <h5>CONNECT WITH US</h5>
                <div class="social-icons mb-4">
                    <a href="#"><i class="fab fa-facebook"></i></a>
                    <a href="#"><i class="fab fa-youtube"></i></a>
                    <a href="#"><i class="fab fa-instagram"></i></a>
                </div>
                <p>
                    <strong>Phone:</strong> +1 (615) 300-8415<br />
                    <strong>Email:</strong> Contact@TNSAPS.com
                </p>
            </div>
        </div>
        
        <!-- Footer bottom section with copyright and legal links -->
        <hr class="bg-secondary" />
        <div class="row pt-3">
            <div class="col-md-6 mb-3 mb-md-0">
                <p class="text-muted mb-0">© 2024 by SAPS Squadron Augmented Protection Services, LLC. All rights reserved.</p>
            </div>
            <div class="col-md-6 text-md-end">
                <ul class="list-inline mb-0">
                    <li class="list-inline-item"><a href="#">Privacy Policy</a></li>
                    <li class="list-inline-item"><a href="#">Terms of Service</a></li>
                </ul>
            </div>
        </div>
    </div>
</footer>
