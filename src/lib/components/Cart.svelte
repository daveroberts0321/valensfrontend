<!-- Simple Cart Component -->
<script lang="ts">
    import { cartItems, cartCount, cartTotal, removeItem, updateQuantity, closeCart } from '$lib/stores/cartStore';
    import { courseApi } from '$lib/api/course';
    import { goto } from '$app/navigation';
    import type { CartItem } from '$lib/types/cart';

    // Props
    let { showCheckoutButton = true, showRemoveButtons = true } = $props();

    // Handle quantity change
    function handleQuantityChange(item: CartItem, newQuantity: number) {
        if (newQuantity < 1) {
            removeItem(item.id);
        } else {
            updateQuantity(item.id, newQuantity);
        }
    }

    // Handle item removal
    function handleRemoveItem(item: CartItem) {
        removeItem(item.id);
    }

    // Handle checkout
    function handleCheckout() {
        goto('/cart/checkout');
    }

    // Format price for display
    function formatPrice(price: number): string {
        return `$${price.toFixed(2)}`;
    }
</script>

<!-- Cart Container -->
<div class="cart-container">
    <!-- Cart Header -->
    <div class="cart-header">
        <h5 class="cart-title">
            <i class="fas fa-shopping-cart me-2"></i>
            Course Cart
            {#if $cartCount > 0}
                <span class="badge bg-primary ms-2">{$cartCount}</span>
            {/if}
        </h5>
        <button 
            class="btn-close" 
            type="button" 
            onclick={closeCart}
            aria-label="Close cart"
        ></button>
    </div>

    <!-- Cart Content -->
    <div class="cart-content">
        {#if $cartItems.length === 0}
            <!-- Empty Cart State -->
            <div class="text-center py-5">
                <i class="fas fa-shopping-cart fa-3x text-muted mb-3"></i>
                <h6 class="text-muted">Your cart is empty</h6>
                <p class="text-muted small">Add some courses to get started!</p>
            </div>
        {:else}
            <!-- Cart Items -->
            <div class="cart-items">
                {#each $cartItems as item (item.id)}
                    <div class="cart-item">
                        <!-- Course Image -->
                        <div class="cart-item-image">
                            {#if item.course.thumbnail_url}
                                <img 
                                    src={item.course.thumbnail_url} 
                                    alt={item.course.title}
                                    class="img-fluid"
                                />
                            {:else}
                                <div class="cart-item-placeholder">
                                    <i class="fas fa-graduation-cap"></i>
                                </div>
                            {/if}
                        </div>

                        <!-- Course Details -->
                        <div class="cart-item-details">
                            <h6 class="cart-item-title">{item.course.title}</h6>
                            
                            <!-- Selected Schedule -->
                            {#if item.selectedSchedule}
                                <div class="cart-item-schedule">
                                    <small class="text-muted">
                                        <i class="fas fa-calendar-alt me-1"></i>
                                        {courseApi.formatDate(item.selectedSchedule.start_date)} - 
                                        {courseApi.formatDate(item.selectedSchedule.end_date)}
                                    </small>
                                </div>
                            {:else}
                                <div class="cart-item-schedule">
                                    <small class="text-info">
                                        <i class="fas fa-laptop me-1"></i>
                                        Online Course
                                    </small>
                                </div>
                            {/if}

                            <!-- Instructor -->
                            <div class="cart-item-instructor">
                                <small class="text-muted">
                                    <i class="fas fa-user me-1"></i>
                                    {item.course.instructor.name}
                                </small>
                            </div>

                            <!-- Price and Quantity Controls -->
                            <div class="cart-item-controls">
                                <div class="quantity-controls">
                                    <button 
                                        class="btn btn-sm btn-outline-secondary"
                                        onclick={() => handleQuantityChange(item, item.quantity - 1)}
                                        disabled={item.quantity <= 1}
                                        aria-label="Decrease quantity"
                                    >
                                        <i class="fas fa-minus"></i>
                                    </button>
                                    <span class="quantity-display">{item.quantity}</span>
                                    <button 
                                        class="btn btn-sm btn-outline-secondary"
                                        onclick={() => handleQuantityChange(item, item.quantity + 1)}
                                        aria-label="Increase quantity"
                                    >
                                        <i class="fas fa-plus"></i>
                                    </button>
                                </div>
                                
                                <div class="price-display">
                                    <span class="item-price">{formatPrice(item.totalPrice)}</span>
                                </div>
                            </div>
                            
                            <!-- Delete Link -->
                            <div class="cart-item-delete">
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

                        <!-- Remove Button -->
                        {#if showRemoveButtons}
                            <div class="cart-item-actions">
                                <button 
                                    class="btn btn-sm btn-outline-danger"
                                    onclick={() => handleRemoveItem(item)}
                                    title="Remove from cart"
                                    aria-label="Remove from cart"
                                >
                                    <i class="fas fa-trash"></i>
                                </button>
                            </div>
                        {/if}
                    </div>
                {/each}
            </div>

            <!-- Cart Summary -->
            <div class="cart-summary">
                <div class="summary-row">
                    <span class="summary-label">Total Items:</span>
                    <span class="summary-value">{$cartCount}</span>
                </div>
                <div class="summary-row total-row">
                    <span class="summary-label">Total Price:</span>
                    <span class="summary-value total-price">{formatPrice($cartTotal)}</span>
                </div>
            </div>

            <!-- Checkout Button -->
            {#if showCheckoutButton}
                <div class="cart-actions">
                    <button 
                        class="btn btn-primary w-100"
                        onclick={handleCheckout}
                        disabled={$cartItems.length === 0}
                    >
                        <i class="fas fa-credit-card me-2"></i>
                        Proceed to Checkout
                    </button>
                </div>
            {/if}
        {/if}
    </div>
</div>

<style>
    /* Cart Container */
    .cart-container {
        background: white;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        overflow: hidden;
        max-height: 80vh;
        display: flex;
        flex-direction: column;
    }

    /* Cart Header */
    .cart-header {
        background: var(--primary-color);
        color: white;
        padding: 1rem 1.5rem;
        display: flex;
        justify-content: space-between;
        align-items: center;
    }

    .cart-title {
        margin: 0;
        font-weight: 600;
        display: flex;
        align-items: center;
    }

    .btn-close {
        background: none;
        border: none;
        color: white;
        font-size: 1.2rem;
        cursor: pointer;
        padding: 0;
        width: 24px;
        height: 24px;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .btn-close:hover {
        opacity: 0.8;
    }

    /* Cart Content */
    .cart-content {
        flex: 1;
        overflow-y: auto;
        padding: 0;
    }

    /* Cart Items */
    .cart-items {
        padding: 1rem;
    }

    .cart-item {
        display: flex;
        gap: 1rem;
        padding: 1rem 0;
        border-bottom: 1px solid #e9ecef;
        align-items: flex-start;
    }

    .cart-item:last-child {
        border-bottom: none;
    }

    /* Cart Item Image */
    .cart-item-image {
        width: 80px;
        height: 60px;
        flex-shrink: 0;
        border-radius: 6px;
        overflow: hidden;
        background: #f8f9fa;
    }

    .cart-item-image img {
        width: 100%;
        height: 100%;
        object-fit: cover;
    }

    .cart-item-placeholder {
        width: 100%;
        height: 100%;
        background: linear-gradient(135deg, var(--primary-color), #1a1a1a);
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-size: 1.5rem;
    }

    /* Cart Item Details */
    .cart-item-details {
        flex: 1;
        min-width: 0;
    }

    .cart-item-title {
        font-size: 0.9rem;
        font-weight: 600;
        margin: 0 0 0.5rem 0;
        color: var(--text-color);
        line-height: 1.3;
    }

    .cart-item-schedule,
    .cart-item-instructor {
        margin-bottom: 0.25rem;
    }

    /* Cart Item Controls */
    .cart-item-controls {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-top: 0.5rem;
        gap: 1rem;
    }

    .quantity-controls {
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }

    .quantity-controls .btn {
        width: 28px;
        height: 28px;
        padding: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 0.7rem;
    }

    .quantity-display {
        min-width: 30px;
        text-align: center;
        font-weight: 600;
        font-size: 0.9rem;
    }

    .price-display {
        text-align: right;
    }

    .item-price {
        font-weight: 600;
        color: var(--secondary-color);
        font-size: 0.9rem;
    }

    /* Delete Link */
    .cart-item-delete {
        margin-top: 0.5rem;
        text-align: right;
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

    /* Cart Item Actions */
    .cart-item-actions {
        flex-shrink: 0;
    }

    .cart-item-actions .btn {
        width: 28px;
        height: 28px;
        padding: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 0.7rem;
    }

    /* Cart Summary */
    .cart-summary {
        background: #f8f9fa;
        padding: 1rem 1.5rem;
        border-top: 1px solid #e9ecef;
    }

    .summary-row {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 0.5rem;
    }

    .summary-row:last-child {
        margin-bottom: 0;
    }

    .summary-label {
        font-weight: 500;
        color: var(--text-color);
    }

    .summary-value {
        font-weight: 600;
        color: var(--text-color);
    }

    .total-row {
        border-top: 1px solid #dee2e6;
        padding-top: 0.5rem;
        margin-top: 0.5rem;
    }

    .total-price {
        color: var(--secondary-color);
        font-size: 1.1rem;
    }

    /* Cart Actions */
    .cart-actions {
        padding: 1rem 1.5rem;
        background: white;
        border-top: 1px solid #e9ecef;
    }

    /* Responsive Design */
    @media (max-width: 576px) {
        .cart-item {
            flex-direction: column;
            gap: 0.75rem;
        }

        .cart-item-image {
            width: 100%;
            height: 120px;
        }

        .cart-item-controls {
            flex-direction: column;
            align-items: stretch;
            gap: 0.5rem;
        }

        .quantity-controls {
            justify-content: center;
        }

        .price-display {
            text-align: center;
        }
    }
</style>