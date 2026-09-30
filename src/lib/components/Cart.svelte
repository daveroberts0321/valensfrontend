<!-- Course Cart Drawer -->
<script lang="ts">
    import { cartItems, cartCount, cartTotal, removeItem, updateQuantity, closeCart } from '$lib/stores/cartStore';
    import { courseApi } from '$lib/api/course';
    import { goto } from '$app/navigation';
    import type { CartItem } from '$lib/types/cart';

    let { showCheckoutButton = true, showRemoveButtons = true } = $props();

    function handleQuantityChange(item: CartItem, newQuantity: number) {
        if (newQuantity < 1) {
            removeItem(item.id);
        } else {
            updateQuantity(item.id, newQuantity);
        }
    }

    function handleRemoveItem(item: CartItem) {
        removeItem(item.id);
    }

    function handleCheckout() {
        goto('/cart/checkout');
    }

    function formatPrice(price: number): string {
        return `$${price.toFixed(2)}`;
    }
</script>

<div class="flex max-h-[80vh] flex-col overflow-hidden rounded-xl border border-white/10 bg-brand-black text-white shadow-[0_24px_70px_rgba(0,0,0,0.5)]">
    <!-- Header -->
    <div class="flex shrink-0 items-center justify-between border-b border-white/10 bg-brand-panel px-5 py-4">
        <div class="flex items-center gap-3">
            <i class="fas fa-shopping-cart text-brand-red-bright"></i>
            <h5 class="font-display text-xl font-bold uppercase tracking-[0.04em] text-white">
                Course Cart
            </h5>
            {#if $cartCount > 0}
                <span class="rounded-full bg-brand-red px-2 py-0.5 text-xs font-bold text-white">
                    {$cartCount}
                </span>
            {/if}
        </div>
        <button
            type="button"
            onclick={closeCart}
            aria-label="Close cart"
            class="flex h-8 w-8 items-center justify-center rounded-md border border-white/15 text-stone-400 transition hover:border-white/40 hover:text-white"
        >
            <i class="fas fa-xmark text-sm"></i>
        </button>
    </div>

    <!-- Items -->
    <div class="min-h-0 flex-1 overflow-y-auto">
        {#if $cartItems.length === 0}
            <div class="flex flex-col items-center justify-center gap-3 px-6 py-12 text-center">
                <i class="fas fa-shopping-cart text-5xl text-stone-700"></i>
                <p class="font-display text-xl font-bold uppercase tracking-[0.04em] text-white">
                    Cart is empty
                </p>
                <p class="text-sm text-stone-500">Add some courses to get started!</p>
            </div>
        {:else}
            <div class="divide-y divide-white/8 px-5">
                {#each $cartItems as item (item.id)}
                    <div class="flex gap-3 py-4">
                        <!-- Thumbnail -->
                        <div class="h-14 w-20 shrink-0 overflow-hidden rounded-lg bg-[linear-gradient(135deg,rgba(199,7,5,0.8),rgba(16,16,16,0.95))]">
                            {#if item.course.thumbnail_url}
                                <img
                                    src={item.course.thumbnail_url}
                                    alt={item.course.title}
                                    class="h-full w-full object-cover"
                                />
                            {:else}
                                <div class="flex h-full w-full items-center justify-center">
                                    <i class="fas fa-graduation-cap text-white"></i>
                                </div>
                            {/if}
                        </div>

                        <!-- Details -->
                        <div class="min-w-0 flex-1">
                            <p class="truncate text-sm font-semibold text-white">{item.course.title}</p>

                            {#if item.selectedSchedule}
                                <p class="mt-0.5 text-xs text-stone-500">
                                    <i class="fas fa-calendar-alt mr-1"></i>
                                    {courseApi.formatDate(item.selectedSchedule.start_date)}
                                </p>
                            {:else}
                                <p class="mt-0.5 text-xs text-sky-400">
                                    <i class="fas fa-laptop mr-1"></i>Online
                                </p>
                            {/if}

                            <p class="mt-0.5 text-xs text-stone-500">
                                <i class="fas fa-user mr-1"></i>{item.course.instructors?.[0]?.name ?? 'TBA'}
                            </p>

                            <!-- Qty + price row -->
                            <div class="mt-2 flex items-center justify-between">
                                <div class="flex items-center gap-2">
                                    <button
                                        onclick={() => handleQuantityChange(item, item.quantity - 1)}
                                        disabled={item.quantity <= 1}
                                        class="flex h-6 w-6 items-center justify-center rounded border border-white/15 text-stone-400 transition hover:border-white/30 hover:text-white disabled:opacity-40"
                                        aria-label="Decrease quantity"
                                    >
                                        <i class="fas fa-minus text-[10px]"></i>
                                    </button>
                                    <span class="w-5 text-center text-sm font-semibold text-white">
                                        {item.quantity}
                                    </span>
                                    <button
                                        onclick={() => handleQuantityChange(item, item.quantity + 1)}
                                        class="flex h-6 w-6 items-center justify-center rounded border border-white/15 text-stone-400 transition hover:border-white/30 hover:text-white"
                                        aria-label="Increase quantity"
                                    >
                                        <i class="fas fa-plus text-[10px]"></i>
                                    </button>
                                </div>
                                <span class="font-display font-bold text-white">
                                    {formatPrice(item.totalPrice)}
                                </span>
                            </div>

                            <button
                                type="button"
                                onclick={() => removeItem(item.id)}
                                class="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-red-400 hover:text-red-300"
                            >
                                Remove
                            </button>
                        </div>

                        {#if showRemoveButtons}
                            <button
                                onclick={() => handleRemoveItem(item)}
                                class="mt-0.5 shrink-0 text-stone-600 transition hover:text-red-400"
                                title="Remove from cart"
                                aria-label="Remove from cart"
                            >
                                <i class="fas fa-trash text-sm"></i>
                            </button>
                        {/if}
                    </div>
                {/each}
            </div>
        {/if}
    </div>

    <!-- Summary + Checkout -->
    {#if $cartItems.length > 0}
        <div class="shrink-0 border-t border-white/10 bg-brand-panel">
            <div class="space-y-1.5 px-5 py-4">
                <div class="flex items-center justify-between text-sm">
                    <span class="text-stone-400">Items</span>
                    <span class="font-semibold text-white">{$cartCount}</span>
                </div>
                <div class="flex items-center justify-between border-t border-white/10 pt-2">
                    <span class="font-display text-base font-bold uppercase text-white">Total</span>
                    <span class="font-display text-xl font-extrabold text-brand-red-bright">
                        {formatPrice($cartTotal)}
                    </span>
                </div>
            </div>

            {#if showCheckoutButton}
                <div class="px-5 pb-5">
                    <button
                        onclick={handleCheckout}
                        disabled={$cartItems.length === 0}
                        class="btn-primary w-full"
                    >
                        <i class="fas fa-credit-card"></i>
                        Proceed to Checkout
                    </button>
                </div>
            {/if}
        </div>
    {/if}
</div>
