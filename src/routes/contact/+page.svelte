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

	const contactMethods = [
		{
			label: 'Phone',
			value: '+1 (615) 300-8415',
			href: 'tel:+16153008415',
			meta: '24/7 Emergency Line'
		},
		{
			label: 'Email',
			value: 'Contact@TNSAPS.com',
			href: 'mailto:Contact@TNSAPS.com',
			meta: 'Responses within 24 hours'
		},
		{
			label: 'Coverage',
			value: 'TN, AL, and FL coverage.',
			href: '',
			meta: 'Licensed regional operations'
		},
		{
			label: 'Emergency Services',
			value: 'For urgent coverage, call now.',
			href: 'tel:+16153008415',
			meta: 'Immediate response routing',
			highlight: true
		}
	];

	async function handleSubmit(event: Event) {
		event.preventDefault();

		if (!formData.name || !formData.email || !formData.message) {
			formStatus = {
				submitted: false,
				error: true,
				message: 'Please fill in all required fields.'
			};
			return;
		}

		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		if (!emailRegex.test(formData.email)) {
			formStatus = {
				submitted: false,
				error: true,
				message: 'Please enter a valid email address.'
			};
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
	<meta
		name="description"
		content="Request a quote or contact SAPS to discuss executive protection, event security, training, or emergency support."
	/>
</svelte:head>

<PageHero
	eyebrow="Contact"
	title="Request a security consultation"
	copy="Tell us what you need. We will route the request to the right team."
	backgroundImage="https://saps.simplesaasllc.com/IMG_5805.JPG"
	stats={[
		{ value: '24/7', label: 'Emergency line availability' },
		{ value: 'Nashville', label: 'Headquarters location' },
		{ value: '24 Hours', label: 'Standard response goal' }
	]}
/>

<section class="bg-white py-14 md:py-16">
	<div class="site-wrap grid gap-6 xl:grid-cols-[minmax(300px,0.78fr)_minmax(0,1.22fr)]">
		<aside
			class="bg-brand-black overflow-hidden rounded-lg border border-black/20 p-7 shadow-[0_18px_45px_rgba(15,23,42,0.16)] md:p-8"
		>
			<p class="eyebrow">Contact Information</p>
			<div class="mt-6 grid gap-4">
				{#each contactMethods as method}
					<div
						class={`border-l-4 px-5 py-4 ${
							method.highlight
								? 'border-brand-red-bright bg-brand-red text-white'
								: 'border-brand-red bg-white text-slate-950'
						}`}
					>
						<p class="font-display text-2xl leading-none font-bold tracking-[0.05em] uppercase">
							{method.label}
						</p>
						{#if method.href}
							<a
								href={method.href}
								class={`mt-2 block text-base font-semibold ${
									method.highlight
										? 'text-white hover:text-white/85'
										: 'hover:text-brand-red text-slate-800'
								}`}
							>
								{method.value}
							</a>
						{:else}
							<p class="mt-2 text-base font-semibold text-slate-800">{method.value}</p>
						{/if}
						<p
							class={`mt-1 text-xs font-semibold tracking-[0.14em] uppercase ${
								method.highlight ? 'text-white/80' : 'text-brand-red'
							}`}
						>
							{method.meta}
						</p>
					</div>
				{/each}
			</div>
		</aside>

		<div class="section-card-light p-7 md:p-8">
			<p class="eyebrow">Request a Quote</p>
			<h2
				class="mt-3 text-5xl leading-none font-bold tracking-[0.04em] text-stone-900 uppercase md:text-6xl"
			>
				Tell us about the assignment
			</h2>
			<p class="mt-4 max-w-2xl text-base leading-8 text-stone-700">
				Include timeline, location, service type, and key concerns.
			</p>

			{#if formStatus.message}
				<div
					class={`mt-6 flex items-start justify-between gap-4 rounded-[1rem] border px-4 py-4 text-sm font-medium ${
						formStatus.error
							? 'border-red-300 bg-red-50 text-red-700'
							: 'border-emerald-300 bg-emerald-50 text-emerald-700'
					}`}
				>
					<p>{formStatus.message}</p>
					<button type="button" onclick={closeAlert} aria-label="Close message">
						<i class="fas fa-xmark"></i>
					</button>
				</div>
			{/if}

			<form class="mt-6 grid gap-4 md:grid-cols-2" onsubmit={handleSubmit}>
				<div class="grid gap-2">
					<label for="name" class="text-xs font-semibold tracking-[0.14em] text-stone-700 uppercase"
						>Full Name <span class="text-brand-red">*</span></label
					>
					<input
						id="name"
						type="text"
						bind:value={formData.name}
						required
						class="focus:border-brand-red focus:ring-brand-red/20 rounded-2xl border-stone-300/80 bg-white px-4 py-3 text-stone-900"
					/>
				</div>

				<div class="grid gap-2">
					<label
						for="email"
						class="text-xs font-semibold tracking-[0.14em] text-stone-700 uppercase"
						>Email Address <span class="text-brand-red">*</span></label
					>
					<input
						id="email"
						type="email"
						bind:value={formData.email}
						required
						class="focus:border-brand-red focus:ring-brand-red/20 rounded-2xl border-stone-300/80 bg-white px-4 py-3 text-stone-900"
					/>
				</div>

				<div class="grid gap-2">
					<label
						for="phone"
						class="text-xs font-semibold tracking-[0.14em] text-stone-700 uppercase"
						>Phone Number</label
					>
					<input
						id="phone"
						type="tel"
						bind:value={formData.phone}
						class="focus:border-brand-red focus:ring-brand-red/20 rounded-2xl border-stone-300/80 bg-white px-4 py-3 text-stone-900"
					/>
				</div>

				<div class="grid gap-2">
					<label
						for="company"
						class="text-xs font-semibold tracking-[0.14em] text-stone-700 uppercase"
						>Company or Organization</label
					>
					<input
						id="company"
						type="text"
						bind:value={formData.company}
						class="focus:border-brand-red focus:ring-brand-red/20 rounded-2xl border-stone-300/80 bg-white px-4 py-3 text-stone-900"
					/>
				</div>

				<div class="grid gap-2 md:col-span-2">
					<label
						for="serviceType"
						class="text-xs font-semibold tracking-[0.14em] text-stone-700 uppercase"
						>Service Interest</label
					>
					<select
						id="serviceType"
						bind:value={formData.serviceType}
						class="focus:border-brand-red focus:ring-brand-red/20 rounded-2xl border-stone-300/80 bg-white px-4 py-3 text-stone-900"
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

				<div class="grid gap-2 md:col-span-2">
					<label
						for="message"
						class="text-xs font-semibold tracking-[0.14em] text-stone-700 uppercase"
						>Message <span class="text-brand-red">*</span></label
					>
					<textarea
						id="message"
						bind:value={formData.message}
						required
						class="focus:border-brand-red focus:ring-brand-red/20 min-h-48 rounded-[1.25rem] border-stone-300/80 bg-white px-4 py-3 text-stone-900"
					></textarea>
				</div>

				<div class="md:col-span-2">
					<button type="submit" class="btn-primary">Send Message</button>
					<p class="mt-3 text-xs tracking-[0.14em] text-stone-500 uppercase">
						Your information is handled confidentially.
					</p>
				</div>
			</form>
		</div>
	</div>
</section>
