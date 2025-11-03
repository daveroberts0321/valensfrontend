<!-- Services page - Detailed service descriptions -->
<style>
    /* Services page specific styles */
    .page-hero {
        background-color: var(--primary-color);
        color: white;
        padding: 80px 0 60px;
        margin-bottom: 40px;
    }

    .page-hero h1 {
        font-size: 3rem;
        font-weight: 700;
        margin-bottom: 20px;
    }

    .page-hero p {
        font-size: 1.2rem;
        opacity: 0.9;
    }

    .services-intro {
        padding: 60px 0;
        background-color: var(--light-color);
    }

    .service-detail-section {
        padding: 80px 0;
        scroll-margin-top: 100px;
    }

    .service-detail-section:nth-child(even) {
        background-color: var(--light-color);
    }

    .service-detail-section h2 {
        color: var(--primary-color);
        font-weight: 700;
        margin-bottom: 30px;
        display: flex;
        align-items: center;
        gap: 15px;
    }

    .service-icon-large {
        font-size: 3rem;
        color: var(--secondary-color);
        margin-bottom: 20px;
    }

    .service-features {
        background-color: white;
        padding: 30px;
        border-radius: 8px;
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    }

    .service-features h4 {
        color: var(--primary-color);
        font-weight: 600;
        margin-bottom: 20px;
    }

    .service-features ul {
        list-style: none;
        padding-left: 0;
    }

    .service-features ul li {
        padding: 10px 0;
        border-bottom: 1px solid #e9e9e9;
    }

    .service-features ul li:last-child {
        border-bottom: none;
    }

    .service-features ul li i {
        color: var(--secondary-color);
        margin-right: 10px;
        width: 20px;
    }

    .service-image {
        border-radius: 8px;
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
        width: 100%;
        height: auto;
    }

    .services-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 30px;
        margin-top: 40px;
    }

    .service-card {
        background: white;
        padding: 40px 30px;
        border-radius: 8px;
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
        text-align: center;
        transition: transform 0.3s, box-shadow 0.3s;
    }

    .service-card:hover {
        transform: translateY(-10px);
        box-shadow: 0 10px 20px rgba(0, 0, 0, 0.15);
    }

    .service-card-icon {
        font-size: 3.5rem;
        color: var(--primary-color);
        margin-bottom: 20px;
    }

    .service-card h3 {
        color: var(--primary-color);
        font-weight: 600;
        margin-bottom: 15px;
    }

    .cta-section {
        background-color: var(--primary-color);
        color: white;
        padding: 60px 0;
        text-align: center;
    }

    .cta-section h2 {
        color: white;
        margin-bottom: 20px;
    }

    .quick-nav {
        background-color: white;
        padding: 20px 0;
        border-bottom: 1px solid #e9e9e9;
        position: sticky;
        top: 0;
        z-index: 100;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }

    .quick-nav ul {
        list-style: none;
        padding: 0;
        margin: 0;
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 20px;
    }

    .quick-nav a {
        color: var(--primary-color);
        text-decoration: none;
        font-weight: 500;
        padding: 8px 15px;
        border-radius: 4px;
        transition: all 0.3s;
    }

    .quick-nav a:hover {
        background-color: var(--primary-color);
        color: white;
    }

    @media (max-width: 768px) {
        .page-hero {
            padding: 60px 0 40px;
        }

        .page-hero h1 {
            font-size: 2rem;
        }

        .service-detail-section {
            padding: 40px 0;
        }

        .service-detail-section h2 {
            font-size: 1.75rem;
        }

        .service-icon-large {
            font-size: 2rem;
        }

        .quick-nav {
            padding: 15px 0;
        }

        .quick-nav ul {
            flex-direction: column;
            align-items: center;
            gap: 10px;
        }

        .quick-nav a {
            width: 100%;
            text-align: center;
        }

        .services-grid {
            gap: 20px;
        }
    }

    @media (max-width: 576px) {
        .page-hero h1 {
            font-size: 1.75rem;
        }

        .service-card h3 {
            font-size: 1.25rem;
        }

        .service-card-icon {
            font-size: 2.5rem;
        }
    }
</style>

<!-- Page hero section -->
<section class="page-hero">
    <div class="container">
        <div class="row">
            <div class="col-lg-8">
                <h1>Security Services</h1>
                <p class="lead">Comprehensive security solutions tailored to your specific needs</p>
            </div>
        </div>
    </div>
</section>

