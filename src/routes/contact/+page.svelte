<script lang="ts">
    import PageHero from '$lib/components/site/PageHero.svelte';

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

    async function handleSubmit(event: Event) {
        event.preventDefault();

        if (!formData.name || !formData.email || !formData.message) {
            formStatus = { submitted: false, error: true, message: 'Please fill in all required fields.' };
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            formStatus = { submitted: false, error: true, message: 'Please enter a valid email address.' };
            return;
        }

        formStatus = {
            submitted: true,
            error: false,
            message: 'Thank you for contacting us. A security consultant will respond within 24 hours.'
        };

        formData = {
            name: '',
            email: '',
            phone: '',
            company: '',
            serviceType: '',
            message: ''
        };
    }

    function closeAlert() {
        formStatus = { submitted: false, error: false, message: '' };
    }
</script>

<svelte:head>
    <title>Contact SAPS - TNSAPS</title>
    <meta name="description" content="Request a quote or contact SAPS to discuss executive protection, event security, training, or emergency support." />
</svelte:head>

<PageHero
    eyebrow="Contact"
    title="Request a security consultation"
    copy="Use the form below to tell us what you need. SAPS supports executive, estate, event, and training inquiries with a direct response path."
    stats={[
        { value: '24/7', label: 'Emergency line availability' },
        { value: 'Nashville', label: 'Headquarters location' },
        { value: '24 Hours', label: 'Standard response goal' }
    ]}
/>

<section class="pt-16">
    <div class="site-wrap grid gap-6 xl:grid-cols-[minmax(300px,0.78fr)_minmax(0,1.22fr)]">
        <aside class="section-card p-7 md:p-8">
            <p class="eyebrow">Contact Information</p>
            <div class="mt-6 grid gap-4">
                <div class="rounded-[1.25rem] border border-white/10 bg-white/[0.03] p-5">
                    <p class="font-display text-2xl font-bold uppercase tracking-[0.05em] text-white">Phone</p>
                    <a href="tel:+16153008415" class="mt-2 block text-base text-stone-300 hover:text-white">+1 (615) 300-8415</a>
                    <p class="mt-1 text-xs uppercase tracking-[0.14em] text-stone-500">24/7 Emergency Line</p>
                </div>
                <div class="rounded-[1.25rem] border border-white/10 bg-white/[0.03] p-5">
                    <p class="font-display text-2xl font-bold uppercase tracking-[0.05em] text-white">Email</p>
                    <a href="mailto:Contact@TNSAPS.com" class="mt-2 block text-base text-stone-300 hover:text-white">Contact@TNSAPS.com</a>
                    <p class="mt-1 text-xs uppercase tracking-[0.14em] text-stone-500">Responses within 24 hours</p>
                </div>
                <div class="rounded-[1.25rem] border border-white/10 bg-white/[0.03] p-5">
                    <p class="font-display text-2xl font-bold uppercase tracking-[0.05em] text-white">Coverage</p>
                    <p class="mt-2 text-base text-stone-300">Nashville headquarters serving Tennessee, Alabama, and Florida.</p>
                </div>
                <div class="rounded-[1.25rem] border border-white/10 bg-rc-red/15 p-5">
                    <p class="font-display text-2xl font-bold uppercase tracking-[0.05em] text-white">Emergency Services</p>
                    <p class="mt-2 text-base text-stone-200">For urgent coverage requests, call the main line immediately and note the time-sensitive nature of the assignment.</p>
                </div>
            </div>
        </aside>

        <div class="section-card-light p-7 md:p-8">
            <p class="eyebrow">Request a Quote</p>
            <h2 class="mt-3 text-5xl font-bold uppercase leading-none tracking-[0.04em] text-stone-900 md:text-6xl">Tell us about the assignment</h2>
            <p class="mt-4 max-w-2xl text-base leading-8 text-stone-700">
                Include your timeline, location, service type, and any known concerns so we can respond with the right posture and staffing recommendation.
            </p>

            {#if formStatus.message}
                <div class={`mt-6 flex items-start justify-between gap-4 rounded-[1rem] border px-4 py-4 text-sm font-medium ${
                    formStatus.error
                        ? 'border-red-300 bg-red-50 text-red-700'
                        : 'border-emerald-300 bg-emerald-50 text-emerald-700'
                }`}>
                    <p>{formStatus.message}</p>
                    <button type="button" onclick={closeAlert} aria-label="Close message">
                        <i class="fas fa-xmark"></i>
                    </button>
                </div>
            {/if}

            <form class="mt-6 grid gap-4 md:grid-cols-2" onsubmit={handleSubmit}>
                <div class="grid gap-2">
                    <label for="name" class="text-xs font-semibold uppercase tracking-[0.14em] text-stone-700">Full Name <span class="text-rc-red">*</span></label>
                    <input id="name" type="text" bind:value={formData.name} required class="rounded-2xl border-stone-300/80 bg-white px-4 py-3 text-stone-900 focus:border-rc-red focus:ring-rc-red/20" />
                </div>

                <div class="grid gap-2">
                    <label for="email" class="text-xs font-semibold uppercase tracking-[0.14em] text-stone-700">Email Address <span class="text-rc-red">*</span></label>
                    <input id="email" type="email" bind:value={formData.email} required class="rounded-2xl border-stone-300/80 bg-white px-4 py-3 text-stone-900 focus:border-rc-red focus:ring-rc-red/20" />
                </div>

                <div class="grid gap-2">
                    <label for="phone" class="text-xs font-semibold uppercase tracking-[0.14em] text-stone-700">Phone Number</label>
                    <input id="phone" type="tel" bind:value={formData.phone} class="rounded-2xl border-stone-300/80 bg-white px-4 py-3 text-stone-900 focus:border-rc-red focus:ring-rc-red/20" />
                </div>

                <div class="grid gap-2">
                    <label for="company" class="text-xs font-semibold uppercase tracking-[0.14em] text-stone-700">Company or Organization</label>
                    <input id="company" type="text" bind:value={formData.company} class="rounded-2xl border-stone-300/80 bg-white px-4 py-3 text-stone-900 focus:border-rc-red focus:ring-rc-red/20" />
                </div>

                <div class="grid gap-2 md:col-span-2">
                    <label for="serviceType" class="text-xs font-semibold uppercase tracking-[0.14em] text-stone-700">Service Interest</label>
                    <select id="serviceType" bind:value={formData.serviceType} class="rounded-2xl border-stone-300/80 bg-white px-4 py-3 text-stone-900 focus:border-rc-red focus:ring-rc-red/20">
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

                <div class="grid gap-2 md:col-span-2">
                    <label for="message" class="text-xs font-semibold uppercase tracking-[0.14em] text-stone-700">Message <span class="text-rc-red">*</span></label>
                    <textarea id="message" bind:value={formData.message} required class="min-h-48 rounded-[1.25rem] border-stone-300/80 bg-white px-4 py-3 text-stone-900 focus:border-rc-red focus:ring-rc-red/20"></textarea>
                </div>

                <div class="md:col-span-2">
                    <button type="submit" class="btn-primary">Send Message</button>
                    <p class="mt-3 text-xs uppercase tracking-[0.14em] text-stone-500">Your information is handled confidentially.</p>
                </div>
            </form>
        </div>
    </div>
</section>
