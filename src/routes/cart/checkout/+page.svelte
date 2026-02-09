<!-- Course Checkout Page with Fortis Payment Integration -->
<script lang="ts">
    import { onMount } from 'svelte';
    import { goto } from '$app/navigation';
    import { cartItems, cartTotal, clearCart, removeItem } from '$lib/stores/cartStore';
    import { enhance } from '$app/forms';
    import { PUBLIC_BACKEND_API } from '$env/static/public';

    // Export data from server load function
    export let data;
    export let form; // Form action result
    
    // Simplified variables
    let classId = ''; // Class ID from cart
    let ticketId = ''; // Ticket ID from Fortis after payment completion
    let customerId = ''; // Customer email (used as ID)
    let classTotal = 0; // Class total amount
    let salesTax = 0.00; // Sales tax (placeholder, 0 cents for now)
    
    // State variables
    let isProcessing = false;
    let isSubmitting = false;
    let error = '';
    let success = '';
    let tosAgreed = false;
    
    // Handle form errors from server
    $: if (form?.error) {
        error = form.error;
        isSubmitting = false;
        isProcessing = false;
    }
    
    // Fortis payment variables
    let client_token = data.props?.clientToken;
    const fortisEnv = data.props?.fortisEnv;
    let transactionData = ''; // Complete transaction data from Fortis Elements
    let paymentFormLoading = true;
    let paymentFormError = '';
    let paymentAuthorized = false;
    let fortisElements: any = null;
    
    // Form data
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

    // Function to create Fortis transaction intention with cart total
    async function createTransactionIntentionWithAmount(amount: number): Promise<string | null> {
        try {
            const apiUrl = `${PUBLIC_BACKEND_API || 'http://127.0.0.1:3000'}/api/v1/fortis/client-token?amount=${amount}`;

            const response = await fetch(apiUrl, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                }
            });

            if (!response.ok) {
                return null;
            }

            const tokenData = await response.json();
            return tokenData.clientToken;
        } catch {
            return null;
        }
    }

    // onMount: Initialize Fortis payment form
    onMount(async () => {
        // Redirect if cart is empty
        if ($cartItems.length === 0) {
            goto('/courses');
            return;
        }

        // Set simplified variables from cart
        if ($cartItems.length > 0) {
            const firstItem = $cartItems[0];
            classId = firstItem.course.id;
            customerId = ''; // Will be set from form email
            classTotal = $cartTotal;
            salesTax = 0.00; // Placeholder for sales tax
        }

        // Create transaction intention with cart total amount
        const cartTotalAmount = $cartTotal;
        let tokenToUse = client_token;

        if (cartTotalAmount > 0) {
            const newToken = await createTransactionIntentionWithAmount(cartTotalAmount);
            if (newToken) {
                tokenToUse = newToken;
                client_token = newToken;
            }
        }

        // Load and initialize Fortis CommerceJS
        const script = document.createElement('script');
        script.src = 'https://js.fortis.tech/commercejs-v1.0.0.min.js';
        script.onload = () => {
            if (tokenToUse && (window as any).Commerce) {
                try {
                    const elements = new (window as any).Commerce.elements(tokenToUse);
                    fortisElements = elements;
                    
                    elements.create({
                        container: '#payment',
                        appearance: {
                            colorButtonSelectedBackground: '#0d6efd',
                            colorButtonSelectedText: '#ffffff',
                            colorButtonActionBackground: '#0d6efd',
                            colorButtonActionText: '#ffffff',
                            colorButtonBackground: '#ffffff',
                        },
                        theme: 'default',
                        showReceipt: false,
                        environment: fortisEnv,
                        view: 'card-single-field',
                        language: 'en-us',
                        defaultCountry: 'US',
                    });

                    // Fortis event listeners
                    elements.on('ready', () => {
                        paymentFormLoading = false;
                    });

                    elements.on('submitted', () => {
                        // Payment submitted to Fortis
                    });

                    elements.on('validationError', () => {
                        error = 'Please check your payment information and try again';
                        isProcessing = false;
                    });

                    elements.on('done', (event: any) => {
                        // Set ticket ID from Fortis response
                        ticketId = event.data.id;
                        transactionData = JSON.stringify(event.data);
                        paymentAuthorized = true;

                        // Update customer ID from email
                        customerId = studentInfo.email;

                        success = 'Payment authorized successfully! You can now complete your enrollment.';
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
            } else {
                paymentFormLoading = false;
                if (!client_token) {
                    paymentFormError = 'Payment system initialization failed - missing token. Please refresh the page.';
                } else {
                    paymentFormError = 'Payment system initialization failed - Commerce SDK not loaded. Please refresh the page.';
                }
                error = paymentFormError;
            }
        };
        
        script.onerror = () => {
            paymentFormLoading = false;
            paymentFormError = 'Failed to load payment system. Please check your internet connection and refresh.';
            error = paymentFormError;
        };
        
        document.head.appendChild(script);
    });

    // Handle form submission
    async function handleSubmit() {
        // Prevent double submission
        if (isSubmitting) {
            return false;
        }
        
        error = '';
        success = '';
        
        // Validate cart
        if ($cartItems.length === 0) {
            error = 'Your cart is empty. Please add some courses first.';
            return false;
        }

        // Validate form fields
        if (!studentInfo.firstName || !studentInfo.lastName || !studentInfo.email || 
            !studentInfo.phone || !studentInfo.address || !studentInfo.city || 
            !studentInfo.state || !studentInfo.zipCode || !studentInfo.driversLicenseNumber || 
            !studentInfo.driversLicenseState || !studentInfo.driversLicenseExp) {
            error = 'Please fill in all required fields.';
            return false;
        }

        // Validate Terms of Service agreement
        if (!tosAgreed) {
            error = 'You must agree to the Terms of Service and Privacy Policy before completing your enrollment.';
            return false;
        }

        // Validate payment token
        if (!ticketId || ticketId === '' || !transactionData) {
            error = 'Payment information is not ready. Please complete payment details and try again.';
            return false;
        }

        // Update customer ID from email
        customerId = studentInfo.email;

        isSubmitting = true;
        isProcessing = true;
    }

    // Format price for display
    function formatPrice(price: number): string {
        return `$${price.toFixed(2)}`;
    }

    // Generate cart JSON for submission
    // Backend expects: id, scheduleId, title, price, startDate
    function getCartJson(): string {
        return JSON.stringify($cartItems.map(item => ({
            id: item.id || item.course.id,
            scheduleId: item.selectedSchedule?.id || null,
            title: item.course.title,
            price: item.price,
            startDate: item.selectedSchedule?.start_date || null
        })));
    }
</script>

<svelte:head>
    <title>Checkout - SAPS Firearms Training</title>
    <meta name="description" content="Complete your course enrollment and payment." />
</svelte:head>

<!-- Main Content -->
<div class="container-fluid py-5">
    <div class="container">
        <div class="row justify-content-center">
            <div class="col-lg-10">
                <!-- Page Header -->
                <div class="text-center mb-5">
                    <h1 class="display-4 fw-bold mb-3" style="color: var(--primary-color);">Course Checkout</h1>
                    <p class="lead text-muted">Complete your course enrollment and payment.</p>
                </div>

                {#if $cartItems.length === 0}
                    <!-- Empty Cart State -->
                    <div class="text-center py-5">
                        <i class="fas fa-shopping-cart fa-5x text-muted mb-3"></i>
                        <h3 class="text-muted">Your cart is empty</h3>
                        <p class="text-muted">Add some courses to get started!</p>
                        <a href="/courses" class="btn btn-primary">Browse Courses</a>
                    </div>
                {:else}
                    <form
                        method="POST"
                        autocomplete="off"
                        use:enhance={({ cancel }) => {
                            // Pre-submission validation
                            if (!handleSubmit()) {
                                cancel();
                                return;
                            }

                            return async ({ result, update }) => {
                                if (result.type === 'success') {
                                    clearCart();
                                } else if (result.type === 'failure') {
                                    const errorMsg = result.data && typeof result.data === 'object' && 'error' in result.data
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
                        <div class="row">
                            <!-- Checkout Form -->
                            <div class="col-lg-8">
                                <!-- Student Information -->
                                <div class="card mb-4">
                                    <div class="card-header">
                                        <h5 class="mb-0">
                                            <i class="fas fa-user me-2"></i>
                                            Student Information
                                        </h5>
                                    </div>
                                    <div class="card-body">
                                        <div class="row">
                                            <div class="col-md-6 mb-3">
                                                <label for="firstName" class="form-label">First Name *</label>
                                                <input 
                                                    type="text" 
                                                    class="form-control" 
                                                    id="firstName"
                                                    bind:value={studentInfo.firstName}
                                                    required
                                                />
                                            </div>
                                            <div class="col-md-6 mb-3">
                                                <label for="lastName" class="form-label">Last Name *</label>
                                                <input 
                                                    type="text" 
                                                    class="form-control" 
                                                    id="lastName"
                                                    bind:value={studentInfo.lastName}
                                                    required
                                                />
                                            </div>
                                        </div>
                                        <div class="row">
                                            <div class="col-md-6 mb-3">
                                                <label for="email" class="form-label">Email Address *</label>
                                                <input 
                                                    type="email" 
                                                    class="form-control" 
                                                    id="email"
                                                    bind:value={studentInfo.email}
                                                    required
                                                />
                                            </div>
                                            <div class="col-md-6 mb-3">
                                                <label for="phone" class="form-label">Phone Number</label>
                                                <input 
                                                    type="tel" 
                                                    class="form-control" 
                                                    id="phone"
                                                    bind:value={studentInfo.phone}
                                                />
                                            </div>
                                        </div>
                                        
                                        <!-- Address Information -->
                                        <hr class="my-4">
                                        <h6 class="text-muted mb-3">Address Information</h6>
                                        
                                        <div class="mb-3">
                                            <label for="address" class="form-label">Street Address *</label>
                                            <input 
                                                type="text" 
                                                class="form-control" 
                                                id="address"
                                                bind:value={studentInfo.address}
                                                placeholder="123 Main Street"
                                                required
                                            />
                                        </div>
                                        
                                        <div class="row">
                                            <div class="col-md-4 mb-3">
                                                <label for="city" class="form-label">City *</label>
                                                <input 
                                                    type="text" 
                                                    class="form-control" 
                                                    id="city"
                                                    bind:value={studentInfo.city}
                                                    required
                                                />
                                            </div>
                                            <div class="col-md-4 mb-3">
                                                <label for="state" class="form-label">State *</label>
                                                <select 
                                                    class="form-select" 
                                                    id="state"
                                                    bind:value={studentInfo.state}
                                                    required
                                                >
                                                    <option value="">Select State</option>
                                                    <option value="AL">Alabama</option>
                                                    <option value="AK">Alaska</option>
                                                    <option value="AZ">Arizona</option>
                                                    <option value="AR">Arkansas</option>
                                                    <option value="CA">California</option>
                                                    <option value="CO">Colorado</option>
                                                    <option value="CT">Connecticut</option>
                                                    <option value="DE">Delaware</option>
                                                    <option value="FL">Florida</option>
                                                    <option value="GA">Georgia</option>
                                                    <option value="HI">Hawaii</option>
                                                    <option value="ID">Idaho</option>
                                                    <option value="IL">Illinois</option>
                                                    <option value="IN">Indiana</option>
                                                    <option value="IA">Iowa</option>
                                                    <option value="KS">Kansas</option>
                                                    <option value="KY">Kentucky</option>
                                                    <option value="LA">Louisiana</option>
                                                    <option value="ME">Maine</option>
                                                    <option value="MD">Maryland</option>
                                                    <option value="MA">Massachusetts</option>
                                                    <option value="MI">Michigan</option>
                                                    <option value="MN">Minnesota</option>
                                                    <option value="MS">Mississippi</option>
                                                    <option value="MO">Missouri</option>
                                                    <option value="MT">Montana</option>
                                                    <option value="NE">Nebraska</option>
                                                    <option value="NV">Nevada</option>
                                                    <option value="NH">New Hampshire</option>
                                                    <option value="NJ">New Jersey</option>
                                                    <option value="NM">New Mexico</option>
                                                    <option value="NY">New York</option>
                                                    <option value="NC">North Carolina</option>
                                                    <option value="ND">North Dakota</option>
                                                    <option value="OH">Ohio</option>
                                                    <option value="OK">Oklahoma</option>
                                                    <option value="OR">Oregon</option>
                                                    <option value="PA">Pennsylvania</option>
                                                    <option value="RI">Rhode Island</option>
                                                    <option value="SC">South Carolina</option>
                                                    <option value="SD">South Dakota</option>
                                                    <option value="TN">Tennessee</option>
                                                    <option value="TX">Texas</option>
                                                    <option value="UT">Utah</option>
                                                    <option value="VT">Vermont</option>
                                                    <option value="VA">Virginia</option>
                                                    <option value="WA">Washington</option>
                                                    <option value="WV">West Virginia</option>
                                                    <option value="WI">Wisconsin</option>
                                                    <option value="WY">Wyoming</option>
                                                </select>
                                            </div>
                                            <div class="col-md-4 mb-3">
                                                <label for="zipCode" class="form-label">ZIP Code *</label>
                                                <input 
                                                    type="text" 
                                                    class="form-control" 
                                                    id="zipCode"
                                                    bind:value={studentInfo.zipCode}
                                                    placeholder="12345"
                                                    required
                                                />
                                            </div>
                                        </div>
                                        
                                        <!-- Driver's License Information -->
                                        <hr class="my-4">
                                        <h6 class="text-muted mb-3">Driver's License Information</h6>
                                        
                                        <div class="row">
                                            <div class="col-md-6 mb-3">
                                                <label for="driversLicenseNumber" class="form-label">Driver's License Number *</label>
                                                <input 
                                                    type="text" 
                                                    class="form-control" 
                                                    id="driversLicenseNumber"
                                                    bind:value={studentInfo.driversLicenseNumber}
                                                    placeholder="D123456789"
                                                    required
                                                />
                                            </div>
                                            <div class="col-md-3 mb-3">
                                                <label for="driversLicenseState" class="form-label">State *</label>
                                                <select 
                                                    class="form-select" 
                                                    id="driversLicenseState"
                                                    bind:value={studentInfo.driversLicenseState}
                                                    required
                                                >
                                                    <option value="">Select State</option>
                                                    <option value="AL">Alabama</option>
                                                    <option value="AK">Alaska</option>
                                                    <option value="AZ">Arizona</option>
                                                    <option value="AR">Arkansas</option>
                                                    <option value="CA">California</option>
                                                    <option value="CO">Colorado</option>
                                                    <option value="CT">Connecticut</option>
                                                    <option value="DE">Delaware</option>
                                                    <option value="FL">Florida</option>
                                                    <option value="GA">Georgia</option>
                                                    <option value="HI">Hawaii</option>
                                                    <option value="ID">Idaho</option>
                                                    <option value="IL">Illinois</option>
                                                    <option value="IN">Indiana</option>
                                                    <option value="IA">Iowa</option>
                                                    <option value="KS">Kansas</option>
                                                    <option value="KY">Kentucky</option>
                                                    <option value="LA">Louisiana</option>
                                                    <option value="ME">Maine</option>
                                                    <option value="MD">Maryland</option>
                                                    <option value="MA">Massachusetts</option>
                                                    <option value="MI">Michigan</option>
                                                    <option value="MN">Minnesota</option>
                                                    <option value="MS">Mississippi</option>
                                                    <option value="MO">Missouri</option>
                                                    <option value="MT">Montana</option>
                                                    <option value="NE">Nebraska</option>
                                                    <option value="NV">Nevada</option>
                                                    <option value="NH">New Hampshire</option>
                                                    <option value="NJ">New Jersey</option>
                                                    <option value="NM">New Mexico</option>
                                                    <option value="NY">New York</option>
                                                    <option value="NC">North Carolina</option>
                                                    <option value="ND">North Dakota</option>
                                                    <option value="OH">Ohio</option>
                                                    <option value="OK">Oklahoma</option>
                                                    <option value="OR">Oregon</option>
                                                    <option value="PA">Pennsylvania</option>
                                                    <option value="RI">Rhode Island</option>
                                                    <option value="SC">South Carolina</option>
                                                    <option value="SD">South Dakota</option>
                                                    <option value="TN">Tennessee</option>
                                                    <option value="TX">Texas</option>
                                                    <option value="UT">Utah</option>
                                                    <option value="VT">Vermont</option>
                                                    <option value="VA">Virginia</option>
                                                    <option value="WA">Washington</option>
                                                    <option value="WV">West Virginia</option>
                                                    <option value="WI">Wisconsin</option>
                                                    <option value="WY">Wyoming</option>
                                                </select>
                                            </div>
                                            <div class="col-md-3 mb-3">
                                                <label for="driversLicenseExp" class="form-label">Expiration Date *</label>
                                                <input 
                                                    type="date" 
                                                    class="form-control" 
                                                    id="driversLicenseExp"
                                                    bind:value={studentInfo.driversLicenseExp}
                                                    required
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <!-- Payment Information -->
                                <div class="card mb-4">
                                    <div class="card-header">
                                        <h5 class="mb-0">
                                            <i class="fas fa-credit-card me-2"></i>
                                            Payment Information
                                        </h5>
                                    </div>
                                    <div class="card-body">
                                        <!-- Hidden fields for form data -->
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
                                        <input type="hidden" name="totalAmount" value={classTotal} />
                                        <input type="hidden" name="cartItems" value={getCartJson()} />
                                        <input type="hidden" name="ticketId" value={ticketId} />
                                        <input type="hidden" name="transactionData" value={transactionData} />
                                        <input 
                                            id="tokenvalue"
                                            type="hidden" 
                                            name="token"
                                            bind:value={client_token}
                                        />

                                        {#if ticketId === ''}
                                            <!-- Fortis Payment Form Container -->
                                            <div class="mb-3">
                                                <label for="payment" class="form-label fw-bold">Payment Details</label>
                                                <p class="text-muted small mb-3">
                                                    <i class="fas fa-lock me-1"></i>
                                                    Your payment information is secure and encrypted
                                                </p>
                                                
                                                {#if paymentFormLoading}
                                                    <div class="alert alert-info" role="alert">
                                                        <div class="d-flex align-items-center">
                                                            <div class="spinner-border spinner-border-sm me-2" role="status">
                                                                <span class="visually-hidden">Loading...</span>
                                                            </div>
                                                            <span>Loading secure payment form...</span>
                                                        </div>
                                                    </div>
                                                {/if}
                                                
                                                {#if paymentFormError}
                                                    <div class="alert alert-danger" role="alert">
                                                        <i class="fas fa-exclamation-triangle me-2"></i>
                                                        {paymentFormError}
                                                    </div>
                                                {/if}
                                                
                                                <div id="payment" class="fortis-payment-container" class:d-none={paymentFormLoading}>
                                                    <!-- Fortis Elements will mount here -->
                                                </div>
                                            </div>

                                            <!-- Environment Badge -->
                                            {#if fortisEnv === "sandbox" || fortisEnv === "development"}
                                                <div class="alert alert-warning" role="alert">
                                                    <i class="fas fa-exclamation-triangle me-2"></i>
                                                    <strong>Test Mode:</strong> This is a sandbox environment. Use test card numbers only.
                                                </div>
                                            {/if}
                                        {:else}
                                            <div class="alert alert-success" role="alert">
                                                <i class="fas fa-check-circle me-2"></i>
                                                Payment information verified. Click "Complete Enrollment" to finish.
                                            </div>
                                        {/if}

                                        <!-- Security Notice -->
                                        <p class="text-muted small mb-0">
                                            <i class="fas fa-shield-alt me-1"></i>
                                            We do not store your payment information
                                        </p>
                                    </div>
                                </div>

                                <!-- Error/Success Messages -->
                                {#if error}
                                    <div class="alert alert-danger" role="alert">
                                        <i class="fas fa-exclamation-triangle me-2"></i>
                                        {error}
                                    </div>
                                {/if}

                                {#if success}
                                    <div class="alert alert-success" role="alert">
                                        <i class="fas fa-check-circle me-2"></i>
                                        {success}
                                    </div>
                                {/if}

                                <!-- Terms of Service Agreement -->
                                <div class="card mb-4">
                                    <div class="card-body">
                                        <div class="form-check">
                                            <input
                                                class="form-check-input"
                                                type="checkbox"
                                                id="tosAgreement"
                                                bind:checked={tosAgreed}
                                                required
                                            />
                                            <label class="form-check-label" for="tosAgreement">
                                                I agree to the <a href="/terms-of-service" target="_blank" rel="noopener noreferrer">Terms of Service</a> and <a href="/privacy-policy" target="_blank" rel="noopener noreferrer">Privacy Policy</a>. <span class="text-danger">*</span>
                                            </label>
                                        </div>
                                    </div>
                                </div>

                                <!-- Submit Button -->
                                {#if ticketId !== ''}
                                    <div class="d-grid">
                                        <button 
                                            type="submit" 
                                            class="btn btn-primary btn-lg"
                                            disabled={isProcessing || isSubmitting}
                                        >
                                            {#if isProcessing || isSubmitting}
                                                <span class="spinner-border spinner-border-sm me-2" role="status"></span>
                                                Processing Enrollment...
                                            {:else}
                                                <i class="fas fa-graduation-cap me-2"></i>
                                                Complete Enrollment
                                            {/if}
                                        </button>
                                    </div>
                                {:else}
                                    <div class="alert alert-info" role="alert">
                                        <i class="fas fa-info-circle me-2"></i>
                                        Please complete payment information above to continue
                                    </div>
                                {/if}
                            </div>

                            <!-- Order Summary -->
                            <div class="col-lg-4">
                                <div class="card">
                                    <div class="card-header">
                                        <h5 class="mb-0">
                                            <i class="fas fa-shopping-cart me-2"></i>
                                            Order Summary
                                        </h5>
                                    </div>
                                    <div class="card-body">
                                        <!-- Cart Items -->
                                        <div class="order-items">
                                            {#each $cartItems as item (item.id)}
                                                <div class="order-item">
                                                    <div class="item-info">
                                                        <h6 class="item-title">{item.course.title}</h6>
                                                        {#if item.selectedSchedule}
                                                            <small class="text-muted">
                                                                {item.selectedSchedule.start_date} - {item.selectedSchedule.end_date}
                                                            </small>
                                                        {:else}
                                                            <small class="text-info">Online Course</small>
                                                        {/if}
                                                        <div class="instructor-info">
                                                            <small class="text-muted">
                                                                <i class="fas fa-user me-1"></i>
                                                                {item.course.instructor.name}
                                                            </small>
                                                        </div>
                                                    </div>
                                                    <div class="item-price">
                                                        <span class="quantity">Qty: {item.quantity}</span>
                                                        <span class="price">{formatPrice(item.totalPrice)}</span>
                                                        <div class="item-delete">
                                                            <button 
                                                                type="button"
                                                                class="delete-link"
                                                                onclick={(e) => {
                                                                    e.preventDefault();
                                                                    removeItem(item.id);
                                                                }}
                                                                title="Remove this item from cart"
                                                            >
                                                                delete
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            {/each}
                                        </div>

                                        <!-- Order Total -->
                                        <hr>
                                        <div class="order-total">
                                            <div class="total-row">
                                                <span class="total-label">Subtotal:</span>
                                                <span class="total-value">{formatPrice(classTotal)}</span>
                                            </div>
                                            <div class="total-row">
                                                <span class="total-label">Sales Tax:</span>
                                                <span class="total-value">{formatPrice(salesTax)}</span>
                                            </div>
                                            <div class="total-row final-total">
                                                <span class="total-label">Total:</span>
                                                <span class="total-value">{formatPrice(classTotal + salesTax)}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </form>
                {/if}
            </div>
        </div>
    </div>
</div>

<style>
    /* Fortis Payment Container */
    .fortis-payment-container {
        min-height: 150px;
        padding: 1rem;
        border: 1px solid #dee2e6;
        border-radius: 0.375rem;
        background-color: #f8f9fa;
    }

    /* Order Items */
    .order-items {
        max-height: 400px;
        overflow-y: auto;
    }

    .order-item {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        padding: 0.75rem 0;
        border-bottom: 1px solid #e9ecef;
    }

    .order-item:last-child {
        border-bottom: none;
    }

    .item-info {
        flex: 1;
        margin-right: 1rem;
    }

    .item-title {
        font-size: 0.9rem;
        font-weight: 600;
        margin: 0 0 0.25rem 0;
        color: var(--text-color);
    }

    .instructor-info {
        margin-top: 0.25rem;
    }

    .item-price {
        text-align: right;
        white-space: nowrap;
    }

    .quantity {
        display: block;
        font-size: 0.8rem;
        color: #6c757d;
        margin-bottom: 0.25rem;
    }

    .price {
        font-weight: 600;
        color: var(--secondary-color);
    }

    /* Delete Link */
    .item-delete {
        margin-top: 0.25rem;
    }

    .delete-link {
        background: none;
        border: none;
        padding: 0;
        color: #dc3545;
        text-decoration: underline;
        font-size: 0.75rem;
        font-weight: 500;
        cursor: pointer;
        transition: color 0.2s ease;
    }

    .delete-link:hover {
        color: #c82333;
        text-decoration: none;
    }

    /* Order Total */
    .order-total {
        margin-top: 1rem;
    }

    .total-row {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 0.5rem;
    }

    .total-row:last-child {
        margin-bottom: 0;
    }

    .total-label {
        font-weight: 500;
        color: var(--text-color);
    }

    .total-value {
        font-weight: 600;
        color: var(--text-color);
    }

    .final-total {
        border-top: 1px solid #dee2e6;
        padding-top: 0.5rem;
        margin-top: 0.5rem;
        font-size: 1.1rem;
    }

    .final-total .total-value {
        color: var(--secondary-color);
        font-size: 1.2rem;
    }

    /* Responsive Design */
    @media (max-width: 768px) {
        .order-item {
            flex-direction: column;
            gap: 0.5rem;
        }

        .item-price {
            text-align: left;
        }
    }
</style>