<!-- Quick navigation -->
<nav class="quick-nav">
    <div class="container">
        <ul>
            <li><a href="#executive-protection">Executive Protection</a></li>
            <li><a href="#business-intelligence">Business Intelligence</a></li>
            <li><a href="#estate-security">Estate Security</a></li>
            <li><a href="#k9-services">K9 Services</a></li>
            <li><a href="#event-security">Event Security</a></li>
            <li><a href="#executive-driver">Executive Driver</a></li>
        </ul>
    </div>
</nav>

<!-- Services introduction -->
<section class="services-intro">
    <div class="container">
        <div class="row justify-content-center">
            <div class="col-lg-10 text-center">
                <h2 class="mb-4">Critical Security Tasking</h2>
                <p class="lead">At Squadron Augmented Protection Services (SAPS), we provide elite security solutions that combine specialized personnel with advanced technology. Our team consists of highly trained professionals with backgrounds in military special operations, law enforcement, and executive protection.</p>
                <p>Every SAPS agent undergoes rigorous training far exceeding industry standards, ensuring that our clients receive the highest level of professional security services available.</p>
            </div>
        </div>
    </div>
</section>

<!-- Executive Protection Service -->
<section id="executive-protection" class="service-detail-section">
    <div class="container">
        <div class="row align-items-center">
            <div class="col-lg-6 mb-4 mb-lg-0">
                <div class="service-icon-large">
                    <i class="fas fa-user-shield"></i>
                </div>
                <h2>Executive Protection</h2>
                <p class="lead">Professional dignitary security and executive protection services for high-profile individuals and corporate executives.</p>
                
                <p>Our executive protection specialists provide discreet, professional security for VIPs, corporate executives, celebrities, and high-net-worth individuals. We employ advanced threat assessment methodologies and risk mitigation strategies to ensure the safety and security of our clients in any environment.</p>

                <p>Whether you require close personal protection, travel security, or residential security details, our agents are trained to anticipate and neutralize threats while maintaining a professional, low-profile presence that respects your privacy and daily routine.</p>

                <div class="mt-4">
                    <a href="/contact" class="btn btn-primary btn-lg">Request Protection Services</a>
                </div>
            </div>

            <div class="col-lg-6">
                <div class="service-features">
                    <h4>Executive Protection Features</h4>
                    <ul>
                        <li><i class="fas fa-check-circle"></i> Close Personal Protection (CPP)</li>
                        <li><i class="fas fa-check-circle"></i> Advance Route Planning & Surveillance</li>
                        <li><i class="fas fa-check-circle"></i> Threat Assessment & Risk Analysis</li>
                        <li><i class="fas fa-check-circle"></i> Secure Transportation Services</li>
                        <li><i class="fas fa-check-circle"></i> Residential Security Details</li>
                        <li><i class="fas fa-check-circle"></i> Travel Security Coordination</li>
                        <li><i class="fas fa-check-circle"></i> Emergency Response Planning</li>
                        <li><i class="fas fa-check-circle"></i> Low-Profile Operations</li>
                        <li><i class="fas fa-check-circle"></i> 24/7 Availability</li>
                        <li><i class="fas fa-check-circle"></i> Armed & Unarmed Options</li>
                    </ul>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- Business Intelligence Service -->
<section id="business-intelligence" class="service-detail-section">
    <div class="container">
        <div class="row align-items-center">
            <div class="col-lg-6 order-lg-2 mb-4 mb-lg-0">
                <div class="service-icon-large">
                    <i class="fas fa-search"></i>
                </div>
                <h2>Business Intelligence</h2>
                <p class="lead">Comprehensive corporate security and internet threat analysis to identify, monitor, and neutralize potential threats.</p>
                
                <p>In today's digital age, threats to your organization extend far beyond physical security. Our business intelligence services provide comprehensive monitoring and analysis of potential threats to your business, personnel, and reputation.</p>

                <p>We employ advanced investigative techniques, open-source intelligence gathering, and threat monitoring to provide actionable intelligence that protects your organization from corporate espionage, insider threats, and digital vulnerabilities.</p>

                <div class="mt-4">
                    <a href="/contact" class="btn btn-primary btn-lg">Request Intelligence Services</a>
                </div>
            </div>

            <div class="col-lg-6 order-lg-1">
                <div class="service-features">
                    <h4>Business Intelligence Capabilities</h4>
                    <ul>
                        <li><i class="fas fa-check-circle"></i> Corporate Security Assessments</li>
                        <li><i class="fas fa-check-circle"></i> Background Investigations</li>
                        <li><i class="fas fa-check-circle"></i> Due Diligence Research</li>
                        <li><i class="fas fa-check-circle"></i> Internet Threat Monitoring</li>
                        <li><i class="fas fa-check-circle"></i> Social Media Analysis</li>
                        <li><i class="fas fa-check-circle"></i> Competitive Intelligence</li>
                        <li><i class="fas fa-check-circle"></i> Insider Threat Detection</li>
                        <li><i class="fas fa-check-circle"></i> Fraud Investigation</li>
                        <li><i class="fas fa-check-circle"></i> Open-Source Intelligence (OSINT)</li>
                        <li><i class="fas fa-check-circle"></i> Reputation Monitoring</li>
                    </ul>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- Estate Security Service -->
