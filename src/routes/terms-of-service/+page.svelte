<!-- Terms of Service page - Legal terms and conditions -->
<svelte:head>
    <title>Terms of Service | SAPS Firearms Training</title>
    <meta name="description" content="Terms of Service for SAPS Squadron Augmented Protection Services, LLC. Review our terms for security training courses, firearms training, and online classes." />
</svelte:head>

<style>
    /* Terms of Service page specific styles */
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

    .terms-section {
        padding: 0 0 60px;
    }

    .terms-content h2 {
        color: var(--primary-color);
        font-weight: 700;
        margin-top: 40px;
        margin-bottom: 20px;
        padding-bottom: 10px;
        border-bottom: 2px solid var(--secondary-color);
    }

    .terms-content h3 {
        color: var(--primary-color);
        font-weight: 600;
        margin-top: 25px;
        margin-bottom: 15px;
    }

    .terms-content p {
        color: var(--text-color);
        line-height: 1.8;
        margin-bottom: 15px;
    }

    .terms-content ul,
    .terms-content ol {
        color: var(--text-color);
        line-height: 1.8;
        margin-bottom: 15px;
        padding-left: 20px;
    }

    .terms-content li {
        margin-bottom: 8px;
    }

    .effective-date {
        background-color: var(--light-color);
        padding: 15px 20px;
        border-radius: 4px;
        margin-bottom: 30px;
        font-weight: 500;
        color: var(--text-color);
    }

    .important-notice {
        background-color: #fff3cd;
        border-left: 4px solid var(--secondary-color);
        padding: 20px 25px;
        margin: 25px 0;
        border-radius: 0 4px 4px 0;
    }

    .important-notice strong {
        color: var(--secondary-color);
        display: block;
        margin-bottom: 8px;
        font-size: 1.05rem;
    }

    .important-notice p {
        margin-bottom: 0;
    }

    .safety-warning {
        background-color: #f8d7da;
        border-left: 4px solid var(--secondary-color);
        padding: 20px 25px;
        margin: 25px 0;
        border-radius: 0 4px 4px 0;
    }

    .safety-warning strong {
        color: var(--secondary-color);
        display: block;
        margin-bottom: 8px;
        font-size: 1.05rem;
    }

    .safety-warning p {
        margin-bottom: 0;
    }

    .contact-box {
        background-color: var(--light-color);
        padding: 30px;
        border-left: 4px solid var(--primary-color);
        border-radius: 0 4px 4px 0;
        margin-top: 30px;
    }

    .contact-box h3 {
        margin-top: 0;
    }

    .contact-box a {
        color: var(--primary-color);
        text-decoration: none;
        font-weight: 500;
    }

    .contact-box a:hover {
        color: var(--secondary-color);
        text-decoration: underline;
    }

    .toc-sidebar {
        position: sticky;
        top: 100px;
    }

    .toc-sidebar h4 {
        color: var(--primary-color);
        font-weight: 700;
        margin-bottom: 15px;
        font-size: 1.1rem;
    }

    .toc-sidebar ul {
        list-style: none;
        padding: 0;
    }

    .toc-sidebar li {
        margin-bottom: 8px;
    }

    .toc-sidebar a {
        color: var(--text-color);
        text-decoration: none;
        font-size: 0.9rem;
        transition: color 0.3s;
    }

    .toc-sidebar a:hover {
        color: var(--secondary-color);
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

        .terms-content h2 {
            font-size: 1.5rem;
        }

        .toc-sidebar {
            position: static;
            margin-bottom: 30px;
            padding: 20px;
            background-color: var(--light-color);
            border-radius: 8px;
        }
    }

    @media (max-width: 576px) {
        .page-hero h1 {
            font-size: 1.75rem;
        }

        .important-notice,
        .safety-warning {
            padding: 15px 20px;
        }
    }
</style>

