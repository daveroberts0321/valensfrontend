<!-- Contact page - Contact form and company information -->
<script lang="ts">
    // Contact form state management
    let formData = $state({
        name: '',
        email: '',
        phone: '',
        company: '',
        serviceType: '',
        message: ''
    });

    let formStatus = $state({
        submitted: false,
        error: false,
        message: ''
    });

    // Handle contact form submission
    async function handleSubmit(event: Event) {
        event.preventDefault();
        
        // Basic form validation
        if (!formData.name || !formData.email || !formData.message) {
            formStatus.error = true;
            formStatus.message = 'Please fill in all required fields.';
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            formStatus.error = true;
            formStatus.message = 'Please enter a valid email address.';
            return;
        }

        try {
            // TODO: Replace with actual API endpoint when backend is ready
            // const response = await fetch('/api/contact', {
            //     method: 'POST',
            //     headers: { 'Content-Type': 'application/json' },
            //     body: JSON.stringify(formData)
            // });

            // Simulate successful submission for now
            formStatus.submitted = true;
            formStatus.error = false;
            formStatus.message = 'Thank you for contacting us! We will respond to your inquiry within 24 hours.';
            
            // Reset form after successful submission
            formData = {
                name: '',
                email: '',
                phone: '',
                company: '',
                serviceType: '',
                message: ''
            };

        } catch (error) {
            formStatus.error = true;
            formStatus.message = 'An error occurred. Please try again or contact us directly.';
        }
    }

    // Close alert message
    function closeAlert() {
        formStatus.submitted = false;
        formStatus.error = false;
        formStatus.message = '';
    }
</script>

<style>
    /* Contact page specific styles */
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

    .contact-section {
        padding: 60px 0;
    }

    .contact-info-card {
        background-color: var(--light-color);
        padding: 40px;
        border-radius: 8px;
        height: 100%;
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    }

    .contact-info-card h3 {
        color: var(--primary-color);
        font-weight: 600;
        margin-bottom: 25px;
    }

    .contact-item {
        display: flex;
        align-items: flex-start;
        margin-bottom: 25px;
    }

    .contact-icon {
        font-size: 1.5rem;
        color: var(--secondary-color);
        margin-right: 15px;
        min-width: 30px;
    }

    .contact-details h5 {
        color: var(--primary-color);
        font-weight: 600;
        margin-bottom: 5px;
    }

    .contact-details p {
        margin-bottom: 0;
        color: var(--text-color);
    }

    .contact-details a {
        color: var(--primary-color);
        text-decoration: none;
    }

    .contact-details a:hover {
        color: var(--secondary-color);
        text-decoration: underline;
    }

    .contact-form {
        background-color: white;
        padding: 40px;
        border-radius: 8px;
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    }

    .contact-form h3 {
        color: var(--primary-color);
        font-weight: 600;
        margin-bottom: 30px;
    }

    .form-label {
        font-weight: 600;
        color: var(--text-color);
        margin-bottom: 8px;
    }

    .form-control,
    .form-select {
        border: 2px solid #e9e9e9;
        border-radius: 4px;
        padding: 12px 15px;
        transition: border-color 0.3s;
    }

    .form-control:focus,
    .form-select:focus {
        border-color: var(--primary-color);
        box-shadow: 0 0 0 0.2rem rgba(32, 44, 84, 0.1);
    }

    textarea.form-control {
        min-height: 150px;
        resize: vertical;
    }

    .required {
        color: var(--secondary-color);
        margin-left: 3px;
    }

    .map-section {
        background-color: var(--light-color);
        padding: 60px 0;
    }

    .map-container {
        width: 100%;
        height: 400px;
        border-radius: 8px;
        overflow: hidden;
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    }

    .emergency-contact {
        background-color: var(--secondary-color);
        color: white;
        padding: 40px;
        border-radius: 8px;
        text-align: center;
        margin-top: 30px;
    }

    .emergency-contact h4 {
        font-weight: 700;
        margin-bottom: 20px;
    }

    .emergency-contact .phone {
        font-size: 2rem;
        font-weight: 700;
        display: block;
        margin-bottom: 10px;
    }

    .social-links {
        display: flex;
        gap: 15px;
        margin-top: 20px;
    }

    .social-link {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 45px;
        height: 45px;
        background-color: var(--primary-color);
        color: white;
        border-radius: 50%;
        font-size: 1.3rem;
        text-decoration: none;
        transition: all 0.3s;
    }

    .social-link:hover {
        background-color: var(--secondary-color);
        color: white;
        transform: scale(1.1);
    }

    @media (max-width: 768px) {
        .page-hero {
            padding: 60px 0 40px;
        }

        .page-hero h1 {
            font-size: 2rem;
        }

        .page-hero p {
            font-size: 1rem;
        }

        .contact-form {
            padding: 30px 20px;
        }

        .contact-info-card {
            padding: 30px 20px;
        }

        .emergency-contact {
            padding: 30px 20px;
        }

        .emergency-contact .phone {
            font-size: 1.5rem;
        }
    }

    @media (max-width: 576px) {
        .page-hero h1 {
            font-size: 1.75rem;
        }

        .social-links {
            justify-content: center;
        }

        .map-container {
            height: 300px;
        }
    }