<section id="estate-security" class="service-detail-section">
    <div class="container">
        <div class="row align-items-center">
            <div class="col-lg-6 mb-4 mb-lg-0">
                <div class="service-icon-large">
                    <i class="fas fa-home"></i>
                </div>
                <h2>Estate Security</h2>
                <p class="lead">Customized security solutions for residential properties with 24/7 protection and comprehensive access control.</p>
                
                <p>Protect your home and family with our comprehensive estate security services. We provide highly trained security professionals who specialize in residential protection, combining physical security presence with advanced technology solutions.</p>

                <p>Our estate security services are tailored to the unique needs of each property and client, ensuring that your home remains a safe sanctuary while maintaining the comfort and privacy you deserve.</p>

                <div class="mt-4">
                    <a href="/contact" class="btn btn-primary btn-lg">Secure Your Estate</a>
                </div>
            </div>

            <div class="col-lg-6">
                <div class="service-features">
                    <h4>Estate Security Services</h4>
                    <ul>
                        <li><i class="fas fa-check-circle"></i> 24/7 On-Site Security Personnel</li>
                        <li><i class="fas fa-check-circle"></i> Access Control & Visitor Management</li>
                        <li><i class="fas fa-check-circle"></i> Perimeter Security & Patrol</li>
                        <li><i class="fas fa-check-circle"></i> Video Surveillance Systems</li>
                        <li><i class="fas fa-check-circle"></i> Alarm System Monitoring</li>
                        <li><i class="fas fa-check-circle"></i> Gate House Operations</li>
                        <li><i class="fas fa-check-circle"></i> Property Security Assessments</li>
                        <li><i class="fas fa-check-circle"></i> Emergency Response Planning</li>
                        <li><i class="fas fa-check-circle"></i> Family Security Training</li>
                        <li><i class="fas fa-check-circle"></i> Domestic Staff Screening</li>
                    </ul>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- K9 Services -->
<section id="k9-services" class="service-detail-section">
    <div class="container">
        <div class="row align-items-center">
            <div class="col-lg-6 order-lg-2 mb-4 mb-lg-0">
                <div class="service-icon-large">
                    <i class="fas fa-dog"></i>
                </div>
                <h2>K9 Services</h2>
                <p class="lead">Specialized explosives detection and multi-purpose K9 units with highly trained handlers for comprehensive threat detection.</p>
                
                <p>Our K9 teams provide an unparalleled level of security through the use of highly trained detection dogs and professional handlers. These specialized units are capable of detecting explosives, narcotics, and other threats that might otherwise go unnoticed.</p>

                <p>Perfect for high-security venues, special events, schools, and corporate facilities, our K9 services provide both a powerful deterrent and an effective detection capability.</p>

                <div class="mt-4">
                    <a href="/contact" class="btn btn-primary btn-lg">Request K9 Services</a>
                </div>
            </div>

            <div class="col-lg-6 order-lg-1">
                <div class="service-features">
                    <h4>K9 Service Capabilities</h4>
                    <ul>
                        <li><i class="fas fa-check-circle"></i> Explosives Detection</li>
                        <li><i class="fas fa-check-circle"></i> Narcotics Detection</li>
                        <li><i class="fas fa-check-circle"></i> Venue Security Sweeps</li>
                        <li><i class="fas fa-check-circle"></i> Event Security Support</li>
                        <li><i class="fas fa-check-circle"></i> School Security Programs</li>
                        <li><i class="fas fa-check-circle"></i> Corporate Facility Protection</li>
                        <li><i class="fas fa-check-circle"></i> Patrol & Deterrence</li>
                        <li><i class="fas fa-check-circle"></i> Handler/K9 Teams Available 24/7</li>
                        <li><i class="fas fa-check-circle"></i> Certified Detection Dogs</li>
                        <li><i class="fas fa-check-circle"></i> Professional Handler Staff</li>
                    </ul>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- Event Security Service -->