<!-- Page hero section -->
<section class="page-hero">
    <div class="container">
        <div class="row">
            <div class="col-lg-8">
                <h1>Terms of Service</h1>
                <p class="lead">Please read these terms carefully before using our services or enrolling in any training courses</p>
            </div>
        </div>
    </div>
</section>

<!-- Terms of Service content -->
<section class="terms-section">
    <div class="container">
        <div class="row">
            <!-- Table of Contents sidebar -->
            <div class="col-lg-3 mb-4">
                <nav class="toc-sidebar">
                    <h4>Table of Contents</h4>
                    <ul>
                        <li><a href="#acceptance">1. Acceptance of Terms</a></li>
                        <li><a href="#services">2. Description of Services</a></li>
                        <li><a href="#accounts">3. User Accounts</a></li>
                        <li><a href="#enrollment">4. Course Enrollment &amp; Payment</a></li>
                        <li><a href="#conduct">5. Course Conduct &amp; Safety</a></li>
                        <li><a href="#intellectual-property">6. Intellectual Property</a></li>
                        <li><a href="#liability">7. Limitation of Liability</a></li>
                        <li><a href="#indemnification">8. Indemnification</a></li>
                        <li><a href="#governing-law">9. Governing Law</a></li>
                        <li><a href="#modifications">10. Modifications to Terms</a></li>
                        <li><a href="#contact">11. Contact Information</a></li>
                    </ul>
                </nav>
            </div>

            <!-- Terms content -->
            <div class="col-lg-9">
                <div class="terms-content">
                    <div class="effective-date">
                        <i class="fas fa-calendar-alt me-2"></i>
                        Effective Date: February 9, 2026 &mdash; Last Updated: February 9, 2026
                    </div>

                    <p>
                        Welcome to the website and services of <strong>SAPS Squadron Augmented Protection Services, LLC</strong>
                        ("SAPS," "we," "us," or "our"). These Terms of Service ("Terms") govern your access to
                        and use of our website at <strong>sapsfirearmstraining.com</strong>, as well as all related services,
                        courses, training programs, and content offered by SAPS.
                    </p>

                    <!-- Section 1: Acceptance of Terms -->
                    <h2 id="acceptance">1. Acceptance of Terms</h2>
                    <p>
                        By accessing or using our website, creating an account, enrolling in any course, or
                        participating in any training program offered by SAPS, you acknowledge that you have read,
                        understood, and agree to be bound by these Terms of Service, as well as our Privacy Policy.
                        If you do not agree to these Terms, you must not access or use our services.
                    </p>
                    <p>
                        These Terms constitute a legally binding agreement between you and SAPS Squadron Augmented
                        Protection Services, LLC. You represent that you are at least 18 years of age and have the
                        legal capacity to enter into this agreement. For firearms training courses, you must meet all
                        applicable federal, state, and local age requirements for handling firearms.
                    </p>

                    <!-- Section 2: Description of Services -->
                    <h2 id="services">2. Description of Services</h2>
                    <p>
                        SAPS provides professional security services and firearms training through a variety
                        of offerings, including but not limited to:
                    </p>
                    <ul>
                        <li><strong>Security Training Courses:</strong> Professional development courses covering security operations, threat assessment, crisis response, and related security disciplines.</li>
                        <li><strong>Firearms Training:</strong> Hands-on firearms instruction including basic firearms safety, marksmanship, defensive shooting, concealed carry preparation, and advanced weapons handling courses.</li>
                        <li><strong>In-Person Courses:</strong> On-site, instructor-led training sessions conducted at designated training facilities and range locations.</li>
                        <li><strong>Online Courses:</strong> Self-paced digital learning modules accessible through our website platform.</li>
                        <li><strong>Live Streaming Classes:</strong> Real-time, instructor-led virtual training sessions delivered through our live streaming classroom platform.</li>
                        <li><strong>Certification Programs:</strong> Structured training programs leading to completion certificates for qualifying participants.</li>
                    </ul>
                    <p>
                        SAPS reserves the right to modify, suspend, or discontinue any service or course offering
                        at any time without prior notice. Course availability, scheduling, and content are subject
                        to change at the discretion of SAPS.
                    </p>

                    <!-- Section 3: User Accounts and Registration -->
                    <h2 id="accounts">3. User Accounts and Registration</h2>

                    <h3>3.1 Account Creation</h3>
                    <p>
                        To access certain features of our website, enroll in courses, or participate in live streaming
                        classes, you may be required to create a user account. When registering, you agree to provide
                        accurate, current, and complete information and to update such information as necessary to
                        maintain its accuracy.
                    </p>

                    <h3>3.2 Account Security</h3>
                    <p>
                        You are solely responsible for maintaining the confidentiality of your account credentials,
                        including your password. You agree to notify SAPS immediately of any unauthorized use of your
                        account or any other breach of security. SAPS shall not be liable for any loss or damage arising
                        from your failure to protect your account credentials.
                    </p>

                    <h3>3.3 Account Termination</h3>
                    <p>
                        SAPS reserves the right to suspend or terminate your account at any time, with or without
                        cause, including but not limited to violations of these Terms, misconduct during training
                        sessions, failure to comply with safety protocols, or any behavior that SAPS deems disruptive
                        or dangerous. Upon termination, your right to access course materials and services will cease
                        immediately.
                    </p>

                    <!-- Section 4: Course Enrollment and Payment -->
                    <h2 id="enrollment">4. Course Enrollment and Payment</h2>

                    <h3>4.1 Enrollment Process</h3>
                    <p>
                        Course enrollment is subject to availability. By enrolling in a course, you agree to the
                        specific requirements, prerequisites, and conditions associated with that course. Some courses
                        may require proof of prior training, valid identification, or other documentation before
                        enrollment is confirmed.
                    </p>

                    <h3>4.2 Payment Processing</h3>
                    <p>
                        All payments for courses and services are processed securely through <strong>Fortis</strong>,
                        our authorized third-party payment processor. By submitting payment, you agree to Fortis's
                        terms of service and privacy policy in addition to these Terms. SAPS accepts major credit cards,
                        debit cards, and other payment methods as indicated at checkout.
                    </p>
                    <p>
                        All prices are listed in U.S. dollars and are subject to applicable sales tax. Pricing for
                        courses and services is subject to change without prior notice; however, any price changes will
                        not affect enrollments that have already been confirmed and paid for.
                    </p>

                    <h3>4.3 Refund and Cancellation Policy</h3>
                    <p>
                        Refund and cancellation terms vary by course type:
                    </p>
                    <ul>
                        <li><strong>In-Person Courses:</strong> Cancellations made at least 7 days before the scheduled course date are eligible for a full refund. Cancellations made within 7 days of the course date may be eligible for a credit toward a future course at the discretion of SAPS. No-shows are not eligible for refunds or credits.</li>
                        <li><strong>Online Courses:</strong> Due to the digital nature of online course content, refunds are available within 48 hours of purchase, provided you have not accessed or completed more than 25% of the course material.</li>
                        <li><strong>Live Streaming Classes:</strong> Cancellations made at least 48 hours before the scheduled session are eligible for a full refund. Cancellations made within 48 hours of the session may receive a credit toward a future session. Failure to attend a scheduled live session is not eligible for a refund.</li>
                    </ul>
                    <p>
                        All refund requests must be submitted in writing to SAPS. Refunds will be processed to the
                        original payment method within 10 business days of approval. SAPS reserves the right to deny
                        refund requests that do not comply with this policy.
                    </p>

                    <div class="important-notice">
                        <strong><i class="fas fa-exclamation-triangle me-2"></i>Important Notice</strong>
                        <p>
                            SAPS reserves the right to cancel or reschedule any course due to insufficient enrollment,
                            instructor unavailability, inclement weather, range closures, or other circumstances beyond
                            our control. In the event of a cancellation initiated by SAPS, enrolled participants will
                            receive a full refund or the option to transfer to an alternative session at no additional cost.
                        </p>
                    </div>

                    <!-- Section 5: Course Conduct and Safety -->
                    <h2 id="conduct">5. Course Conduct and Safety</h2>

                    <div class="safety-warning">
                        <strong><i class="fas fa-shield-alt me-2"></i>Firearms Safety Is Our Highest Priority</strong>
                        <p>
                            All participants in firearms training courses must adhere to strict safety protocols at all times.
                            Failure to comply with safety rules will result in immediate removal from the course without refund.
                        </p>
                    </div>

                    <h3>5.1 General Conduct</h3>
                    <p>
                        All participants are expected to conduct themselves in a professional, respectful, and safe
                        manner during all training activities, whether in-person, online, or via live streaming. SAPS
                        reserves the right to remove any participant from a course or training session who engages in
                        disruptive, threatening, or unsafe behavior.
                    </p>

                    <h3>5.2 Firearms Safety Requirements</h3>
                    <p>
                        Participants in firearms training courses must comply with the following safety requirements at all times:
                    </p>
                    <ol>
                        <li>Treat every firearm as if it is loaded.</li>
                        <li>Never point a firearm at anything you are not willing to destroy.</li>
                        <li>Keep your finger off the trigger until your sights are on target and you have made the decision to shoot.</li>
                        <li>Be sure of your target and what is beyond it.</li>
                        <li>Follow all range commands and instructor directions immediately and without hesitation.</li>
                        <li>Wear required personal protective equipment (PPE), including eye protection and hearing protection, at all times while on the range.</li>
                        <li>Arrive to all training sessions free from the influence of alcohol, drugs, or any substance that may impair judgment, motor skills, or reaction time.</li>
                        <li>Disclose any physical or medical conditions that may affect your ability to safely participate in firearms training activities.</li>
                    </ol>

                    <h3>5.3 Compliance with Instructor Directions</h3>
                    <p>
                        Participants must follow all instructions given by SAPS instructors and range safety officers.
                        Instructors have the authority to immediately cease any training activity if they determine that
                        a safety risk exists. Refusal to follow instructor directions constitutes grounds for immediate
                        removal from the course without refund.
                    </p>

                    <h3>5.4 Liability Waiver for Training Activities</h3>
                    <p>
                        Prior to participating in any in-person firearms training course or range activity, all
                        participants will be required to sign a separate liability waiver and release of claims form.
                        Participation in firearms training activities involves inherent risks, including but not limited
                        to the risk of serious bodily injury or death. By enrolling in and attending any firearms
                        training course, you acknowledge and voluntarily accept these risks.
                    </p>
                    <p>
                        You agree to release, waive, discharge, and hold harmless SAPS, its officers, directors,
                        employees, instructors, agents, and affiliates from any and all liability, claims, demands,
                        actions, or causes of action arising out of or related to any loss, damage, or injury,
                        including death, that may be sustained by you during or as a result of participation in
                        training activities.
                    </p>

                    <h3>5.5 Equipment and Ammunition</h3>
                    <p>
                        Specific equipment and ammunition requirements will be communicated prior to each course.
                        SAPS reserves the right to inspect any firearms or equipment brought to training sessions and
                        may prohibit the use of any item deemed unsafe. SAPS is not responsible for damage to
                        participant-owned firearms or equipment during training activities.
                    </p>

                    <!-- Section 6: Intellectual Property -->
                    <h2 id="intellectual-property">6. Intellectual Property</h2>
                    <p>
                        All course materials, content, curricula, videos, documents, presentations, training manuals,
                        graphics, logos, and other intellectual property provided through SAPS courses, the website, or
                        live streaming sessions are the exclusive property of SAPS Squadron Augmented Protection
                        Services, LLC and are protected by applicable copyright, trademark, and other intellectual
                        property laws.
                    </p>
                    <p>
                        You are granted a limited, non-exclusive, non-transferable license to access and use course
                        materials solely for your personal educational purposes in connection with your enrolled courses.
                        You may not:
                    </p>
                    <ul>
                        <li>Reproduce, distribute, or publicly display any course materials without prior written consent from SAPS.</li>
                        <li>Record, screen-capture, or otherwise copy live streaming classes or in-person training sessions.</li>
                        <li>Share your account credentials or course access with any third party.</li>
                        <li>Use course materials for any commercial purpose or to develop competing products or services.</li>
                        <li>Modify, adapt, or create derivative works based on SAPS course materials.</li>
                    </ul>
                    <p>
                        Unauthorized use of SAPS intellectual property may result in termination of your account and
                        legal action.
                    </p>

                    <!-- Section 7: Limitation of Liability -->
                    <h2 id="liability">7. Limitation of Liability</h2>

                    <div class="safety-warning">
                        <strong><i class="fas fa-exclamation-circle me-2"></i>Assumption of Risk - Firearms Training</strong>
                        <p>
                            Firearms training involves inherent and significant risks, including the risk of serious
                            bodily injury or death. By participating in any SAPS firearms training course or activity,
                            you expressly acknowledge, understand, and voluntarily assume all risks associated with
                            such participation.
                        </p>
                    </div>

                    <h3>7.1 General Limitation</h3>
                    <p>
                        To the maximum extent permitted by applicable law, SAPS Squadron Augmented Protection
                        Services, LLC, its officers, directors, employees, instructors, agents, and affiliates shall
                        not be liable for any indirect, incidental, special, consequential, or punitive damages,
                        including but not limited to loss of profits, data, use, goodwill, or other intangible losses,
                        resulting from:
                    </p>
                    <ul>
                        <li>Your access to, use of, or inability to access or use our services or website.</li>
                        <li>Any conduct or content of any third party on our services.</li>
                        <li>Any content obtained from our services.</li>
                        <li>Unauthorized access, use, or alteration of your transmissions or content.</li>
                    </ul>

                    <h3>7.2 Firearms Training Liability</h3>
                    <p>
                        You acknowledge that participation in firearms training courses and live-fire exercises
                        involves inherent dangers and risks that cannot be fully eliminated regardless of the care
                        taken to avoid them. These risks include but are not limited to:
                    </p>
                    <ul>
                        <li>Accidental or negligent discharge of firearms.</li>
                        <li>Exposure to loud noises, lead, and other environmental hazards associated with firearms use.</li>
                        <li>Ricochets, equipment malfunction, or ammunition failure.</li>
                        <li>Physical injury from handling firearms, including recoil-related injuries.</li>
                        <li>Injuries resulting from actions of other participants or third parties.</li>
                    </ul>
                    <p>
                        You voluntarily assume full responsibility for any and all risks of injury, illness, or death
                        arising from your participation in firearms training activities. This assumption of risk applies
                        regardless of whether such injury, illness, or death is caused in whole or in part by the
                        negligence of SAPS, its instructors, employees, or agents.
                    </p>

                    <h3>7.3 Website and Online Services</h3>
                    <p>
                        Our website and online services are provided on an "as is" and "as available" basis. SAPS makes
                        no warranties, express or implied, regarding the reliability, availability, or accuracy of the
                        website, online courses, live streaming platform, or any content provided therein. SAPS does not
                        guarantee uninterrupted access to live streaming classes and is not liable for technical
                        difficulties, interruptions, or quality issues beyond our reasonable control.
                    </p>

                    <h3>7.4 Maximum Liability</h3>
                    <p>
                        In no event shall the total aggregate liability of SAPS to you for all claims arising out of
                        or relating to these Terms or your use of our services exceed the total amount paid by you to
                        SAPS during the twelve (12) months preceding the event giving rise to such liability.
                    </p>

                    <!-- Section 8: Indemnification -->
                    <h2 id="indemnification">8. Indemnification</h2>
                    <p>
                        You agree to indemnify, defend, and hold harmless SAPS Squadron Augmented Protection
                        Services, LLC, its officers, directors, employees, instructors, agents, licensors, and
                        affiliates from and against any and all claims, liabilities, damages, judgments, awards,
                        losses, costs, expenses, or fees (including reasonable attorneys' fees) arising out of or
                        relating to:
                    </p>
                    <ul>
                        <li>Your violation of these Terms of Service.</li>
                        <li>Your use or misuse of our services, website, or course materials.</li>
                        <li>Your participation in any training course or activity.</li>
                        <li>Your violation of any law, regulation, or third-party right.</li>
                        <li>Any negligent or wrongful act or omission by you during any training activity, including but not limited to the handling of firearms.</li>
                        <li>Any claim by a third party arising from your participation in SAPS training activities.</li>
                    </ul>
                    <p>
                        This indemnification obligation shall survive the termination or expiration of these Terms
                        and your use of our services.
                    </p>

                    <!-- Section 9: Governing Law -->
                    <h2 id="governing-law">9. Governing Law</h2>
                    <p>
                        These Terms of Service and any disputes arising out of or related to these Terms or your use
                        of our services shall be governed by and construed in accordance with the laws of the State of
                        Tennessee, without regard to its conflict of law principles.
                    </p>
                    <p>
                        Any legal action or proceeding arising under these Terms shall be brought exclusively in the
                        federal or state courts located in Davidson County, Tennessee. You consent to the personal
                        jurisdiction of and venue in such courts and waive any objection as to inconvenient forum.
                    </p>
                    <p>
                        If any provision of these Terms is found to be invalid or unenforceable by a court of
                        competent jurisdiction, such invalidity or unenforceability shall not affect the remaining
                        provisions of these Terms, which shall continue in full force and effect.
                    </p>

                    <!-- Section 10: Modifications to Terms -->
                    <h2 id="modifications">10. Modifications to Terms</h2>
                    <p>
                        SAPS reserves the right to modify or update these Terms of Service at any time at our sole
                        discretion. When we make changes, we will update the "Last Updated" date at the top of this
                        page. We may also notify registered users of material changes via email or through a notice on
                        our website.
                    </p>
                    <p>
                        Your continued use of our website or services following the posting of revised Terms
                        constitutes your acceptance of the changes. If you do not agree with the modified Terms, you
                        must discontinue use of our services and may request account deletion by contacting us.
                    </p>
                    <p>
                        It is your responsibility to review these Terms periodically for any updates or changes. We
                        encourage you to check this page regularly.
                    </p>

                    <!-- Section 11: Contact Information -->
                    <h2 id="contact">11. Contact Information</h2>
                    <p>
                        If you have any questions, concerns, or requests regarding these Terms of Service, please
                        contact us using the information below:
                    </p>

                    <div class="contact-box">
                        <h3>SAPS Squadron Augmented Protection Services, LLC</h3>
                        <p>
                            <strong>Website:</strong> <a href="https://sapsfirearmstraining.com">sapsfirearmstraining.com</a><br />
                            <strong>Email:</strong> <a href="mailto:Contact@TNSAPS.com">Contact@TNSAPS.com</a><br />
                            <strong>Phone:</strong> <a href="tel:+16153008415">+1 (615) 300-8415</a><br />
                            <strong>Location:</strong> Nashville, Tennessee
                        </p>
                        <p class="mb-0">
                            For legal inquiries related to these Terms, please include "Terms of Service Inquiry" in
                            the subject line of your email correspondence.
                        </p>
                    </div>

                    <p class="mt-4 text-muted">
                        By using our website and services, you acknowledge that you have read and understood these
                        Terms of Service and agree to be bound by them.
                    </p>
                </div>
            </div>
        </div>
    </div>
</section>
