<script lang="ts">
	import { enhance } from '$app/forms';
	import { PUBLIC_BACKEND_API } from '$env/static/public';
	import type { ClassSchedule, Course } from '$lib/api/course';
	import { formatDateRange, formatTimeRange } from '$lib/utils/course-format';
	import { calculateSalesTax } from '$lib/utils/sales-tax';
	import { onMount } from 'svelte';

	let { data, form } = $props();

	const course: Course = data.course;
	const schedules = course.class_schedules ?? [];
	const scheduleRequired = course.class_type !== 'online';
	const metaDescription = (
		course.short_description ||
		`${course.title} security training from SAPS. Register online with secure checkout.`
	)
		.replace(/<[^>]*>/g, '')
		.slice(0, 155);

	let selectedSchedule = $state<ClassSchedule | null>(schedules[0] ?? null);
	let showAllSchedules = $state(false);
	let ticketId = $state('');
	let transactionData = $state('');
	let customerId = $state('');
	const classTotal = course.price;
	let sdkReady = $state(false);
	let paymentAmount = 0;
	let paymentInitSeq = 0;
	let isProcessing = $state(false);
	let isSubmitting = $state(false);
	let error = $state('');
	let success = $state('');
	let tosAgreed = $state(false);

	let client_token = $state('');
	const fortisEnv = data.props?.fortisEnv;
	let paymentFormLoading = $state(true);
	let paymentFormError = $state('');
	let paymentAuthorized = $state(false);

	let studentInfo = $state({
		firstName: '',
		lastName: '',
		email: '',
		phone: '',
		address: '',
		city: '',
		state: '',
		zipCode: '',
		driversLicenseNumber: '',
		driversLicenseState: '',
		driversLicenseExp: ''
	});

	const usStates = [
		{ value: 'AL', label: 'Alabama' },
		{ value: 'AK', label: 'Alaska' },
		{ value: 'AZ', label: 'Arizona' },
		{ value: 'AR', label: 'Arkansas' },
		{ value: 'CA', label: 'California' },
		{ value: 'CO', label: 'Colorado' },
		{ value: 'CT', label: 'Connecticut' },
		{ value: 'DE', label: 'Delaware' },
		{ value: 'FL', label: 'Florida' },
		{ value: 'GA', label: 'Georgia' },
		{ value: 'HI', label: 'Hawaii' },
		{ value: 'ID', label: 'Idaho' },
		{ value: 'IL', label: 'Illinois' },
		{ value: 'IN', label: 'Indiana' },
		{ value: 'IA', label: 'Iowa' },
		{ value: 'KS', label: 'Kansas' },
		{ value: 'KY', label: 'Kentucky' },
		{ value: 'LA', label: 'Louisiana' },
		{ value: 'ME', label: 'Maine' },
		{ value: 'MD', label: 'Maryland' },
		{ value: 'MA', label: 'Massachusetts' },
		{ value: 'MI', label: 'Michigan' },
		{ value: 'MN', label: 'Minnesota' },
		{ value: 'MS', label: 'Mississippi' },
		{ value: 'MO', label: 'Missouri' },
		{ value: 'MT', label: 'Montana' },
		{ value: 'NE', label: 'Nebraska' },
		{ value: 'NV', label: 'Nevada' },
		{ value: 'NH', label: 'New Hampshire' },
		{ value: 'NJ', label: 'New Jersey' },
		{ value: 'NM', label: 'New Mexico' },
		{ value: 'NY', label: 'New York' },
		{ value: 'NC', label: 'North Carolina' },
		{ value: 'ND', label: 'North Dakota' },
		{ value: 'OH', label: 'Ohio' },
		{ value: 'OK', label: 'Oklahoma' },
		{ value: 'OR', label: 'Oregon' },
		{ value: 'PA', label: 'Pennsylvania' },
		{ value: 'RI', label: 'Rhode Island' },
		{ value: 'SC', label: 'South Carolina' },
		{ value: 'SD', label: 'South Dakota' },
		{ value: 'TN', label: 'Tennessee' },
		{ value: 'TX', label: 'Texas' },
		{ value: 'UT', label: 'Utah' },
		{ value: 'VT', label: 'Vermont' },
		{ value: 'VA', label: 'Virginia' },
		{ value: 'WA', label: 'Washington' },
		{ value: 'WV', label: 'West Virginia' },
		{ value: 'WI', label: 'Wisconsin' },
		{ value: 'WY', label: 'Wyoming' }
	];

	// Totals: sales tax applies when the billing state (and optionally ZIP) matches the course's tax settings
	const salesTax = $derived(calculateSalesTax(course, studentInfo.state, studentInfo.zipCode));
	const orderTotal = $derived(Math.round((classTotal + salesTax) * 100) / 100);
	const billingReady = $derived(
		!!studentInfo.state && /^\d{5}(-\d{4})?$/.test(studentInfo.zipCode.trim())
	);

	// (Re)load the payment form whenever the taxed total changes before payment is authorized
	$effect(() => {
		if (sdkReady && billingReady && !paymentAuthorized && orderTotal !== paymentAmount) {
			initPayment(orderTotal);
		}
	});

	$effect(() => {
		if (form?.error) {
			error = form.error;
			isSubmitting = false;
			isProcessing = false;
		}
	});

	async function createTransactionIntentionWithAmount(amount: number): Promise<string | null> {
		try {
			const apiBase = (PUBLIC_BACKEND_API || 'http://127.0.0.1:3000').replace(/\/$/, '');
			const response = await fetch(`${apiBase}/api/v1/fortis/client-token?amount=${amount}`, {
				method: 'GET',
				headers: { 'Content-Type': 'application/json' }
			});

			if (!response.ok) return null;
			const tokenData = await response.json();
			return tokenData.clientToken;
		} catch {
			return null;
		}
	}

	// initPayment: create a Fortis ticket intention for the taxed order total and (re)mount the payment form
	async function initPayment(amount: number) {
		// Step 1: remember the amount and tag this attempt so stale responses are ignored
		paymentAmount = amount;
		const seq = ++paymentInitSeq;
		paymentFormLoading = true;
		paymentFormError = '';

		// Step 2: create a ticket intention for the exact amount, including sales tax
		const tokenToUse = await createTransactionIntentionWithAmount(amount);
		if (seq !== paymentInitSeq) return;
		if (!tokenToUse || !(window as any).Commerce) {
			paymentFormLoading = false;
			paymentFormError = !tokenToUse
				? 'Payment system initialization failed. Please refresh the page.'
				: 'Payment system initialization failed because Commerce SDK did not load.';
			error = paymentFormError;
			return;
		}
		client_token = tokenToUse;

		// Step 3: clear any previous form and mount Fortis Elements with the new token
		document.getElementById('single-page-payment')!.innerHTML = '';
		try {
			const elements = new (window as any).Commerce.elements(tokenToUse);

			elements.create({
				container: '#single-page-payment',
				appearance: {
					colorButtonSelectedBackground: '#c70705',
					colorButtonSelectedText: '#ffffff',
					colorButtonActionBackground: '#c70705',
					colorButtonActionText: '#ffffff',
					colorButtonBackground: '#ffffff'
				},
				theme: 'default',
				showReceipt: false,
				environment: fortisEnv,
				view: 'card-single-field',
				language: 'en-us',
				defaultCountry: 'US'
			});

			elements.on('ready', () => {
				paymentFormLoading = false;
			});
			elements.on('validationError', () => {
				error = 'Please check your payment information and try again.';
				isProcessing = false;
			});
			elements.on('done', (event: any) => {
				ticketId = event.data.id;
				transactionData = JSON.stringify(event.data);
				paymentAuthorized = true;
				customerId = studentInfo.email;
				success = 'Payment authorized successfully. Complete enrollment to reserve your seat.';
			});
			elements.on('error', () => {
				error = 'Payment processing error. Please check your information and try again.';
				isProcessing = false;
			});
			elements.on('tokenExpired', () => {
				error = 'Your payment token has expired. Please refresh the page and try again.';
				isProcessing = false;
			});
		} catch {
			paymentFormLoading = false;
			paymentFormError = 'Failed to initialize payment form. Please refresh the page.';
			error = paymentFormError;
		}
	}

	onMount(() => {
		// Load the Fortis SDK; the payment form mounts once billing state and ZIP are entered
		const script = document.createElement('script');
		script.src = 'https://js.fortis.tech/commercejs-v1.0.0.min.js';
		script.onload = () => {
			sdkReady = true;
		};
		script.onerror = () => {
			paymentFormLoading = false;
			paymentFormError = 'Failed to load payment system. Please check your connection and refresh.';
			error = paymentFormError;
		};

		document.head.appendChild(script);
	});

	function handleSubmit() {
		if (isSubmitting) return false;

		error = '';
		success = '';

		if (scheduleRequired && !selectedSchedule) {
			error = 'Please select a class session before completing enrollment.';
			return false;
		}

		if (
			!studentInfo.firstName ||
			!studentInfo.lastName ||
			!studentInfo.email ||
			!studentInfo.phone ||
			!studentInfo.address ||
			!studentInfo.city ||
			!studentInfo.state ||
			!studentInfo.zipCode ||
			!studentInfo.driversLicenseNumber ||
			!studentInfo.driversLicenseState ||
			!studentInfo.driversLicenseExp
		) {
			error = 'Please fill in all required fields.';
			return false;
		}

		if (!tosAgreed) {
			error = 'You must agree to the Terms of Service and Privacy Policy before enrolling.';
			return false;
		}

		if (!ticketId || !transactionData) {
			error = 'Payment information is not ready. Please complete payment details and try again.';
			return false;
		}

		customerId = studentInfo.email;
		isSubmitting = true;
		isProcessing = true;
		return true;
	}

	function formatPrice(price: number): string {
		return `$${price.toFixed(2)}`;
	}

	function getCheckoutJson(): string {
		return JSON.stringify([
			{
				id: course.id,
				scheduleId: selectedSchedule?.id || '',
				title: course.title,
				price: course.price,
				startDate: selectedSchedule?.start_date || ''
			}
		]);
	}