<section id="event-security" class="service-detail-section">
    <div class="container">
        <div class="row align-items-center">
            <div class="col-lg-6 mb-4 mb-lg-0">
                <div class="service-icon-large">
                    <i class="fas fa-users"></i>
                </div>
                <h2>Event Security</h2>
                <p class="lead">Professional security staffing for entertainment tours, concerts, and special events with expert crowd management.</p>
                
                <p>From intimate corporate gatherings to large-scale concerts and festivals, our event security teams provide comprehensive protection for attendees, performers, and venues. Our personnel are trained in crowd management, access control, and emergency response.</p>

                <p>We work closely with event organizers, venue management, and local authorities to create comprehensive security plans that ensure safe and successful events while maintaining a welcoming atmosphere for attendees.</p>

                <div class="mt-4">
                    <a href="/contact" class="btn btn-primary btn-lg">Plan Event Security</a>
                </div>
            </div>

            <div class="col-lg-6">
                <div class="service-features">
                    <h4>Event Security Services</h4>
                    <ul>
                        <li><i class="fas fa-check-circle"></i> Concert & Festival Security</li>
                        <li><i class="fas fa-check-circle"></i> Corporate Event Protection</li>
                        <li><i class="fas fa-check-circle"></i> Entertainment Tour Security</li>
                        <li><i class="fas fa-check-circle"></i> Crowd Management & Control</li>
                        <li><i class="fas fa-check-circle"></i> Access Control & Credentialing</li>
                        <li><i class="fas fa-check-circle"></i> VIP Protection Services</li>
                        <li><i class="fas fa-check-circle"></i> Venue Security Planning</li>
                        <li><i class="fas fa-check-circle"></i> Emergency Response Teams</li>
                        <li><i class="fas fa-check-circle"></i> Parking & Traffic Management</li>
                        <li><i class="fas fa-check-circle"></i> Post-Event Security</li>
                    </ul>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- Executive Driver Service -->
<section id="executive-driver" class="service-detail-section">
    <div class="container">
        <div class="row align-items-center">
            <div class="col-lg-6 order-lg-2 mb-4 mb-lg-0">
                <div class="service-icon-large">
                    <i class="fas fa-car"></i>
                </div>
                <h2>Executive Driver</h2>
                <p class="lead">Professionally trained security drivers combining defensive driving expertise with executive protection capabilities.</p>
                
                <p>Our executive drivers are not just chauffeurs – they are security professionals trained in defensive and evasive driving techniques, route planning, and threat recognition. They provide secure transportation while maintaining the professionalism and discretion expected by high-level executives.</p>

                <p>Whether for daily transportation needs or special event transport, our drivers ensure your safe arrival at every destination.</p>

                <div class="mt-4">
                    <a href="/contact" class="btn btn-primary btn-lg">Request Driver Services</a>
                </div>
            </div>

            <div class="col-lg-6 order-lg-1">
                <div class="service-features">
                    <h4>Executive Driver Services</h4>
                    <ul>
                        <li><i class="fas fa-check-circle"></i> Defensive Driving Trained</li>
                        <li><i class="fas fa-check-circle"></i> Evasive Driving Techniques</li>
                        <li><i class="fas fa-check-circle"></i> Route Planning & Reconnaissance</li>
                        <li><i class="fas fa-check-circle"></i> Threat Recognition & Response</li>
                        <li><i class="fas fa-check-circle"></i> Secure Vehicle Operations</li>
                        <li><i class="fas fa-check-circle"></i> Airport Transportation</li>
                        <li><i class="fas fa-check-circle"></i> Multi-Day Tour Support</li>
                        <li><i class="fas fa-check-circle"></i> Executive Protection Integration</li>
                        <li><i class="fas fa-check-circle"></i> Professional Appearance & Conduct</li>
                        <li><i class="fas fa-check-circle"></i> Confidentiality & Discretion</li>
                    </ul>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- Additional Services Overview -->
