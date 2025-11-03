<!-- Homepage hero section with video background -->
<style>
    /* Video hero section styles */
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

    /* Video element positioning and sizing */
    #hero-video {
        object-fit: cover;
        width: 100%;
        height: 100%;
        position: absolute;
        top: 0;
        left: 0;
    }

    /* Dark overlay for video readability */
    .overlay {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
    }

    /* Hero content positioning */
    .hero-content {
        position: relative;
        z-index: 2;
    }

    .hero-content h1 {
        font-size: 3.5rem;
        font-weight: 700;
        text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
    }

    @media (max-width: 768px) {
        .hero-content h1 {
            font-size: 2rem;
        }
        .video-hero {
            height: 60vh;
            min-height: 400px;
        }
    }
</style>

 
<section class="video-hero position-relative">
    <div class="video-container">
        <!-- Main hero video with autoplay and loop -->
        <video autoplay muted loop playsinline poster="https://via.placeholder.com/1280x720?text=Video" id="hero-video" class="w-100">
            <source src="https://tnsaps.com/vid/teaser.mp4" type="video/mp4" />
            Your browser does not support the video tag.
        </video>
        <!-- Dark overlay for text readability -->
        <div class="overlay"></div>
    </div>
    
    <!-- Hero content overlay -->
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
    
    <!-- Video control buttons positioned over video -->
    <div class="video-controls">
        <button class="btn btn-control" id="toggle-video" title="Play/Pause">
            <i class="fas fa-pause"></i>
        </button>
        <button class="btn btn-control" id="fullscreen-video" title="Full Screen">
            <i class="fas fa-expand"></i>
        </button>
    </div>
</section>

<!-- Feature cards section highlighting main service areas -->
<section class="py-5">
    <div class="container">
        <div class="text-center mb-5">
            <h2 class="display-5 fw-bold mb-3" style="color: var(--primary-color);">Our Core Services</h2>
            <p class="lead text-muted">Comprehensive security solutions designed to meet your unique needs</p>
        </div>
        <div class="row">
            <!-- Critical Security Tasking card -->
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
            
            <!-- Security Training card -->
            <div class="col-md-4">
                <div class="card feature-card">
                    <img src="https://via.placeholder.com/300x200?text=Training" class="card-img-top" alt="Security Training" />
                    <div class="card-body">
                        <h3 class="card-title">Security Training</h3>
                        <p class="card-text">Elevate your organization's security awareness with our comprehensive training programs. From basic security protocols to advanced threat assessment, we equip your team with the knowledge and skills to identify and mitigate security risks.</p>
                        <a href="/courses" class="stretched-link">Explore Courses</a>
                    </div>
                </div>
            </div>
            
            <!-- Specialist Security Support card -->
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

<!-- About SAPS section with company overview -->
<section class="py-5 bg-light">
    <div class="container">
        <div class="row align-items-center">
            <!-- Company image placeholder -->
            <div class="col-lg-5 mb-4 mb-lg-0">
                <img src="https://via.placeholder.com/400x300?text=About" alt="About SAPS" class="img-fluid" style="max-width: 90%;" />
            </div>
            
            <!-- Company information and credentials -->
            <div class="col-lg-7">
                <h2>About S.A.P.S.</h2>
                <p class="lead">Excellence in provision...</p>
                <p>Squadron Augmented Protection Services, LLC. is a primary provider of one source security management and advanced response. All SAPS personnel are trained and licensed far above the standard industry requirements.</p>
                <p>
                    <strong>Tennessee Armed Contract Security Company</strong><br />
                    License #: 13702<br />
                    <strong>Alabama Contract Security Company</strong><br />
                    License #: 00531<br />
                    <strong>Florida Class "B" Security Agency</strong><br />
                    License #: B3400481<br />
                    Fully Insured<br />
                    DUNS: 101595748<br />
                    Phone: +1 (615) 300-8415<br />
                    Email: Contact@TNSAPS.com
                </p>
                <a href="/about" class="btn btn-primary mt-3">Learn More About Us</a>
            </div>
        </div>
    </div>
