// Simple Cart Store - following the same pattern as your existing cart.ts
import { writable, derived } from 'svelte/store';
import type { CartItem, Course, ClassSchedule } from '$lib/types/cart';

// Main cart store
export const cartItems = writable<CartItem[]>([]);
export const isOpen = writable<boolean>(false);

// Derived stores for calculated values
export const cartTotal = derived(cartItems, ($cartItems) => 
    $cartItems.reduce((total, item) => total + item.totalPrice, 0)
);

export const cartCount = derived(cartItems, ($cartItems) => 
    $cartItems.reduce((count, item) => count + item.quantity, 0)
);

// Cart actions
export const addItem = (course: Course, selectedSchedule?: ClassSchedule, onNavigate?: () => void): void => {
    console.log('➕ Adding course to cart:', course.title);
    
    cartItems.update(currentItems => {
        // Check if course is already in cart
        const existingItem = currentItems.find(item => 
            item.course.id === course.id && 
            (!selectedSchedule || item.selectedSchedule?.id === selectedSchedule.id)
        );

        if (existingItem) {
            // Update quantity if already exists
            return currentItems.map(item => {
                if (item.id === existingItem.id) {
                    return {
                        ...item,
                        quantity: item.quantity + 1,
                        totalPrice: item.price * (item.quantity + 1)
                    };
                }
                return item;
            });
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
    console.log('➖ Removing item from cart:', itemId);
    
    cartItems.update(currentItems => 
        currentItems.filter(item => item.id !== itemId)
    );
};

export const updateQuantity = (itemId: string, quantity: number): void => {
    console.log('🔄 Updating quantity for item:', itemId, 'to', quantity);
    
    if (quantity <= 0) {
        removeItem(itemId);
        return;
    }

    cartItems.update(currentItems => 
        currentItems.map(item => {
            if (item.id === itemId) {
                return {
                    ...item,
                    quantity,
                    totalPrice: item.price * quantity
                };
            }
            return item;
        })
    );
};

export const clearCart = (): void => {
    console.log('🗑️ Clearing cart');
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