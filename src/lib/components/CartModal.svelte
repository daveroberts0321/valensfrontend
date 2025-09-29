<!-- Simple Cart Modal Component -->
<script lang="ts">
    import { isOpen, closeCart } from '$lib/stores/cartStore';
    import Cart from './Cart.svelte';

    // Handle backdrop click to close cart
    function handleBackdropClick(event: MouseEvent) {
        if (event.target === event.currentTarget) {
            closeCart();
        }
    }

    // Handle escape key to close cart
    function handleKeydown(event: KeyboardEvent) {
        if (event.key === 'Escape') {
            closeCart();
        }
    }
</script>

<!-- Modal Overlay -->
{#if $isOpen}
    <div 
        class="cart-modal-overlay"
        onclick={handleBackdropClick}
        onkeydown={handleKeydown}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        tabindex="-1"
    >
        <!-- Modal Content -->
        <div class="cart-modal-content">
            <Cart showCheckoutButton={true} showRemoveButtons={true} />
        </div>
    </div>
{/if}

<style>
    /* Modal Overlay */
    .cart-modal-overlay {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background-color: rgba(0, 0, 0, 0.5);
        z-index: 1050;
        display: flex;
        align-items: flex-start;
        justify-content: flex-end;
        padding: 2rem;
        animation: fadeIn 0.3s ease;
    }

    /* Modal Content */
    .cart-modal-content {
        width: 100%;
        max-width: 450px;
        max-height: calc(100vh - 4rem);
        animation: slideIn 0.3s ease;
    }

    /* Animations */
    @keyframes fadeIn {
        from {
            opacity: 0;
        }
        to {
            opacity: 1;
        }
    }

    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    /* Responsive Design */
    @media (max-width: 768px) {
        .cart-modal-overlay {
            padding: 1rem;
            align-items: flex-start;
        }

        .cart-modal-content {
            max-width: 100%;
            max-height: calc(100vh - 2rem);
        }
    }

    @media (max-width: 576px) {
        .cart-modal-overlay {
            padding: 0.5rem;
        }

        .cart-modal-content {
            max-height: calc(100vh - 1rem);
        }
    }

    /* Focus management */
    .cart-modal-overlay:focus {
        outline: none;
    }
</style>