</section>

<!-- Training modules section showcasing agent certifications -->
<section class="py-5">
    <div class="container">
        <div class="text-center mb-5">
            <h2 class="display-6 fw-bold mb-3" style="color: var(--primary-color);">Elite Agent Training</h2>
            <p class="lead text-muted">Each SAPS agent undergoes comprehensive training far exceeding industry standards</p>
        </div>
        <div class="row justify-content-center">
            <div class="col-lg-10">
                <div class="row g-4">
                    <!-- Left column of training modules -->
                    <div class="col-md-6">
                        <ul class="list-unstyled">
                            <li class="mb-3 d-flex align-items-start">
                                <i class="fas fa-check-circle text-primary me-2 mt-1"></i>
                                <span>Crisis Medicine TC2 Tactical Casualty Care / Stop the Bleed</span>
                            </li>
                            <li class="mb-3 d-flex align-items-start">
                                <i class="fas fa-check-circle text-primary me-2 mt-1"></i>
                                <span>Crowd Management & Critical Incident Response</span>
                            </li>
                            <li class="mb-3 d-flex align-items-start">
                                <i class="fas fa-check-circle text-primary me-2 mt-1"></i>
                                <span>Tennessee Armed Guard License Certification</span>
                            </li>
                            <li class="mb-3 d-flex align-items-start">
                                <i class="fas fa-check-circle text-primary me-2 mt-1"></i>
                                <span>Advanced Weapon Certifications</span>
                            </li>
                        </ul>
                    </div>
                    
                    <!-- Right column of training modules -->
                    <div class="col-md-6">
                        <ul class="list-unstyled">
                            <li class="mb-3 d-flex align-items-start">
                                <i class="fas fa-check-circle text-primary me-2 mt-1"></i>
                                <span>In-Custody Subject Management / Protective Methodology</span>
                            </li>
                            <li class="mb-3 d-flex align-items-start">
                                <i class="fas fa-check-circle text-primary me-2 mt-1"></i>
                                <span>Emergency Communication & Site Control</span>
                            </li>
                            <li class="mb-3 d-flex align-items-start">
                                <i class="fas fa-check-circle text-primary me-2 mt-1"></i>
                                <span>Surveillance, Monitoring & Observation</span>
                            </li>
                            <li class="mb-3 d-flex align-items-start">
                                <i class="fas fa-check-circle text-primary me-2 mt-1"></i>
                                <span>SAPS Executive Protocol & Procedure</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- Critical Security Tasking services grid -->
<section class="py-5 bg-light">
    <div class="container">
        <div class="text-center mb-5">
            <h2>Critical Security Tasking</h2>
            <p class="lead">Comprehensive security solutions tailored to your specific needs</p>
        </div>
        
        <!-- Services grid layout -->
        <div class="row services-grid">
            <!-- Executive Protection service -->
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
            
            <!-- Executive Driver service -->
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
            
            <!-- Business Intelligence service -->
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
            
            <!-- Estate Security service -->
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
            
            <!-- K9 Services -->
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
            
            <!-- Event Security service -->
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

<!-- Call to action section encouraging contact -->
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

<!-- Professional Security Training section -->
<section class="py-5">
    <div class="container">
        <div class="row align-items-center">
            <!-- Training information content -->
            <div class="col-lg-6 mb-4 mb-lg-0">
                <h2>Professional Security Training</h2>
                <p class="lead">Enhance your security capabilities with our specialized training programs</p>
                <p>Our security immersion training programs are taught on site at our Nashville, Tennessee campus and we can schedule training at your location anywhere in the world. The SAPS Mobile Training Team (MTT) is staffed with subject matter experts in protection, K9 services, special operations, EOD, law enforcement, and intelligence operations.</p>
                <a href="/courses" class="btn btn-primary">View Training Programs</a>
            </div>
            
            <!-- Training images grid -->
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