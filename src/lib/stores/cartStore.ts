// Simple Cart Store - following the same pattern as your existing cart.ts
import { writable, derived } from 'svelte/store';
import type { CartItem } from '$lib/types/cart';
import type { Course, ClassSchedule } from '$lib/api/course';

// Main cart store
export const cartItems = writable<CartItem[]>([]);
export const isOpen = writable<boolean>(false);

// Derived stores for calculated values
// Checkout enrolls one student, so every cart line is exactly one seat (the backend charges price once per line)
export const cartTotal = derived(cartItems, ($cartItems) => 
    $cartItems.reduce((total, item) => total + item.price, 0)
);

export const cartCount = derived(cartItems, ($cartItems) => $cartItems.length);

// Cart actions
export const addItem = (course: Course, selectedSchedule?: ClassSchedule, onNavigate?: () => void): void => {
    cartItems.update(currentItems => {
        // Check if course is already in cart
        const existingItem = currentItems.find(item => 
            item.course.id === course.id && 
            (!selectedSchedule || item.selectedSchedule?.id === selectedSchedule.id)
        );

        // Already in cart: one student can only take one seat per course/session
        if (existingItem) {
            return currentItems;
        }

        // Create new cart item
        const newItem: CartItem = {
            id: `${course.id}-${selectedSchedule?.id || 'unlimited'}-${Date.now()}`,
            course,
            selectedSchedule,
            quantity: 1,
            addedAt: new Date(),
            price: course.price,
            totalPrice: course.price
        };

        return [...currentItems, newItem];
    });

    // Navigate to cart after adding item
    if (onNavigate) {
        onNavigate();
    }
};

export const removeItem = (itemId: string): void => {
    cartItems.update(currentItems => 
        currentItems.filter(item => item.id !== itemId)
    );
};

export const clearCart = (): void => {
    cartItems.set([]);
};

export const toggleCart = (): void => {
    isOpen.update(open => !open);
};

export const closeCart = (): void => {
    isOpen.set(false);
};

export const openCart = (): void => {
    isOpen.set(true);
};