<section class="services-intro">
    <div class="container">
        <div class="text-center mb-5">
            <h2>Additional Security Solutions</h2>
            <p class="lead">Comprehensive support services to meet all your security needs</p>
        </div>

        <div class="services-grid">
            <!-- Security Consulting -->
            <div class="service-card">
                <div class="service-card-icon">
                    <i class="fas fa-clipboard-check"></i>
                </div>
                <h3>Security Consulting</h3>
                <p>Expert security assessments and strategic planning to identify vulnerabilities and develop comprehensive security programs.</p>
            </div>

            <!-- Risk Assessment -->
            <div class="service-card">
                <div class="service-card-icon">
                    <i class="fas fa-exclamation-triangle"></i>
                </div>
                <h3>Risk Assessment</h3>
                <p>Thorough evaluation of potential threats and vulnerabilities to develop effective risk mitigation strategies.</p>
            </div>

            <!-- Technology Integration -->
            <div class="service-card">
                <div class="service-card-icon">
                    <i class="fas fa-laptop-code"></i>
                </div>
                <h3>Technology Integration</h3>
                <p>Advanced security technology solutions including surveillance systems, access control, and integrated security platforms.</p>
            </div>

            <!-- Training Programs -->
            <div class="service-card">
                <div class="service-card-icon">
                    <i class="fas fa-graduation-cap"></i>
                </div>
                <h3>Training Programs</h3>
                <p>Comprehensive security training for organizations and individuals. <a href="/courses">View our training courses</a></p>
            </div>

            <!-- Emergency Planning -->
            <div class="service-card">
                <div class="service-card-icon">
                    <i class="fas fa-file-medical"></i>
                </div>
                <h3>Emergency Planning</h3>
                <p>Development of emergency response protocols and crisis management procedures for any situation.</p>
            </div>

            <!-- Investigations -->
            <div class="service-card">
                <div class="service-card-icon">
                    <i class="fas fa-user-secret"></i>
                </div>
                <h3>Investigations</h3>
                <p>Professional investigative services for corporate, insurance, and personal matters requiring discrete inquiry.</p>
            </div>
        </div>
    </div>
</section>

<!-- Call to action section -->
<section class="cta-section">
    <div class="container">
        <div class="row align-items-center justify-content-center">
            <div class="col-lg-8">
                <h2>Ready to Discuss Your Security Needs?</h2>
                <p class="lead mb-4">Contact SAPS today for a free security consultation. Our team is available 24/7 to discuss your protection requirements.</p>
                <a href="/contact" class="btn btn-light btn-lg me-2">
                    <i class="fas fa-phone me-2"></i>Contact Us
                </a>
                <a href="/courses" class="btn btn-outline-light btn-lg">
                    <i class="fas fa-graduation-cap me-2"></i>Training Programs
                </a>
            </div>
        </div>
    </div>
</section>

<!-- Why Choose SAPS -->
<section class="services-intro">
    <div class="container">
        <div class="row justify-content-center">
            <div class="col-lg-10">
                <div class="text-center mb-5">
                    <h2>Why Choose SAPS?</h2>
                </div>

                <div class="row">
                    <div class="col-md-6 mb-4">
                        <div class="d-flex">
                            <div class="me-3">
                                <i class="fas fa-shield-alt" style="font-size: 2.5rem; color: var(--secondary-color);"></i>
                            </div>
                            <div>
                                <h4>Licensed & Insured</h4>
                                <p>Fully licensed in Tennessee, Alabama, and Florida with comprehensive insurance coverage to protect our clients.</p>
                            </div>
                        </div>
                    </div>

                    <div class="col-md-6 mb-4">
                        <div class="d-flex">
                            <div class="me-3">
                                <i class="fas fa-medal" style="font-size: 2.5rem; color: var(--secondary-color);"></i>
                            </div>
                            <div>
                                <h4>Elite Training</h4>
                                <p>All agents trained far above industry standards with backgrounds in military special operations and law enforcement.</p>
                            </div>
                        </div>
                    </div>

                    <div class="col-md-6 mb-4">
                        <div class="d-flex">
                            <div class="me-3">
                                <i class="fas fa-clock" style="font-size: 2.5rem; color: var(--secondary-color);"></i>
                            </div>
                            <div>
                                <h4>24/7 Availability</h4>
                                <p>Around-the-clock operations with rapid response capabilities for emergency security needs.</p>
                            </div>
                        </div>
                    </div>

                    <div class="col-md-6 mb-4">
                        <div class="d-flex">
                            <div class="me-3">
                                <i class="fas fa-cogs" style="font-size: 2.5rem; color: var(--secondary-color);"></i>
                            </div>
                            <div>
                                <h4>Customized Solutions</h4>
                                <p>Tailored security strategies designed to meet your specific requirements and operational needs.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>

