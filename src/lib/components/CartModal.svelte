<!-- Cart slide-in modal -->
<script lang="ts">
    import { isOpen, closeCart } from '$lib/stores/cartStore';
    import Cart from './Cart.svelte';

    function handleBackdropClick(event: MouseEvent) {
        if (event.target === event.currentTarget) {
            closeCart();
        }
    }

    function handleKeydown(event: KeyboardEvent) {
        if (event.key === 'Escape') {
            closeCart();
        }
    }
</script>

{#if $isOpen}
    <!-- Backdrop -->
    <div
        class="fixed inset-0 z-[1050] flex items-start justify-end bg-black/60 p-4 backdrop-blur-sm sm:p-8"
        onclick={handleBackdropClick}
        onkeydown={handleKeydown}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        tabindex="-1"
        style="animation: fadeIn 0.2s ease"
    >
        <!-- Drawer -->
        <div
            class="w-full max-w-[440px]"
            style="animation: slideIn 0.25s ease; max-height: calc(100vh - 2rem);"
        >
            <Cart showCheckoutButton={true} showRemoveButtons={true} />
        </div>
    </div>
{/if}

<style>
    @keyframes fadeIn {
        from { opacity: 0; }
        to   { opacity: 1; }
    }
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to   { transform: translateX(0);    opacity: 1; }
    }
</style>
