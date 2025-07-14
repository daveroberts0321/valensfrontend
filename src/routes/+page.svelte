<svelte:head>
    <title>TNSAPS - Security Solutions</title>
    <meta charset="utf-8" />
    <meta http-equiv="X-UA-Compatible" content="IE=edge" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet" />
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
    <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
</svelte:head>

<script lang="ts">
    import { onMount } from 'svelte';

    onMount(() => {
        const video = document.getElementById('hero-video') as HTMLVideoElement | null;
        const toggleBtn = document.getElementById('toggle-video');
        const fullscreenBtn = document.getElementById('fullscreen-video');

        if (video) {
            video.controls = false;
        }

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

        fullscreenBtn?.addEventListener('click', () => {
            if (!video) return;
            video.controls = true;
            const v: any = video;
            if (video.requestFullscreen) {
                video.requestFullscreen();
            } else if (v.webkitRequestFullscreen) {
                v.webkitRequestFullscreen();
            } else if (v.msRequestFullscreen) {
                v.msRequestFullscreen();
            } else if (v.webkitEnterFullscreen) {
                v.webkitEnterFullscreen();
            }

            function exitHandler() {
                if (
                    !document.fullscreenElement &&
                    !(document as any).webkitIsFullScreen &&
                    !(document as any).mozFullScreen &&
                    !(document as any).msFullscreenElement
                ) {
                    if (video) video.controls = false;
                }
            }

            document.addEventListener('fullscreenchange', exitHandler);
            document.addEventListener('webkitfullscreenchange', exitHandler);
            document.addEventListener('mozfullscreenchange', exitHandler);
            document.addEventListener('MSFullscreenChange', exitHandler);
        });
    });
</script>

<style>
    :root {
        --primary-color: #202C54;
        --secondary-color: #ad1414;
        --dark-color: #1a1a1a;
        --light-color: #f8f9fa;
        --text-color: #333333;
    }

    .bg-primary {
        background-color: var(--primary-color) !important;
    }

    body {
        font-family: Arial, sans-serif;
        color: var(--text-color);
    }

    /* Header styles */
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

    /* Video hero styles */
    .video-hero {
        overflow: hidden;
        height: 80vh;
        min-height: 500px;
        position: relative;
    }

    .video-container {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        z-index: 0;
    }

    #hero-video {
        object-fit: cover;
        width: 100%;
        height: 100%;
        position: absolute;
        top: 0;
        left: 0;
    }

    .overlay {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
    }

    .hero-content {
        position: relative;
        z-index: 2;
    }

    .min-vh-75 {
        min-height: 75vh;
    }

    /* Video controls styling */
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

    /* Card styles */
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

    /* Services section */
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

    /* Call to action */
    .cta-section {
        background-color: var(--primary-color);
        color: white;
        padding: 60px 0;
    }

    /* Footer */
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

    footer img[src*="logo-white"] {
        height: 50px;
        width: auto;
        max-width: 100%;
    }

    .social-icons a {
        color: white;
        font-size: 1.5rem;
        margin-right: 15px;
    }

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

<a class="visually-hidden-focusable" href="#main-content">Skip to main content</a>

<header>
    <div class="header-middle">
        <div class="container">
            <div class="row align-items-center">
                <div class="col-md-3 header-logo">
                    <a href="/">
                        <img src="https://via.placeholder.com/150x50?text=Logo" alt="TN SAPS" />
                    </a>
                </div>
                <div class="col-md-9 text-end">
                    <a href="/contact" class="btn btn-primary">Request a Quote</a>
                    <button class="btn btn-link d-md-none" type="button" data-bs-toggle="collapse" data-bs-target="#primaryNav">
                        <i class="fas fa-bars"></i>
                    </button>
                </div>
            </div>
        </div>
    </div>

    <nav class="header-nav">
        <div class="container">
            <div class="collapse d-md-block" id="primaryNav">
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
                        <a class="nav-link" href="/security-training">Security Training</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="/contact">Contact</a>
                    </li>
                </ul>
            </div>
        </div>
    </nav>
</header>

<section class="video-hero position-relative" id="main-content">
    <div class="video-container">
        <video autoplay muted loop playsinline poster="https://via.placeholder.com/1280x720?text=Video" id="hero-video" class="w-100">
            <source src="https://tnsaps.com/vid/teaser.mp4" type="video/mp4" />
            Your browser does not support the video tag.
        </video>
        <div class="overlay"></div>
    </div>
    <div class="container position-relative">
        <div class="row min-vh-75 align-items-center">
            <div class="col-md-7 hero-content text-white">
                <h1>Security that Sees the World Differently</h1>
                <p class="lead mb-4">We help make the world a safer place by combining specialized guarding services with world-class technology.</p>
                <a href="/services" class="btn btn-primary btn-lg me-2">Discover Our Services</a>
                <a href="/contact" class="btn btn-outline-light btn-lg">Request a Quote</a>
            </div>
        </div>
    </div>
    <div class="video-controls">
        <button class="btn btn-control" id="toggle-video" title="Play/Pause">
            <i class="fas fa-pause"></i>
        </button>
        <button class="btn btn-control" id="fullscreen-video" title="Full Screen">
            <i class="fas fa-expand"></i>
        </button>
    </div>
