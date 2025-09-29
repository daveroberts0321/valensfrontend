<!-- Simple Course Checkout Page - Test Version -->
<script lang="ts">
    import { onMount } from 'svelte';
    import { goto } from '$app/navigation';
    import { cartItems, cartCount, cartTotal, clearCart, removeItem } from '$lib/stores/cartStore';
    import { enhance } from '$app/forms';

    // State variables
    let isProcessing = false;
    let error = '';
    let success = '';
    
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

    let paymentInfo = {
        method: 'card' as 'card' | 'check' | 'cash',
        cardNumber: '',
        expiryDate: '',
        cvv: ''
    };

    // Redirect if cart is empty
    onMount(() => {
        if ($cartItems.length === 0) {
            goto('/courses');
        }
    });

    // Handle form submission
    async function handleSubmit(event: Event) {
        event.preventDefault();
        
        if ($cartItems.length === 0) {
            error = 'Your cart is empty. Please add some courses first.';
            return;
        }

        // Validate form
        if (!studentInfo.firstName || !studentInfo.lastName || !studentInfo.email || 
            !studentInfo.address || !studentInfo.city || !studentInfo.state || !studentInfo.zipCode ||
            !studentInfo.driversLicenseNumber || !studentInfo.driversLicenseState || !studentInfo.driversLicenseExp) {
            error = 'Please fill in all required fields.';
            return;
        }

        isProcessing = true;
        error = '';
        success = '';

        try {
            // Simulate processing delay
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            // Simulate successful enrollment
            console.log('Test enrollment data:', {
                studentInfo,
                paymentInfo,
                courses: $cartItems,
                totalAmount: $cartTotal
            });
            
            // Clear cart and show success
            clearCart();
            success = 'Enrollment successful! You will receive a confirmation email shortly.';
            
            // Redirect to courses after 3 seconds
            setTimeout(() => {
                goto('/courses');
            }, 3000);
            
        } catch (err) {
            console.error('❌ Enrollment error:', err);
            error = 'Failed to process enrollment. Please try again.';
        } finally {
            isProcessing = false;
        }
    }

    // Format price for display
    function formatPrice(price: number): string {
        return `$${price.toFixed(2)}`;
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
                    <form onsubmit={handleSubmit}>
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
                                        <div class="mb-3">
                                            <label class="form-label">Payment Method</label>
                                            <div class="form-check">
                                                <input 
                                                    class="form-check-input" 
                                                    type="radio" 
                                                    id="card" 
                                                    value="card"
                                                    bind:group={paymentInfo.method}
                                                />
                                                <label class="form-check-label" for="card">
                                                    Credit/Debit Card
                                                </label>
                                            </div>
                                            <div class="form-check">
                                                <input 
                                                    class="form-check-input" 
                                                    type="radio" 
                                                    id="check" 
                                                    value="check"
                                                    bind:group={paymentInfo.method}
                                                />
                                                <label class="form-check-label" for="check">
                                                    Check
                                                </label>
                                            </div>
                                            <div class="form-check">
                                                <input 
                                                    class="form-check-input" 
                                                    type="radio" 
                                                    id="cash" 
                                                    value="cash"
                                                    bind:group={paymentInfo.method}
                                                />
                                                <label class="form-check-label" for="cash">
                                                    Cash
                                                </label>
                                            </div>
                                        </div>

                                        {#if paymentInfo.method === 'card'}
                                            <div class="row">
                                                <div class="col-md-8 mb-3">
                                                    <label for="cardNumber" class="form-label">Card Number</label>
                                                    <input 
                                                        type="text" 
                                                        class="form-control" 
                                                        id="cardNumber"
                                                        bind:value={paymentInfo.cardNumber}
                                                        placeholder="1234 5678 9012 3456"
                                                    />
                                                </div>
                                                <div class="col-md-4 mb-3">
                                                    <label for="cvv" class="form-label">CVV</label>
                                                    <input 
                                                        type="text" 
                                                        class="form-control" 
                                                        id="cvv"
                                                        bind:value={paymentInfo.cvv}
                                                        placeholder="123"
                                                    />
                                                </div>
                                            </div>
                                            <div class="row">
                                                <div class="col-md-6 mb-3">
                                                    <label for="expiryDate" class="form-label">Expiry Date</label>
                                                    <input 
                                                        type="text" 
                                                        class="form-control" 
                                                        id="expiryDate"
                                                        bind:value={paymentInfo.expiryDate}
                                                        placeholder="MM/YY"
                                                    />
                                                </div>
                                            </div>
                                        {/if}

                                        <!-- Test Mode Notice -->
                                        <div class="alert alert-info" role="alert">
                                            <i class="fas fa-info-circle me-2"></i>
                                            <strong>Test Mode:</strong> This is a test checkout. No real payment will be processed.
                                        </div>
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

                                <!-- Submit Button -->
                                <div class="d-grid">
                                    <button 
                                        type="submit" 
                                        class="btn btn-primary btn-lg"
                                        disabled={isProcessing}
                                    >
                                        {#if isProcessing}
                                            <span class="spinner-border spinner-border-sm me-2" role="status"></span>
                                            Processing...
                                        {:else}
                                            <i class="fas fa-graduation-cap me-2"></i>
                                            Complete Enrollment
                                        {/if}
                                    </button>
                                </div>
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
                                                            <a 
                                                                href="#" 
                                                                class="delete-link"
                                                                onclick={(e) => {
                                                                    e.preventDefault();
                                                                    removeItem(item.id);
                                                                }}
                                                                title="Remove this item from cart"
                                                            >
                                                                delete
                                                            </a>
                                                        </div>
                                                    </div>
                                                </div>
                                            {/each}
                                        </div>

                                        <!-- Order Total -->
                                        <hr>
                                        <div class="order-total">
                                            <div class="total-row">
                                                <span class="total-label">Total Items:</span>
                                                <span class="total-value">{$cartCount}</span>
                                            </div>
                                            <div class="total-row final-total">
                                                <span class="total-label">Total Price:</span>
                                                <span class="total-value">{formatPrice($cartTotal)}</span>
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