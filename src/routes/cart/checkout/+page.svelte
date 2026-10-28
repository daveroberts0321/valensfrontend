<!-- Course Checkout Page — Fortis Payment Integration -->
<script lang="ts">
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import { cartItems, cartTotal, clearCart, removeItem } from '$lib/stores/cartStore';
	import { enhance } from '$app/forms';
	import { PUBLIC_BACKEND_API } from '$env/static/public';
	import { courseApi, type Course } from '$lib/api/course';
	import { validateCoupon } from '$lib/api/coupon';
	import { calculateSalesTax } from '$lib/utils/sales-tax';
	import type { CartItem } from '$lib/types/cart';
	import {
		trackAddContactInfo,
		trackAddPaymentInfo,
		trackBeginCheckout,
		trackPurchase,
		trackRemoveFromCart,
		type StapeUserData
	} from '$lib/utils/analytics';

	export let data;
	export let form;

	let classId = '';
	let ticketId = '';
	let customerId = '';
	let freshCourses: Record<string, Course> = {};
	let sdkReady = false;
	let paymentAmount = 0;
	let paymentInitSeq = 0;

	let isProcessing = false;
	let isSubmitting = false;
	let error = '';
	let success = '';
	let tosAgreed = false;

	$: if (form?.error) {
		error = form.error;
		isSubmitting = false;
		isProcessing = false;
	}

	let client_token = '';
	const fortisEnv = data.props?.fortisEnv;
	let transactionData = '';
	let paymentFormLoading = true;
	let paymentFormError = '';
	let paymentAuthorized = false;
	let fortisElements: any = null;
	let checkoutTracked = false;
	let contactInfoTracked = false;
	let purchaseCartSnapshot: CartItem[] = [];

	let studentInfo = {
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
	};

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

	// Coupon: the backend quote is the source of truth for discounted pretax and tax
	type CouponQuote = {
		key: string;
		code: string;
		description: string;
		discountTotal: number;
		taxTotal: number;
		total: number;
		items: { classId: string; discountAmount: number }[];
	};
	let couponInput = '';
	let appliedCouponCode = '';
	let couponQuote: CouponQuote | null = null;
	let couponLoading = false;
	let couponError = '';
	let couponSeq = 0;

	// Totals: tax uses freshly fetched course rates, falling back to the cart snapshot
	$: classTotal = $cartTotal;
	$: salesTax = $cartItems.reduce(
		(sum, item) =>
			sum +
			calculateSalesTax(
				freshCourses[item.course.id] ?? item.course,
				studentInfo.state,
				studentInfo.zipCode
			),
		0
	);
	$: billingReady = !!studentInfo.state && /^\d{5}(-\d{4})?$/.test(studentInfo.zipCode.trim());

	// Re-quote the coupon whenever the cart or billing location changes
	$: couponKey = [
		studentInfo.state,
		studentInfo.zipCode.trim(),
		...$cartItems.map((item) => `${item.course.id}:${item.selectedSchedule?.id ?? ''}`)
	].join('|');
	$: if (appliedCouponCode && !paymentAuthorized && couponQuote?.key !== couponKey) {
		requestCouponQuote(appliedCouponCode, couponKey);
	}
	$: activeQuote = appliedCouponCode && couponQuote?.key === couponKey ? couponQuote : null;
	// Hold the payment form while an applied coupon is waiting on a fresh quote
	$: couponPending = !!appliedCouponCode && !activeQuote;

	$: discountTotal = activeQuote?.discountTotal ?? 0;
	$: displayTax = activeQuote ? activeQuote.taxTotal : salesTax;
	$: orderTotal = activeQuote ? activeQuote.total : Math.round((classTotal + salesTax) * 100) / 100;
	// (Re)load the payment form whenever the taxed total changes before payment is authorized
	$: if (
		sdkReady &&
		billingReady &&
		!couponPending &&
		!paymentAuthorized &&
		orderTotal !== paymentAmount
	) {
		initPayment(orderTotal);
	}

	// requestCouponQuote: ask the backend to price the cart with the coupon (pretax discount → tax)
	async function requestCouponQuote(code: string, key: string) {
		// Step 1: tag this request so out-of-order responses are ignored
		const seq = ++couponSeq;
		couponLoading = true;
		couponError = '';

		try {
			// Step 2: send only ids — the backend loads trusted prices and tax rates
			const result = await validateCoupon({
				code,
				state: studentInfo.state,
				zipCode: studentInfo.zipCode.trim(),
				cartItems: $cartItems.map((item) => ({
					id: item.course.id,
					scheduleId: item.selectedSchedule?.id || ''
				}))
			});
			if (seq !== couponSeq) return;

			// Step 3: cache the quote so Fortis charges the discounted taxed total
			appliedCouponCode = result.coupon.code;
			couponInput = result.coupon.code;
			couponQuote = {
				key,
				code: result.coupon.code,
				description: result.coupon.description ?? '',
				discountTotal: result.discountTotal,
				taxTotal: result.taxTotal,
				total: result.total,
				items: result.items ?? []
			};
		} catch (err) {
			if (seq !== couponSeq) return;
			// A rejected code is removed so checkout falls back to full price
			couponError =
				err instanceof Error ? err.message : 'Unable to apply coupon';
			appliedCouponCode = '';
			couponQuote = null;
		} finally {
			if (seq === couponSeq) couponLoading = false;
		}
	}

	function applyCoupon() {
		const code = couponInput.trim().toUpperCase();
		if (!code || paymentAuthorized) return;
		// Tax (and therefore the quote) depends on billing state + ZIP
		if (!billingReady) {
			couponError = 'Enter your billing state and ZIP before applying a coupon.';
			return;
		}
		// The re-quote reactive block sends the request once the code is set
		couponError = '';
		couponQuote = null;
		appliedCouponCode = code;
	}

	function removeCoupon() {
		if (paymentAuthorized) return;
		couponSeq++;
		appliedCouponCode = '';
		couponQuote = null;
		couponInput = '';
		couponError = '';
		couponLoading = false;
	}

	// Quote items come back in cart order
	function itemDiscount(index: number): number {
		return activeQuote?.items[index]?.discountAmount ?? 0;
	}

	async function createTransactionIntentionWithAmount(amount: number): Promise<string | null> {
		try {
			const apiUrl = `${PUBLIC_BACKEND_API || 'http://127.0.0.1:3000'}/api/v1/fortis/client-token?amount=${amount}`;
			const response = await fetch(apiUrl, {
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
				? 'Payment system initialization failed — missing token. Please refresh the page.'
				: 'Payment system initialization failed — Commerce SDK not loaded. Please refresh the page.';
			error = paymentFormError;
			return;
		}
		client_token = tokenToUse;

		// Step 3: clear any previous form and mount Fortis Elements with the new token
		document.getElementById('payment')!.innerHTML = '';
		try {
			const elements = new (window as any).Commerce.elements(tokenToUse);
			fortisElements = elements;

			elements.create({
				container: '#payment',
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
			elements.on('submitted', () => {});
			elements.on('validationError', () => {
				error = 'Please check your payment information and try again';
				isProcessing = false;
			});
			elements.on('done', (event: any) => {
				ticketId = event.data.id;
				transactionData = JSON.stringify(event.data);
				paymentAuthorized = true;
				customerId = studentInfo.email;
				success = 'Payment authorized successfully! You can now complete your enrollment.';
				// add_payment_info_stape once Fortis authorizes the card
				trackAddPaymentInfo({
					user: stapeUserFromForm(),
					checkoutToken: ticketId,
					items: $cartItems
				});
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

	/** stapeUserFromForm: map checkout student fields into Stape user_data */
	function stapeUserFromForm(): StapeUserData {
		return {
			first_name: studentInfo.firstName,
			last_name: studentInfo.lastName,
			email: studentInfo.email,
			phone: studentInfo.phone,
			street: studentInfo.address,
			city: studentInfo.city,
			region: studentInfo.state,
			zip: studentInfo.zipCode,
			country: 'US'
		};
	}

	onMount(async () => {
		if ($cartItems.length === 0) {
			goto('/courses');
			return;
		}
		classId = $cartItems[0].course.id;

		// begin_checkout_stape when the checkout page has cart contents
		if (!checkoutTracked) {
			trackBeginCheckout({ items: $cartItems });
			checkoutTracked = true;
		}

		// Step 1: refresh each course so tax uses the current admin-set rates
		for (const item of $cartItems) {
			try {
				freshCourses[item.course.id] = await courseApi.getCourseById(item.course.id);
			} catch {
				// keep the cart snapshot if the refresh fails
			}
		}
		freshCourses = freshCourses;

		// Step 2: load the Fortis SDK; the payment form mounts once billing state and ZIP are entered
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

	async function handleSubmit() {
		if (isSubmitting) return false;

		error = '';
		success = '';

		if ($cartItems.length === 0) {
			error = 'Your cart is empty. Please add some courses first.';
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
			error =
				'You must agree to the Terms of Service and Privacy Policy before completing your enrollment.';
			return false;
		}

		if (!ticketId || ticketId === '' || !transactionData) {
			error = 'Payment information is not ready. Please complete payment details and try again.';
			return false;
		}

		customerId = studentInfo.email;
		// Snapshot cart before redirect clears it so purchase_stape keeps line items
		purchaseCartSnapshot = [...$cartItems];
		if (!contactInfoTracked) {
			trackAddContactInfo({
				user: stapeUserFromForm(),
				checkoutToken: ticketId,
				items: purchaseCartSnapshot
			});
			contactInfoTracked = true;
		}
		isSubmitting = true;
		isProcessing = true;
	}

	function handleRemoveCheckoutItem(item: CartItem) {
		removeItem(item.id);
		trackRemoveFromCart(item, stapeUserFromForm());
	}

	function formatPrice(price: number): string {
		return `$${price.toFixed(2)}`;
	}

	function getCartJson(): string {
		return JSON.stringify(
			$cartItems.map((item) => ({
				id: item.course.id,
				scheduleId: item.selectedSchedule?.id || '',
				title: item.course.title,
				price: item.price,
				startDate: item.selectedSchedule?.start_date || ''
			}))
		);
	}
</script>

<svelte:head>
	<title>Checkout — SAPS Security Training</title>
	<meta name="description" content="Complete your course enrollment and payment." />
</svelte:head>

<div class="bg-brand-sand border-b border-slate-200">
	<div class="site-wrap py-10 md:py-14">
		<div class="grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-end">
			<div>
				<p class="eyebrow">Course Enrollment</p>
				<h1 class="section-heading mt-2">Secure Checkout</h1>
				<p class="mt-3 max-w-2xl text-sm leading-6 text-black md:text-base">
					Confirm student details, authorize payment, and complete enrollment in one pass.
				</p>
			</div>
			<div
				class="bg-brand-black rounded-lg border border-black p-5 text-white shadow-[0_18px_40px_rgba(17,18,20,0.16)]"
			>
				<p class="font-display text-brand-red-bright text-xs font-bold tracking-[0.16em] uppercase">
					Checkout Status
				</p>
				<div class="mt-4 grid grid-cols-3 gap-2 text-center">
					<div class="rounded-md bg-white px-2 py-3 text-black">
						<p class="font-display text-lg leading-none font-extrabold">1</p>
						<p class="mt-1 text-[10px] font-bold tracking-[0.1em] uppercase">Details</p>
					</div>
					<div
						class="rounded-md {paymentAuthorized
							? 'bg-white text-black'
							: 'bg-white/10 text-stone-300'} px-2 py-3"
					>
						<p class="font-display text-lg leading-none font-extrabold">2</p>
						<p class="mt-1 text-[10px] font-bold tracking-[0.1em] uppercase">Payment</p>
					</div>
					<div
						class="rounded-md {ticketId
							? 'bg-brand-red text-white'
							: 'bg-white/10 text-stone-300'} px-2 py-3"
					>
						<p class="font-display text-lg leading-none font-extrabold">3</p>
						<p class="mt-1 text-[10px] font-bold tracking-[0.1em] uppercase">Enroll</p>
					</div>
				</div>
			</div>
		</div>
	</div>
</div>

<div class="site-wrap py-8 md:py-10">
	{#if $cartItems.length === 0}
		<div class="section-card-light p-12 text-center">
			<i class="fas fa-shopping-cart text-5xl text-black"></i>
			<p class="font-display mt-5 text-4xl leading-none font-bold text-stone-900 uppercase">
				Cart is empty
			</p>
			<p class="mt-3 text-sm leading-7 text-black">Add some courses to get started.</p>
			<a href="/courses" class="btn-primary mt-7">Browse Courses</a>
		</div>
	{:else}
		<form
			method="POST"
			autocomplete="off"
			use:enhance={({ cancel }) => {
				if (!handleSubmit()) {
					cancel();
					return;
				}
				return async ({ result, update }) => {
					// Server redirects to confirmation on success — fire purchase_stape first
					if (result.type === 'redirect') {
						const orderMatch = result.location.match(/orderNumber=([^&]+)/);
						const transactionId = orderMatch?.[1] || ticketId;
						trackPurchase({
							transactionId,
							value: Number(paymentAmount) || purchaseCartSnapshot.reduce(
								(sum, item) => sum + (item.totalPrice ?? item.price),
								0
							),
							items: purchaseCartSnapshot,
							user: stapeUserFromForm(),
							checkoutToken: ticketId
						});
						clearCart();
					} else if (result.type === 'success') {
						clearCart();
					} else if (result.type === 'failure') {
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
				<!-- ── LEFT: Form ──────────────────────────────── -->
				<div class="space-y-5">
					<!-- Student Information -->
					<div class="section-card bg-white">
						<div class="border-b border-slate-200 bg-white px-6 py-5 md:px-8">
							<p class="eyebrow">
								<i class="fas fa-user mr-2"></i>Step 1
							</p>
							<h2
								class="mt-2 text-4xl leading-none font-bold tracking-[0.04em] text-stone-900 uppercase"
							>
								Student Details
							</h2>
						</div>
						<div class="p-6 md:p-8">
							<!-- Name row -->
							<div class="grid gap-4 sm:grid-cols-2">
								<div class="grid gap-2">
									<label for="firstName" class="field-label">
										First Name <span class="text-brand-red">*</span>
									</label>
									<input
										type="text"
										id="firstName"
										bind:value={studentInfo.firstName}
										required
										class="field-input"
									/>
								</div>
								<div class="grid gap-2">
									<label for="lastName" class="field-label">
										Last Name <span class="text-brand-red">*</span>
									</label>
									<input
										type="text"
										id="lastName"
										bind:value={studentInfo.lastName}
										required
										class="field-input"
									/>
								</div>
							</div>

							<!-- Contact row -->
							<div class="mt-4 grid gap-4 sm:grid-cols-2">
								<div class="grid gap-2">
									<label for="email" class="field-label">
										Email Address <span class="text-brand-red">*</span>
									</label>
									<input
										type="email"
										id="email"
										bind:value={studentInfo.email}
										required
										class="field-input"
									/>
								</div>
								<div class="grid gap-2">
									<label for="phone" class="field-label">
										Phone Number <span class="text-brand-red">*</span>
									</label>
									<input
										type="tel"
										id="phone"
										bind:value={studentInfo.phone}
										required
										class="field-input"
									/>
								</div>
							</div>

							<!-- Address divider -->
							<div class="my-6 border-t border-stone-200"></div>
							<p class="field-label text-black">Address Information</p>

							<div class="mt-4 grid gap-4">
								<div class="grid gap-2">
									<label for="address" class="field-label">
										Street Address <span class="text-brand-red">*</span>
									</label>
									<input
										type="text"
										id="address"
										bind:value={studentInfo.address}
										placeholder="123 Main Street"
										required
										class="field-input"
									/>
								</div>
								<div class="grid gap-4 sm:grid-cols-3">
									<div class="grid gap-2 sm:col-span-1">
										<label for="city" class="field-label">
											City <span class="text-brand-red">*</span>
										</label>
										<input
											type="text"
											id="city"
											bind:value={studentInfo.city}
											required
											class="field-input"
										/>
									</div>
									<div class="grid gap-2">
										<label for="state" class="field-label">
											State <span class="text-brand-red">*</span>
										</label>
										<!-- calculateSalesTax: billing state drives sales tax, locked once payment is authorized -->
										<select
											id="state"
											bind:value={studentInfo.state}
											required
											disabled={paymentAuthorized}
											class="field-input"
										>
											<option value="">Select…</option>
											{#each usStates as s}
												<option value={s.value}>{s.label}</option>
											{/each}
										</select>
									</div>
									<div class="grid gap-2">
										<label for="zipCode" class="field-label">
											ZIP <span class="text-brand-red">*</span>
										</label>
										<input
											type="text"
											id="zipCode"
											bind:value={studentInfo.zipCode}
											placeholder="12345"
											required
											disabled={paymentAuthorized}
											class="field-input"
										/>
									</div>
								</div>
							</div>

							<!-- Driver's License divider -->
							<div class="my-6 border-t border-stone-200"></div>
							<p class="field-label text-black">Driver's License Information</p>

							<div class="mt-4 grid gap-4 sm:grid-cols-3">
								<div class="grid gap-2 sm:col-span-1">
									<label for="driversLicenseNumber" class="field-label">
										License Number <span class="text-brand-red">*</span>
									</label>
									<input
										type="text"
										id="driversLicenseNumber"
										bind:value={studentInfo.driversLicenseNumber}
										placeholder="D123456789"
										required
										class="field-input"
									/>
								</div>
								<div class="grid gap-2">
									<label for="driversLicenseState" class="field-label">
										Issuing State <span class="text-brand-red">*</span>
									</label>
									<select
										id="driversLicenseState"
										bind:value={studentInfo.driversLicenseState}
										required
										class="field-input"
									>
										<option value="">Select…</option>
										{#each usStates as s}
											<option value={s.value}>{s.label}</option>
										{/each}
									</select>
								</div>
								<div class="grid gap-2">
									<label for="driversLicenseExp" class="field-label">
										Expiration <span class="text-brand-red">*</span>
									</label>
									<input
										type="date"
										id="driversLicenseExp"
										bind:value={studentInfo.driversLicenseExp}
										required
										class="field-input"
									/>
								</div>
							</div>
						</div>
					</div>

					<!-- Payment Information -->
					<div class="section-card bg-white">
						<div class="border-b border-slate-200 bg-white px-6 py-5 md:px-8">
							<p class="eyebrow">
								<i class="fas fa-credit-card mr-2"></i>Step 2
							</p>
							<h2
								class="mt-2 text-4xl leading-none font-bold tracking-[0.04em] text-stone-900 uppercase"
							>
								Secure Payment
							</h2>
						</div>
						<div class="p-6 md:p-8">
							<!-- Hidden fields — form data passed to server -->
							<input type="hidden" name="firstName" value={studentInfo.firstName} />
							<input type="hidden" name="lastName" value={studentInfo.lastName} />
							<input type="hidden" name="email" value={studentInfo.email} />
							<input type="hidden" name="phone" value={studentInfo.phone} />
							<input type="hidden" name="address" value={studentInfo.address} />
							<input type="hidden" name="city" value={studentInfo.city} />
							<input type="hidden" name="state" value={studentInfo.state} />
							<input type="hidden" name="zipCode" value={studentInfo.zipCode} />
							<input
								type="hidden"
								name="driversLicenseNumber"
								value={studentInfo.driversLicenseNumber}
							/>
							<input
								type="hidden"
								name="driversLicenseState"
								value={studentInfo.driversLicenseState}
							/>
							<input type="hidden" name="driversLicenseExp" value={studentInfo.driversLicenseExp} />
							<input type="hidden" name="totalAmount" value={orderTotal} />
							<input type="hidden" name="cartItems" value={getCartJson()} />
							<input type="hidden" name="ticketId" value={ticketId} />
							<input type="hidden" name="transactionData" value={transactionData} />
							<input type="hidden" name="couponCode" value={activeQuote ? appliedCouponCode : ''} />
							<input id="tokenvalue" type="hidden" name="token" bind:value={client_token} />

							{#if ticketId === ''}
								<div class="mt-6">
									<p class="text-sm font-semibold text-black">Payment Details</p>
									<p class="mt-1 flex items-center gap-1.5 text-xs text-black">
										<i class="fas fa-lock"></i>
										Your payment information is secure and encrypted
									</p>

									{#if !billingReady}
										<!-- initPayment: waits for billing state and ZIP so the charge includes sales tax -->
										<div
											class="mt-4 flex items-center gap-3 rounded-md border border-sky-300/60 bg-sky-50 px-4 py-4 text-sm text-sky-700"
										>
											<i class="fas fa-info-circle shrink-0"></i>
											Enter your billing state and ZIP code above to calculate sales tax and load the
											payment form.
										</div>
									{:else if couponPending}
										<div
											class="mt-4 flex items-center gap-3 rounded-md border border-stone-200 bg-slate-50 px-4 py-4 text-sm text-black"
										>
											<div
												class="border-t-brand-red h-5 w-5 shrink-0 animate-spin rounded-full border-2 border-stone-200"
											></div>
											Applying coupon to your total…
										</div>
									{:else if paymentFormLoading}
										<div
											class="mt-4 flex items-center gap-3 rounded-md border border-stone-200 bg-slate-50 px-4 py-4 text-sm text-black"
										>
											<div
												class="border-t-brand-red h-5 w-5 shrink-0 animate-spin rounded-full border-2 border-stone-200"
											></div>
											Loading secure payment form…
										</div>
									{/if}

									{#if paymentFormError}
										<div
											class="mt-4 flex items-start gap-3 rounded-md border border-red-300/60 bg-red-50 px-4 py-3 text-sm text-red-700"
										>
											<i class="fas fa-exclamation-triangle mt-0.5 shrink-0"></i>
											{paymentFormError}
										</div>
									{/if}

									<!-- Fortis Elements mounts here -->
									<div
										id="payment"
										class="mt-4 min-h-[150px] rounded-md border border-stone-200 bg-white p-4 shadow-inner"
										class:hidden={paymentFormLoading || !billingReady || couponPending}
									></div>
								</div>

								{#if fortisEnv === 'sandbox' || fortisEnv === 'development'}
									<div
										class="mt-4 flex items-start gap-3 rounded-md border border-amber-300/60 bg-amber-50 px-4 py-3 text-sm text-amber-800"
									>
										<i class="fas fa-exclamation-triangle mt-0.5 shrink-0"></i>
										<span
											><strong>Test Mode:</strong> This is a sandbox environment. Use test card numbers
											only.</span
										>
									</div>
								{/if}
							{:else}
								<div
									class="mt-4 flex items-start gap-3 rounded-md border border-emerald-300/60 bg-emerald-50 px-4 py-3 text-sm text-emerald-700"
								>
									<i class="fas fa-check-circle mt-0.5 shrink-0"></i>
									Payment information verified. Click "Complete Enrollment" to finish.
								</div>
							{/if}

							<p class="mt-4 flex items-center gap-1.5 text-xs text-black">
								<i class="fas fa-shield-alt"></i>
								We do not store your payment information
							</p>
						</div>
					</div>

					<!-- Error / success banners -->
					{#if error}
						<div
							class="flex items-start gap-3 rounded-md border border-red-300/60 bg-red-50 px-4 py-4 text-sm text-red-700"
						>
							<i class="fas fa-exclamation-triangle mt-0.5 shrink-0"></i>
							{error}
						</div>
					{/if}

					{#if success}
						<div
							class="flex items-start gap-3 rounded-md border border-emerald-300/60 bg-emerald-50 px-4 py-4 text-sm text-emerald-700"
						>
							<i class="fas fa-check-circle mt-0.5 shrink-0"></i>
							{success}
						</div>
					{/if}

					<!-- Terms of Service -->
					<div class="section-card bg-white p-5 md:p-6">
						<label class="flex cursor-pointer items-start gap-3">
							<input
								type="checkbox"
								id="tosAgreement"
								bind:checked={tosAgreed}
								required
								class="text-brand-red focus:ring-brand-red/20 mt-0.5 h-4 w-4 shrink-0 rounded border-stone-300"
							/>
							<span class="text-sm leading-6 text-black">
								I agree to the
								<a
									href="/terms-of-service"
									target="_blank"
									rel="noopener noreferrer"
									class="text-brand-red hover:text-brand-red-bright underline">Terms of Service</a
								>
								and
								<a
									href="/privacy-policy"
									target="_blank"
									rel="noopener noreferrer"
									class="text-brand-red hover:text-brand-red-bright underline">Privacy Policy</a
								>.
								<span class="text-brand-red">*</span>
							</span>
						</label>
					</div>

					<!-- Submit -->
					{#if ticketId !== ''}
						<button
							type="submit"
							class="btn-primary w-full py-4 text-base"
							disabled={isProcessing || isSubmitting}
						>
							{#if isProcessing || isSubmitting}
								<div
									class="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white"
								></div>
								Processing Enrollment…
							{:else}
								<i class="fas fa-graduation-cap"></i>
								Complete Enrollment
							{/if}
						</button>
					{:else}
						<div
							class="flex items-center gap-3 rounded-md border border-sky-300/60 bg-sky-50 px-4 py-4 text-sm text-sky-700"
						>
							<i class="fas fa-info-circle shrink-0"></i>
							Please complete payment information above to continue
						</div>
					{/if}
				</div>

				<!-- ── RIGHT: Order Summary ─────────────────────── -->
				<div class="lg:sticky lg:top-32">
					<div
						class="bg-brand-black overflow-hidden rounded-lg border border-black text-white shadow-[0_18px_40px_rgba(17,18,20,0.18)]"
					>
						<!-- Header -->
						<div class="bg-brand-panel border-b border-white/10 px-6 py-5">
							<p class="eyebrow">
								<i class="fas fa-shopping-cart mr-2"></i>Order Summary
							</p>
							<h2 class="mt-2 text-3xl leading-none font-extrabold text-white">Enrollment Cart</h2>
						</div>

						<!-- Items -->
						<div class="bg-brand-black max-h-[400px] divide-y divide-white/10 overflow-y-auto px-6">
							{#each $cartItems as item, index (item.id)}
								<div class="flex gap-3 py-4">
									<div
										class="text-brand-red-bright mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-white/10"
									>
										<i class="fas fa-shield-halved"></i>
									</div>
									<div class="min-w-0 flex-1">
										<p class="text-sm leading-5 font-bold text-white">{item.course.title}</p>
										{#if item.selectedSchedule}
											<p class="mt-1 text-xs text-stone-400">
												{item.selectedSchedule.start_date} &ndash; {item.selectedSchedule.end_date}
											</p>
										{:else}
											<p class="mt-1 text-xs text-sky-400">Online Course</p>
										{/if}
										<p class="mt-0.5 text-xs text-stone-500">
											<i class="fas fa-user mr-1"></i>{item.course.instructors?.[0]?.name ?? 'TBA'}
										</p>
									</div>
									<div class="flex shrink-0 flex-col items-end gap-1">
										{#if itemDiscount(index) > 0}
											<span class="text-xs text-stone-500 line-through">
												{formatPrice(item.price)}
											</span>
											<span class="font-display font-bold text-white">
												{formatPrice(item.price - itemDiscount(index))}
											</span>
										{:else}
											<span class="font-display font-bold text-white">
												{formatPrice(item.price)}
											</span>
										{/if}
										<button
											type="button"
											onclick={(e) => {
												e.preventDefault();
												handleRemoveCheckoutItem(item);
											}}
											class="font-display rounded-sm px-1 text-[11px] font-bold tracking-[0.1em] text-red-300 uppercase hover:bg-white/10 hover:text-white"
										>
											Remove
										</button>
									</div>
								</div>
							{/each}
						</div>

						<!-- Coupon (requestCouponQuote: backend applies the discount pretax) -->
						<div class="bg-brand-black border-t border-white/10 px-6 py-5">
							<label
								for="couponCode"
								class="font-display text-xs font-bold tracking-[0.14em] text-stone-400 uppercase"
							>
								<i class="fas fa-ticket mr-1"></i>Coupon Code
							</label>
							{#if activeQuote}
								<div
									class="mt-2 flex items-center justify-between gap-3 rounded-md border border-emerald-400/40 bg-emerald-400/10 px-3 py-2"
								>
									<div class="min-w-0">
										<p class="font-display text-sm font-bold tracking-[0.08em] text-emerald-300">
											{activeQuote.code}
										</p>
										{#if activeQuote.description}
											<p class="truncate text-xs text-stone-300">{activeQuote.description}</p>
										{/if}
									</div>
									{#if !paymentAuthorized}
										<button
											type="button"
											onclick={removeCoupon}
											class="font-display shrink-0 rounded-sm px-1 text-[11px] font-bold tracking-[0.1em] text-red-300 uppercase hover:bg-white/10 hover:text-white"
										>
											Remove
										</button>
									{/if}
								</div>
							{:else}
								<div class="mt-2 flex gap-2">
									<input
										type="text"
										id="couponCode"
										bind:value={couponInput}
										onkeydown={(e) => {
											if (e.key === 'Enter') {
												e.preventDefault();
												applyCoupon();
											}
										}}
										placeholder="Enter code"
										autocomplete="off"
										disabled={paymentAuthorized || couponLoading || !billingReady}
										class="min-w-0 flex-1 rounded-md border border-white/20 bg-white/5 px-3 py-2 text-sm text-white uppercase placeholder:text-stone-500 placeholder:normal-case focus:border-white/50 focus:ring-0"
									/>
									<button
										type="button"
										onclick={applyCoupon}
										disabled={paymentAuthorized || couponLoading || !couponInput.trim() || !billingReady}
										class="font-display shrink-0 rounded-md bg-white px-4 py-2 text-xs font-bold tracking-[0.1em] text-black uppercase hover:bg-stone-200 disabled:opacity-50"
									>
										{couponLoading ? 'Applying…' : 'Apply'}
									</button>
								</div>
							{/if}
							{#if couponError}
								<p class="mt-2 text-xs text-red-300">
									<i class="fas fa-exclamation-circle mr-1"></i>{couponError}
								</p>
							{:else if paymentAuthorized && !activeQuote}
								<p class="mt-2 text-xs text-stone-500">
									Coupons must be applied before payment is authorized.
								</p>
							{:else if !billingReady && !activeQuote}
								<p class="mt-2 text-xs text-stone-500">
									Enter billing state and ZIP to apply a coupon.
								</p>
							{/if}
						</div>

						<!-- Totals -->
						<div class="bg-brand-panel border-t border-white/10 px-6 py-5">
							<div class="flex items-center justify-between text-sm">
								<span class="text-stone-400">Subtotal</span>
								<span class="font-semibold text-white">{formatPrice(classTotal)}</span>
							</div>
							{#if discountTotal > 0}
								<div class="mt-2 flex items-center justify-between text-sm">
									<span class="text-stone-400">Discount ({appliedCouponCode})</span>
									<span class="font-semibold text-emerald-300">−{formatPrice(discountTotal)}</span>
								</div>
							{/if}
							<div class="mt-2 flex items-center justify-between text-sm">
								<span class="text-stone-400">Sales Tax</span>
								<span class="font-semibold text-white">{formatPrice(displayTax)}</span>
							</div>
							<div class="mt-3 flex items-center justify-between border-t border-white/10 pt-3">
								<span class="font-display text-base font-bold text-white uppercase">Total</span>
								<span class="font-display text-brand-red-bright text-2xl font-extrabold">
									{formatPrice(orderTotal)}
								</span>
							</div>
							<div
								class="mt-5 rounded-md border border-white/10 bg-white/5 px-4 py-3 text-xs leading-5 text-stone-300"
							>
								<i class="fas fa-lock text-brand-red-bright mr-1"></i>
								Secure payment authorization is required before final enrollment submission.
							</div>
						</div>
					</div>
				</div>
			</div>
		</form>
	{/if}
</div>