</style>

<!-- Page hero section -->
<section class="page-hero">
    <div class="container">
        <div class="row">
            <div class="col-lg-8">
                <h1>Contact Us</h1>
                <p class="lead">Get in touch with our security experts to discuss your protection needs</p>
            </div>
        </div>
    </div>
</section>

<!-- Contact information and form section -->
<section class="contact-section">
    <div class="container">
        <div class="row">
            <!-- Contact information sidebar -->
            <div class="col-lg-4 mb-4 mb-lg-0">
                <div class="contact-info-card">
                    <h3>Contact Information</h3>
                    
                    <!-- Phone contact -->
                    <div class="contact-item">
                        <div class="contact-icon">
                            <i class="fas fa-phone"></i>
                        </div>
                        <div class="contact-details">
                            <h5>Phone</h5>
                            <p><a href="tel:+16153008415">+1 (615) 300-8415</a></p>
                            <p class="text-muted small">24/7 Emergency Line</p>
                        </div>
                    </div>

                    <!-- Email contact -->
                    <div class="contact-item">
                        <div class="contact-icon">
                            <i class="fas fa-envelope"></i>
                        </div>
                        <div class="contact-details">
                            <h5>Email</h5>
                            <p><a href="mailto:Contact@TNSAPS.com">Contact@TNSAPS.com</a></p>
                            <p class="text-muted small">We respond within 24 hours</p>
                        </div>
                    </div>

                    <!-- Office location -->
                    <div class="contact-item">
                        <div class="contact-icon">
                            <i class="fas fa-map-marker-alt"></i>
                        </div>
                        <div class="contact-details">
                            <h5>Headquarters</h5>
                            <p>Nashville, Tennessee</p>
                            <p class="text-muted small">Serving TN, AL, and FL</p>
                        </div>
                    </div>

                    <!-- Business hours -->
                    <div class="contact-item">
                        <div class="contact-icon">
                            <i class="fas fa-clock"></i>
                        </div>
                        <div class="contact-details">
                            <h5>Business Hours</h5>
                            <p>Monday - Friday: 8:00 AM - 6:00 PM</p>
                            <p>Saturday - Sunday: Emergency Only</p>
                            <p class="text-muted small">24/7 Security Operations</p>
                        </div>
                    </div>

                    <!-- Social media links -->
                    <div class="contact-item">
                        <div class="contact-icon">
                            <i class="fas fa-share-alt"></i>
                        </div>
                        <div class="contact-details">
                            <h5>Follow Us</h5>
                            <div class="social-links">
                                <a href="#" class="social-link" title="Facebook">
                                    <i class="fab fa-facebook-f"></i>
                                </a>
                                <a href="#" class="social-link" title="YouTube">
                                    <i class="fab fa-youtube"></i>
                                </a>
                                <a href="#" class="social-link" title="Instagram">
                                    <i class="fab fa-instagram"></i>
                                </a>
                                <a href="#" class="social-link" title="LinkedIn">
                                    <i class="fab fa-linkedin-in"></i>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Contact form -->
            <div class="col-lg-8">
                <div class="contact-form">
                    <h3>Request a Quote</h3>
                    <p class="mb-4">Fill out the form below and a security consultant will contact you to discuss your specific needs.</p>

                    <!-- Form status messages -->
                    {#if formStatus.message}
                        <div class="alert alert-{formStatus.error ? 'danger' : 'success'} alert-dismissible fade show" role="alert">
                            {formStatus.message}
                            <button type="button" class="btn-close" onclick={closeAlert} aria-label="Close"></button>
                        </div>
                    {/if}

                    <!-- Contact form -->
                    <form onsubmit={handleSubmit}>
                        <div class="row">
                            <!-- Name field -->
                            <div class="col-md-6 mb-3">
                                <label for="name" class="form-label">
                                    Full Name<span class="required">*</span>
                                </label>
                                <input 
                                    type="text" 
                                    class="form-control" 
                                    id="name" 
                                    bind:value={formData.name}
                                    required
                                    placeholder="John Doe"
                                />
                            </div>

                            <!-- Email field -->
                            <div class="col-md-6 mb-3">
                                <label for="email" class="form-label">
                                    Email Address<span class="required">*</span>
                                </label>
                                <input 
                                    type="email" 
                                    class="form-control" 
                                    id="email" 
                                    bind:value={formData.email}
                                    required
                                    placeholder="john.doe@example.com"
                                />
                            </div>

                            <!-- Phone field -->
                            <div class="col-md-6 mb-3">
                                <label for="phone" class="form-label">
                                    Phone Number
                                </label>
                                <input 
                                    type="tel" 
                                    class="form-control" 
                                    id="phone" 
                                    bind:value={formData.phone}
                                    placeholder="(615) 300-8415"
                                />
                            </div>

                            <!-- Company field -->
                            <div class="col-md-6 mb-3">
                                <label for="company" class="form-label">
                                    Company/Organization
                                </label>
                                <input 
                                    type="text" 
                                    class="form-control" 
                                    id="company" 
                                    bind:value={formData.company}
                                    placeholder="Your Company Name"
                                />
                            </div>

                            <!-- Service type dropdown -->
                            <div class="col-12 mb-3">
                                <label for="serviceType" class="form-label">
                                    Service Interested In
                                </label>
                                <select 
                                    class="form-select" 
                                    id="serviceType" 
                                    bind:value={formData.serviceType}
                                >
                                    <option value="">Select a service...</option>
                                    <option value="executive-protection">Executive Protection</option>
                                    <option value="business-intelligence">Business Intelligence</option>
                                    <option value="estate-security">Estate Security</option>
                                    <option value="k9-services">K9 Services</option>
                                    <option value="event-security">Event Security</option>
                                    <option value="security-training">Security Training</option>
                                    <option value="consulting">Security Consulting</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>

                            <!-- Message field -->
                            <div class="col-12 mb-3">
                                <label for="message" class="form-label">
                                    Message<span class="required">*</span>
                                </label>
                                <textarea 
                                    class="form-control" 
                                    id="message" 
                                    bind:value={formData.message}
                                    required
                                    placeholder="Please describe your security needs and any specific requirements..."
                                ></textarea>
                            </div>

                            <!-- Submit button -->
                            <div class="col-12">
                                <button type="submit" class="btn btn-primary btn-lg">
                                    <i class="fas fa-paper-plane me-2"></i>Send Message
                                </button>
                                <p class="text-muted small mt-2">
                                    <i class="fas fa-lock me-1"></i>Your information is secure and confidential
                                </p>
                            </div>
                        </div>
                    </form>
                </div>

                <!-- Emergency contact callout -->
                <div class="emergency-contact">
                    <h4><i class="fas fa-exclamation-triangle me-2"></i>Emergency Security Services</h4>
                    <p>If you need immediate security assistance, please call our 24/7 emergency line:</p>
                    <a href="tel:+16153008415" class="phone text-white text-decoration-none">+1 (615) 300-8415</a>
                    <p class="mb-0">Available around the clock for urgent security needs</p>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- Service areas section -->
<section class="map-section">
    <div class="container">
        <div class="text-center mb-5">
            <h2>Our Service Areas</h2>
            <p class="lead">Licensed and operating across multiple states</p>
        </div>

        <div class="row mb-4">
            <!-- Tennessee -->
            <div class="col-md-4 mb-3">
                <div class="card text-center p-4 h-100">
                    <div class="mb-3">
                        <i class="fas fa-map-marked-alt" style="font-size: 3rem; color: var(--primary-color);"></i>
                    </div>
                    <h4>Tennessee</h4>
                    <p><strong>Tennessee Armed Contract Security Company</strong></p>
                    <p class="text-muted">License #: 13702</p>
                    <p>Headquartered in Nashville with statewide coverage</p>
                </div>
            </div>

            <!-- Alabama -->
            <div class="col-md-4 mb-3">
                <div class="card text-center p-4 h-100">
                    <div class="mb-3">
                        <i class="fas fa-map-marked-alt" style="font-size: 3rem; color: var(--primary-color);"></i>
                    </div>
                    <h4>Alabama</h4>
                    <p><strong>Alabama Contract Security Company</strong></p>
                    <p class="text-muted">License #: 00531</p>
                    <p>Full-service security operations throughout Alabama</p>
                </div>
            </div>

            <!-- Florida -->
            <div class="col-md-4 mb-3">
                <div class="card text-center p-4 h-100">
                    <div class="mb-3">
                        <i class="fas fa-map-marked-alt" style="font-size: 3rem; color: var(--primary-color);"></i>
                    </div>
                    <h4>Florida</h4>
                    <p><strong>Florida Class "B" Security Agency</strong></p>
                    <p class="text-muted">License #: B3400481</p>
                    <p>Comprehensive security services across Florida</p>
                </div>
            </div>
        </div>

        <!-- Map placeholder -->
        <div class="map-container">
            <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d207429.88292855655!2d-86.94522639999999!3d36.174465!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8864ec3213eb903d%3A0x7d3fb9d0a1e9daa0!2sNashville%2C%20TN!5e0!3m2!1sen!2sus!4v1234567890"
                width="100%" 
                height="100%" 
                style="border:0;"
                allowfullscreen={true}
                loading="lazy" 
                referrerpolicy="no-referrer-when-downgrade"
                title="SAPS Location Map"
            ></iframe>
        </div>
    </div>
</section>

<!-- Additional CTA section -->
<section class="contact-section">
    <div class="container">
        <div class="row justify-content-center">
            <div class="col-lg-10">
                <div class="card p-5 text-center" style="background-color: var(--light-color);">
                    <h3 class="mb-4">Ready to Enhance Your Security?</h3>
                    <p class="lead mb-4">Whether you need executive protection, security training, or comprehensive security consulting, our team is ready to help. Contact us today for a free security assessment.</p>
                    <div>
                        <a href="/services" class="btn btn-primary btn-lg me-2">
                            <i class="fas fa-shield-alt me-2"></i>View Services
                        </a>
                        <a href="/courses" class="btn btn-outline-primary btn-lg">
                            <i class="fas fa-graduation-cap me-2"></i>Training Programs
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>