</script>

<svelte:head>
	<title>{course.title} Checkout | SAPS Security Training</title>
	<meta name="description" content={metaDescription} />
	<link rel="canonical" href={data.canonicalUrl} />
	<meta property="og:type" content="product" />
	<meta property="og:title" content={`${course.title} | SAPS Security Training`} />
	<meta property="og:description" content={metaDescription} />
	<meta property="og:url" content={data.canonicalUrl} />
	{#if course.thumbnail_url}
		<meta property="og:image" content={course.thumbnail_url} />
		<meta name="twitter:image" content={course.thumbnail_url} />
	{/if}
	<meta name="twitter:card" content={course.thumbnail_url ? 'summary_large_image' : 'summary'} />
	<meta name="twitter:title" content={`${course.title} | SAPS Security Training`} />
	<meta name="twitter:description" content={metaDescription} />
</svelte:head>

<section class="bg-brand-black text-white">
	<div class="site-wrap grid gap-8 py-10 md:py-14 xl:grid-cols-[minmax(0,1fr)_25rem] xl:items-end">
		<div>
			<p class="eyebrow">Course Registration</p>
			<div class="mt-3 flex flex-wrap gap-2">
				<span class="rounded-sm border border-white/15 bg-white/10 px-3 py-1 text-xs font-bold tracking-[0.12em] uppercase">
					{course.state_license}
				</span>
				<span class="rounded-sm border border-white/15 bg-white/10 px-3 py-1 text-xs font-bold tracking-[0.12em] uppercase">
					{course.class_type === 'in-person' ? 'In Person' : course.class_type === 'recorded' ? 'On Demand' : course.class_type === 'online' ? 'Online Only' : 'Streaming'}
				</span>
			</div>
			<h1 class="mt-4 max-w-4xl text-5xl leading-none font-extrabold text-white md:text-7xl">
				{course.title}
			</h1>
			<p class="mt-5 max-w-3xl text-base leading-7 text-stone-300 md:text-lg">
				{course.short_description}
			</p>
		</div>

		<aside class="rounded-lg border border-white/10 bg-white p-5 text-stone-950 shadow-[0_20px_48px_rgba(0,0,0,0.3)]">
			<p class="font-display text-brand-red text-sm font-bold tracking-[0.16em] uppercase">
				Start Here
			</p>
			<div class="mt-4 flex items-end justify-between gap-4">
				<div>
					<p class="text-xs font-bold tracking-[0.14em] text-black uppercase">Course Price</p>
					<p class="font-display text-brand-red mt-1 text-5xl leading-none font-extrabold">
						{formatPrice(course.price)}
					</p>
				</div>
				<a href="#checkout" class="btn-primary shrink-0">Enroll Now</a>
			</div>
			<div class="mt-5 grid gap-3 border-t border-stone-200 pt-5 text-sm text-black">
				<p><i class="fas fa-location-dot text-brand-red mr-2"></i>{course.location}</p>
				<p><i class="fas fa-user-shield text-brand-red mr-2"></i>{course.instructors?.[0]?.name ?? 'TBA'}</p>
				<p>
					<i class="fas fa-calendar-days text-brand-red mr-2"></i>
					{#if selectedSchedule}
						{formatDateRange(selectedSchedule.start_date, selectedSchedule.end_date)}
					{:else}
						Online registration available
					{/if}
				</p>
			</div>
		</aside>
	</div>
</section>

<section class="bg-brand-sand border-b border-slate-200">
	<div class="site-wrap grid gap-6 py-8 lg:grid-cols-[minmax(0,1fr)_minmax(300px,0.48fr)]">
		<div class="space-y-6">
			<!-- singlepage: course thumbnail -->
			<div
				class="section-card relative aspect-[16/10] overflow-hidden bg-[linear-gradient(135deg,rgba(199,7,5,0.8),rgba(16,16,16,0.95))]"
			>
				{#if course.thumbnail_url}
					<img
						src={course.thumbnail_url}
						alt={course.title}
						class="h-full w-full object-cover object-center"
						onerror={(e) => {
							const target = e.currentTarget as HTMLImageElement;
							const fallback = target.nextElementSibling as HTMLElement;
							target.style.display = 'none';
							if (fallback) fallback.style.display = 'flex';
						}}
					/>
				{/if}
				<div
					class={`absolute inset-0 items-center justify-center ${course.thumbnail_url ? 'hidden' : 'flex'}`}
				>
					<i class="fas fa-graduation-cap text-6xl text-white"></i>
				</div>
			</div>

			<div class="section-card bg-white p-6 md:p-8">
				<p class="eyebrow">Course Brief</p>
				<div
					class="prose prose-stone mt-4 max-w-none prose-headings:font-display prose-headings:uppercase prose-headings:tracking-[0.04em] prose-p:leading-7"
				>
					{@html course.long_description || course.short_description}
				</div>
			</div>
		</div>

		<div class="section-card bg-white p-6 md:p-8">
			<p class="eyebrow">{course.class_type === 'online' ? 'Course Access' : 'Select Class'}</p>
			{#if course.class_type === 'online'}
				<div class="mt-4 rounded-md border border-brand-border bg-slate-50 p-4 text-sm leading-6 text-black">
					<p class="font-display text-2xl leading-none font-bold tracking-[0.04em] text-stone-950 uppercase">
						Self-paced online course
					</p>
					<p class="mt-2">Begin after enrollment and continue from your student dashboard.</p>
				</div>
			{:else if schedules.length > 0}
				<div class="mt-4 grid gap-3">
					{#each schedules.slice(0, showAllSchedules ? schedules.length : 4) as schedule}
						<button
							type="button"
							class={`rounded-md border p-4 text-left transition ${
								selectedSchedule?.id === schedule.id
									? 'border-brand-red bg-red-50'
									: 'border-brand-border bg-white hover:border-slate-400'
							}`}
							onclick={() => (selectedSchedule = schedule)}
						>
							<p class="font-display text-2xl leading-none font-bold tracking-[0.04em] text-stone-950 uppercase">
								{formatDateRange(schedule.start_date, schedule.end_date)}
							</p>
							<p class="mt-2 text-sm text-black">
								{formatTimeRange(schedule.start_date, schedule.end_date)}
							</p>
							<p class="mt-2 text-xs font-bold tracking-[0.12em] text-black uppercase">
								{schedule.unlimited_seats ? 'Unlimited enrollment' : `${schedule.available_seats} seats available`}
							</p>
						</button>
					{/each}
				</div>
				{#if schedules.length > 4}
					<button
						type="button"
						class="font-display text-brand-red hover:text-brand-red-bright mt-4 text-sm font-bold tracking-[0.14em] uppercase"
						onclick={() => (showAllSchedules = !showAllSchedules)}
					>
						{showAllSchedules ? 'Show Fewer Sessions' : `Show All ${schedules.length} Sessions`}
					</button>
				{/if}
			{:else}
				<div class="mt-4 rounded-md border border-brand-border bg-slate-50 p-4 text-sm leading-6 text-black">
					No Classes Scheduled
				</div>
			{/if}
		</div>
	</div>
</section>

<section id="checkout" class="site-wrap py-8 md:py-10">
	<form
		method="POST"
		autocomplete="off"
		use:enhance={({ cancel }) => {
			if (!handleSubmit()) {
				cancel();
				return;
			}
			return async ({ result, update }) => {
				if (result.type === 'failure') {
					const errorMsg =
						result.data && typeof result.data === 'object' && 'error' in result.data
							? String(result.data.error)
							: 'Enrollment failed. Please try again.';
					error = errorMsg;
				} else if (result.type === 'error') {
					error = 'A server error occurred. Please try again.';
				}
				await update();
				isSubmitting = false;
				isProcessing = false;
			};
		}}
	>
		<div class="grid gap-6 lg:grid-cols-[minmax(0,1fr)_25rem] lg:items-start">
			<div class="space-y-5">
				<div class="section-card bg-white">
					<div class="border-b border-slate-200 px-6 py-5 md:px-8">
						<p class="eyebrow"><i class="fas fa-user mr-2"></i>Step 1</p>
						<h2 class="mt-2 text-4xl leading-none font-bold tracking-[0.04em] text-stone-900 uppercase">
							Student Details
						</h2>
					</div>
					<div class="p-6 md:p-8">
						<div class="grid gap-4 sm:grid-cols-2">
							<div class="grid gap-2">
								<label for="firstName" class="field-label">First Name <span class="text-brand-red">*</span></label>
								<input id="firstName" type="text" bind:value={studentInfo.firstName} required class="field-input" />
							</div>
							<div class="grid gap-2">
								<label for="lastName" class="field-label">Last Name <span class="text-brand-red">*</span></label>
								<input id="lastName" type="text" bind:value={studentInfo.lastName} required class="field-input" />
							</div>
						</div>

						<div class="mt-4 grid gap-4 sm:grid-cols-2">
							<div class="grid gap-2">
								<label for="email" class="field-label">Email Address <span class="text-brand-red">*</span></label>
								<input id="email" type="email" bind:value={studentInfo.email} required class="field-input" />
							</div>
							<div class="grid gap-2">
								<label for="phone" class="field-label">Phone Number <span class="text-brand-red">*</span></label>
								<input id="phone" type="tel" bind:value={studentInfo.phone} required class="field-input" />
							</div>
						</div>

						<div class="my-6 border-t border-stone-200"></div>
						<p class="field-label text-black">Address Information</p>

						<div class="mt-4 grid gap-4">
							<div class="grid gap-2">
								<label for="address" class="field-label">Street Address <span class="text-brand-red">*</span></label>
								<input id="address" type="text" bind:value={studentInfo.address} required class="field-input" />
							</div>
							<div class="grid gap-4 sm:grid-cols-3">
								<div class="grid gap-2">
									<label for="city" class="field-label">City <span class="text-brand-red">*</span></label>
									<input id="city" type="text" bind:value={studentInfo.city} required class="field-input" />
								</div>
								<div class="grid gap-2">
									<label for="state" class="field-label">State <span class="text-brand-red">*</span></label>
									<!-- calculateSalesTax: billing state and ZIP drive sales tax, locked once payment is authorized -->
									<select id="state" bind:value={studentInfo.state} required disabled={paymentAuthorized} class="field-input">
										<option value="">Select...</option>
										{#each usStates as s}
											<option value={s.value}>{s.label}</option>
										{/each}
									</select>
								</div>
								<div class="grid gap-2">
									<label for="zipCode" class="field-label">ZIP <span class="text-brand-red">*</span></label>
									<input id="zipCode" type="text" bind:value={studentInfo.zipCode} required disabled={paymentAuthorized} class="field-input" />
								</div>
							</div>
						</div>

						<div class="my-6 border-t border-stone-200"></div>
						<p class="field-label text-black">Driver's License Information</p>

						<div class="mt-4 grid gap-4 sm:grid-cols-3">
							<div class="grid gap-2">
								<label for="driversLicenseNumber" class="field-label">License Number <span class="text-brand-red">*</span></label>
								<input
									id="driversLicenseNumber"
									type="text"
									bind:value={studentInfo.driversLicenseNumber}
									required
									class="field-input"
								/>
							</div>
							<div class="grid gap-2">
								<label for="driversLicenseState" class="field-label">Issuing State <span class="text-brand-red">*</span></label>
								<select
									id="driversLicenseState"
									bind:value={studentInfo.driversLicenseState}
									required
									class="field-input"
								>
									<option value="">Select...</option>
									{#each usStates as s}
										<option value={s.value}>{s.label}</option>
									{/each}
								</select>
							</div>
							<div class="grid gap-2">
								<label for="driversLicenseExp" class="field-label">Expiration <span class="text-brand-red">*</span></label>
								<input
									id="driversLicenseExp"
									type="date"
									bind:value={studentInfo.driversLicenseExp}
									required
									class="field-input"
								/>
							</div>
						</div>
					</div>
				</div>

				<div class="section-card bg-white">
					<div class="border-b border-slate-200 px-6 py-5 md:px-8">
						<p class="eyebrow"><i class="fas fa-credit-card mr-2"></i>Step 2</p>
						<h2 class="mt-2 text-4xl leading-none font-bold tracking-[0.04em] text-stone-900 uppercase">
							Secure Payment
						</h2>
					</div>
					<div class="p-6 md:p-8">
						<input type="hidden" name="firstName" value={studentInfo.firstName} />
						<input type="hidden" name="lastName" value={studentInfo.lastName} />
						<input type="hidden" name="email" value={studentInfo.email} />
						<input type="hidden" name="phone" value={studentInfo.phone} />
						<input type="hidden" name="address" value={studentInfo.address} />
						<input type="hidden" name="city" value={studentInfo.city} />
						<input type="hidden" name="state" value={studentInfo.state} />
						<input type="hidden" name="zipCode" value={studentInfo.zipCode} />
						<input type="hidden" name="driversLicenseNumber" value={studentInfo.driversLicenseNumber} />
						<input type="hidden" name="driversLicenseState" value={studentInfo.driversLicenseState} />
						<input type="hidden" name="driversLicenseExp" value={studentInfo.driversLicenseExp} />
						<input type="hidden" name="totalAmount" value={orderTotal} />
						<input type="hidden" name="cartItems" value={getCheckoutJson()} />
						<input type="hidden" name="ticketId" value={ticketId} />
						<input type="hidden" name="transactionData" value={transactionData} />
						<input type="hidden" name="customerId" value={customerId} />
						<input type="hidden" name="token" bind:value={client_token} />

						{#if ticketId === ''}
							<p class="text-sm font-semibold text-black">Payment Details</p>
							<p class="mt-1 flex items-center gap-1.5 text-xs text-black">
								<i class="fas fa-lock"></i>
								Your payment information is secure and encrypted.
							</p>

							{#if !billingReady}
								<!-- initPayment: waits for billing state and ZIP so the charge includes sales tax -->
								<div class="mt-4 flex items-center gap-3 rounded-md border border-sky-300/60 bg-sky-50 px-4 py-4 text-sm text-sky-700">
									<i class="fas fa-info-circle shrink-0"></i>
									Enter your billing state and ZIP code above to calculate sales tax and load the payment form.
								</div>
							{:else if paymentFormLoading}
								<div class="mt-4 flex items-center gap-3 rounded-md border border-stone-200 bg-slate-50 px-4 py-4 text-sm text-black">
									<div class="border-t-brand-red h-5 w-5 shrink-0 animate-spin rounded-full border-2 border-stone-200"></div>
									Loading secure payment form...
								</div>
							{/if}

							{#if paymentFormError}
								<div class="mt-4 flex items-start gap-3 rounded-md border border-red-300/60 bg-red-50 px-4 py-3 text-sm text-red-700">
									<i class="fas fa-exclamation-triangle mt-0.5 shrink-0"></i>
									{paymentFormError}
								</div>
							{/if}

							<div
								id="single-page-payment"
								class="mt-4 min-h-[150px] rounded-md border border-stone-200 bg-white p-4 shadow-inner"
								class:hidden={paymentFormLoading || !billingReady}
							></div>

							{#if fortisEnv === 'sandbox' || fortisEnv === 'development'}
								<div class="mt-4 flex items-start gap-3 rounded-md border border-amber-300/60 bg-amber-50 px-4 py-3 text-sm text-amber-800">
									<i class="fas fa-exclamation-triangle mt-0.5 shrink-0"></i>
									<span><strong>Test Mode:</strong> This is a sandbox environment. Use test card numbers only.</span>
								</div>
							{/if}
						{:else}
							<div class="flex items-start gap-3 rounded-md border border-emerald-300/60 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
								<i class="fas fa-check-circle mt-0.5 shrink-0"></i>
								Payment information verified. Click "Complete Enrollment" to finish.
							</div>
						{/if}
					</div>
				</div>

				{#if error}
					<div class="flex items-start gap-3 rounded-md border border-red-300/60 bg-red-50 px-4 py-4 text-sm text-red-700">
						<i class="fas fa-exclamation-triangle mt-0.5 shrink-0"></i>
						{error}
					</div>
				{/if}

				{#if success}
					<div class="flex items-start gap-3 rounded-md border border-emerald-300/60 bg-emerald-50 px-4 py-4 text-sm text-emerald-700">
						<i class="fas fa-check-circle mt-0.5 shrink-0"></i>
						{success}
					</div>
				{/if}

				<div class="section-card bg-white p-5 md:p-6">
					<label class="flex cursor-pointer items-start gap-3">
						<input
							id="tosAgreement"
							type="checkbox"
							bind:checked={tosAgreed}
							required
							class="text-brand-red focus:ring-brand-red/20 mt-0.5 h-4 w-4 shrink-0 rounded border-stone-300"
						/>
						<span class="text-sm leading-6 text-black">
							I agree to the
							<a href="/terms-of-service" target="_blank" rel="noopener noreferrer" class="text-brand-red hover:text-brand-red-bright underline">
								Terms of Service
							</a>
							and
							<a href="/privacy-policy" target="_blank" rel="noopener noreferrer" class="text-brand-red hover:text-brand-red-bright underline">
								Privacy Policy
							</a>.
							<span class="text-brand-red">*</span>
						</span>
					</label>
				</div>

				{#if ticketId !== ''}
					<button type="submit" class="btn-primary w-full py-4 text-base" disabled={isProcessing || isSubmitting}>
						{#if isProcessing || isSubmitting}
							<div class="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white"></div>
							Processing Enrollment...
						{:else}
							<i class="fas fa-graduation-cap"></i>
							Complete Enrollment
						{/if}
					</button>
				{:else}
					<div class="flex items-center gap-3 rounded-md border border-sky-300/60 bg-sky-50 px-4 py-4 text-sm text-sky-700">
						<i class="fas fa-info-circle shrink-0"></i>
						Complete payment information above to continue.
					</div>
				{/if}
			</div>

			<aside class="lg:sticky lg:top-32">
				<div class="bg-brand-black overflow-hidden rounded-lg border border-black text-white shadow-[0_18px_40px_rgba(17,18,20,0.18)]">
					<div class="bg-brand-panel border-b border-white/10 px-6 py-5">
						<p class="eyebrow">Enrollment Summary</p>
						<h2 class="mt-2 text-3xl leading-none font-extrabold text-white">Single Course Checkout</h2>
					</div>

					<div class="px-6 py-5">
						<div class="flex gap-3">
							<div class="text-brand-red-bright flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-white/10">
								<i class="fas fa-shield-halved"></i>
							</div>
							<div class="min-w-0">
								<p class="text-base leading-5 font-bold text-white">{course.title}</p>
								<p class="mt-2 text-xs text-stone-400">{course.instructors?.[0]?.name ?? 'TBA'}</p>
								{#if selectedSchedule}
									<p class="mt-2 text-xs leading-5 text-stone-300">
										{formatDateRange(selectedSchedule.start_date, selectedSchedule.end_date)}<br />
										{formatTimeRange(selectedSchedule.start_date, selectedSchedule.end_date)}
									</p>
								{:else}
									<p class="mt-2 text-xs text-sky-300">Online course registration</p>
								{/if}
							</div>
						</div>
					</div>

					<div class="bg-brand-panel border-t border-white/10 px-6 py-5">
						<div class="flex items-center justify-between text-sm">
							<span class="text-stone-400">Subtotal</span>
							<span class="font-semibold text-white">{formatPrice(classTotal)}</span>
						</div>
						<div class="mt-2 flex items-center justify-between text-sm">
							<span class="text-stone-400">Sales Tax</span>
							<span class="font-semibold text-white">{formatPrice(salesTax)}</span>
						</div>
						<div class="mt-3 flex items-center justify-between border-t border-white/10 pt-3">
							<span class="font-display text-base font-bold text-white uppercase">Total</span>
							<span class="font-display text-brand-red-bright text-2xl font-extrabold">
								{formatPrice(orderTotal)}
							</span>
						</div>
						<div class="mt-5 rounded-md border border-white/10 bg-white/5 px-4 py-3 text-xs leading-5 text-stone-300">
							<i class="fas fa-lock text-brand-red-bright mr-1"></i>
							Secure payment authorization is required before final enrollment submission.
						</div>
					</div>
				</div>
			</aside>
		</div>
	</form>
</section>