</section>

<section class="py-5">
    <div class="container">
        <div class="row">
            <div class="col-md-4">
                <div class="card feature-card">
                    <img src="https://via.placeholder.com/300x200?text=Critical" class="card-img-top" alt="Critical Security Tasking" />
                    <div class="card-body">
                        <h3 class="card-title">Critical Security Tasking</h3>
                        <p class="card-text">Our elite security professionals are trained to handle high-risk situations with precision and composure. We provide specialized protection for sensitive environments, executive security details, and critical infrastructure defense protocols.</p>
                        <a href="/services" class="stretched-link">Learn More</a>
                    </div>
                </div>
            </div>
            <div class="col-md-4">
                <div class="card feature-card">
                    <img src="https://via.placeholder.com/300x200?text=Training" class="card-img-top" alt="Security Training" />
                    <div class="card-body">
                        <h3 class="card-title">Security Training</h3>
                        <p class="card-text">Elevate your organization's security awareness with our comprehensive training programs. From basic security protocols to advanced threat assessment, we equip your team with the knowledge and skills to identify and mitigate security risks.</p>
                        <a href="/security-training" class="stretched-link">Explore Courses</a>
                    </div>
                </div>
            </div>
            <div class="col-md-4">
                <div class="card feature-card">
                    <img src="https://via.placeholder.com/300x200?text=Support" class="card-img-top" alt="Specialist Security Support" />
                    <div class="card-body">
                        <h3 class="card-title">Specialist Security Support</h3>
                        <p class="card-text">Our specialist teams provide expert security consulting, risk assessments, and customized security solutions for unique challenges. We offer industry-specific expertise in healthcare, manufacturing, retail, finance, and government security requirements.</p>
                        <a href="/services" class="stretched-link">Request Support</a>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>

<section class="py-5 bg-light">
    <div class="container">
        <div class="row align-items-center">
            <div class="col-lg-5 mb-4 mb-lg-0">
                <img src="https://via.placeholder.com/400x300?text=About" alt="About SAPS" class="img-fluid" style="max-width: 90%;" />
            </div>
            <div class="col-lg-7">
                <h2>About S.A.P.S.</h2>
                <p class="lead">Excellence in provision...</p>
                <p>Squadron Augmented Protection Services, LLC. is a primary provider of one source security management and advanced response. All SAPS personnel are trained and licensed far above the standard industry requirements.</p>
                <p><strong>Tennessee Armed Contract Security Company</strong><br />
                License #: 13702<br />
                <strong>Alabama Contract Security Company</strong><br />
                License #: 00531<br />
                <strong>Florida Class "B" Security Agency</strong><br />
                License #: B3400481<br />
                Fully Insured<br />
                DUNS: 101595748<br />
                Phone: +1 (615) 300-8415<br />
                Email: Contact@TNSAPS.com</p>
                <a href="/about" class="btn btn-primary mt-3">Learn More About Us</a>
            </div>
        </div>
    </div>
</section>

<section class="py-5">
    <div class="container">
        <div class="row justify-content-center">
            <div class="col-lg-10">
                <h3 class="text-center mb-4">Each individual SAPS Agent undergoes at the minimum, a series of training modules including:</h3>
                <div class="row">
                    <div class="col-md-6">
                        <ul class="list-unstyled">
                            <li class="mb-3"><i class="fas fa-check-circle text-primary me-2"></i> Crisis Medicine TC2 Tactical Casualty Care/ Stop the Bleed</li>
                            <li class="mb-3"><i class="fas fa-check-circle text-primary me-2"></i> Crowd Management & Critical Incident Response</li>
                            <li class="mb-3"><i class="fas fa-check-circle text-primary me-2"></i> Tennessee Armed Guard License Certification</li>
                            <li class="mb-3"><i class="fas fa-check-circle text-primary me-2"></i> Advanced Weapon Certifications</li>
                        </ul>
                    </div>
                    <div class="col-md-6">
                        <ul class="list-unstyled">
                            <li class="mb-3"><i class="fas fa-check-circle text-primary me-2"></i> In-Custody Subject Management/ Protective Methodology</li>
                            <li class="mb-3"><i class="fas fa-check-circle text-primary me-2"></i> Emergency Communication & Site Control</li>
                            <li class="mb-3"><i class="fas fa-check-circle text-primary me-2"></i> Surveillance, Monitoring & Observation</li>
                            <li class="mb-3"><i class="fas fa-check-circle text-primary me-2"></i> SAPS Executive Protocol & Procedure</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>

