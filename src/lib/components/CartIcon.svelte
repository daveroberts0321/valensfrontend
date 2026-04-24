<!-- Simple Cart Icon Component -->
<script lang="ts">
    import { cartCount, toggleCart } from '$lib/stores/cartStore';

    // Props
    let { size = 'md', showCount = true, className = '' } = $props();

    // Handle cart icon click
    function handleCartClick() {
        toggleCart();
    }
</script>

<!-- Cart Icon Button -->
<button 
    class="cart-icon-btn {className}"
    onclick={handleCartClick}
    type="button"
    aria-label="Open shopping cart"
    title="Shopping Cart ({$cartCount} items)"
>
    <i class="fas fa-shopping-cart cart-icon cart-icon-{size}"></i>
    {#if showCount && $cartCount > 0}
        <span class="cart-count cart-count-{size}">
            {$cartCount > 99 ? '99+' : $cartCount}
        </span>
    {/if}
</button>

<style>
    /* Cart Icon Button */
    .cart-icon-btn {
        position: relative;
        background: rgba(255, 255, 255, 0.9);
        border: 1px solid rgba(220, 53, 69, 0.2);
        cursor: pointer;
        padding: 0.5rem;
        border-radius: 50%;
        transition: all 0.3s ease;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    :global(.cart-icon-btn--transparent) {
        background: transparent !important;
        border-color: rgba(255, 255, 255, 0.4) !important;
    }

    :global(.cart-icon-btn--transparent) .cart-icon {
        color: #fff !important;
    }

    .cart-icon-btn:hover {
        background-color: rgba(220, 53, 69, 0.1);
        transform: scale(1.05);
    }

    :global(.cart-icon-btn--transparent:hover) {
        background-color: rgba(255, 255, 255, 0.12) !important;
        transform: scale(1.05);
    }

    .cart-icon-btn:focus {
        outline: 2px solid rgba(255, 255, 255, 0.5);
        outline-offset: 2px;
    }

    /* Cart Icon */
    .cart-icon {
        color: var(--primary-color, #dc3545);
        transition: all 0.3s ease;
    }

    .cart-icon-sm {
        font-size: 1rem;
    }

    .cart-icon-md {
        font-size: 1.2rem;
    }

    .cart-icon-lg {
        font-size: 1.5rem;
    }

    /* Cart Count Badge */
    .cart-count {
        position: absolute;
        top: -2px;
        right: -2px;
        background: var(--secondary-color);
        color: white;
        border-radius: 50%;
        font-weight: bold;
        font-size: 0.7rem;
        min-width: 18px;
        height: 18px;
        display: flex;
        align-items: center;
        justify-content: center;
        line-height: 1;
        animation: pulse 0.3s ease;
    }

    .cart-count-sm {
        font-size: 0.6rem;
        min-width: 16px;
        height: 16px;
    }

    .cart-count-md {
        font-size: 0.7rem;
        min-width: 18px;
        height: 18px;
    }

    .cart-count-lg {
        font-size: 0.8rem;
        min-width: 20px;
        height: 20px;
    }

    /* Pulse animation for new items */
    @keyframes pulse {
        0% {
            transform: scale(1);
        }
        50% {
            transform: scale(1.2);
        }
        100% {
            transform: scale(1);
        }
    }

    /* Hover effects */
    .cart-icon-btn:hover .cart-icon {
        transform: scale(1.1);
    }
</style>