<section class="py-5 bg-light">
    <div class="container">
        <div class="text-center mb-5">
            <h2>Critical Security Tasking</h2>
            <p class="lead">Comprehensive security solutions tailored to your specific needs</p>
        </div>
        <div class="row services-grid">
            <div class="col-md-4">
                <div class="service-item">
                    <div class="service-icon">
                        <i class="fas fa-user-shield"></i>
                    </div>
                    <h3>Executive Protection</h3>
                    <p>Professional dignitary security and executive protection services for high-profile individuals, corporate executives, and VIPs with specialized training in threat assessment and risk mitigation.</p>
                    <a href="/services#executive-protection" class="btn btn-link">Read More</a>
                </div>
            </div>
            <div class="col-md-4">
                <div class="service-item">
                    <div class="service-icon">
                        <i class="fas fa-car"></i>
                    </div>
                    <h3>Executive Driver</h3>
                    <p>Professionally trained security drivers combining defensive driving expertise with executive protection capabilities for secure transportation in any environment.</p>
                    <a href="/services" class="btn btn-link">Read More</a>
                </div>
            </div>
            <div class="col-md-4">
                <div class="service-item">
                    <div class="service-icon">
                        <i class="fas fa-search"></i>
                    </div>
                    <h3>Business Intelligence</h3>
                    <p>Comprehensive corporate security and internet threat analysis services to identify, monitor, and neutralize potential threats to your organization and personnel.</p>
                    <a href="/services#business-intelligence" class="btn btn-link">Read More</a>
                </div>
            </div>
            <div class="col-md-4">
                <div class="service-item">
                    <div class="service-icon">
                        <i class="fas fa-home"></i>
                    </div>
                    <h3>Estate Security</h3>
                    <p>Customized security solutions for residential properties, including 24/7 protection, access control systems, and emergency response protocols tailored to high-value residences.</p>
                    <a href="/services#estate-security" class="btn btn-link">Read More</a>
                </div>
            </div>
            <div class="col-md-4">
                <div class="service-item">
                    <div class="service-icon">
                        <i class="fas fa-dog"></i>
                    </div>
                    <h3>K9 Services</h3>
                    <p>Specialized explosives detection and multi-purpose K9 units with highly trained handlers for venue security, events, and threat mitigation with professional detection capabilities.</p>
                    <a href="/services#k9-services" class="btn btn-link">Read More</a>
                </div>
            </div>
            <div class="col-md-4">
                <div class="service-item">
                    <div class="service-icon">
                        <i class="fas fa-users"></i>
                    </div>
                    <h3>Event Security</h3>
                    <p>Professional security staffing for entertainment tours, concerts, and special events with experienced personnel trained in crowd management and critical incident response.</p>
                    <a href="/services#event-security" class="btn btn-link">Read More</a>
                </div>
            </div>
        </div>
    </div>
</section>

<section class="cta-section">
    <div class="container">
        <div class="row align-items-center">
            <div class="col-lg-8 mb-4 mb-lg-0">
                <h2>Ready for Professional Security Solutions?</h2>
                <p class="lead mb-0">Contact SAPS today to discuss your security requirements and training needs</p>
            </div>
            <div class="col-lg-4 text-lg-end">
                <a href="/contact" class="btn btn-light btn-lg">Contact Us Today</a>
            </div>
        </div>
    </div>
</section>

<section class="py-5">
    <div class="container">
        <div class="row align-items-center">
            <div class="col-lg-6 mb-4 mb-lg-0">
                <h2>Professional Security Training</h2>
                <p class="lead">Enhance your security capabilities with our specialized training programs</p>
                <p>Our security immersion training programs are taught on site at our Nashville, Tennessee campus and we can schedule training at your location anywhere in the world. The SAPS Mobile Training Team (MTT) is staffed with subject matter experts in protection, K9 services, special operations, EOD, law enforcement, and intelligence operations.</p>
                <a href="/security-training" class="btn btn-primary">View Training Programs</a>
            </div>
            <div class="col-lg-6">
                <div class="row">
                    <div class="col-md-6 mb-4">
                        <img src="https://via.placeholder.com/300x300?text=Dignitary" alt="Dignitary Security Training" class="img-fluid rounded" />
                    </div>
                    <div class="col-md-6 mb-4">
                        <img src="https://via.placeholder.com/300x300?text=Marksman" alt="Protective Marksman Training" class="img-fluid rounded" />
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>

<footer>
    <div class="container">
        <div class="row mb-5">
            <div class="col-lg-3 col-md-6 mb-4 mb-lg-0">
                <img src="https://via.placeholder.com/150x50?text=Logo" alt="SAPS Logo" class="mb-4" />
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
            <div class="col-lg-3 col-md-6 mb-4 mb-lg-0">
                <h5>NAVIGATION</h5>
                <ul>
                    <li><a href="/">Home</a></li>
                    <li><a href="/about">About</a></li>
                    <li><a href="/services">Services</a></li>
                    <li><a href="/security-training">Security Training</a></li>
                    <li><a href="/contact">Contact</a></li>
                </ul>
            </div>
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


