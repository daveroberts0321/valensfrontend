// Course Cart Types and Interfaces
import type { Course, ClassSchedule } from '$lib/api/course';

// Cart item interface for courses
export interface CartItem {
    id: string;
    course: Course;
    selectedSchedule?: ClassSchedule;
    quantity: number;
    addedAt: Date;
    price: number;
    totalPrice: number;
}

// Cart state interface
export interface CartState {
    items: CartItem[];
    totalItems: number;
    totalPrice: number;
    isOpen: boolean;
    isLoading: boolean;
    error: string | null;
}

// Cart actions interface
export interface CartActions {
    addItem: (course: Course, selectedSchedule?: ClassSchedule) => void;
    removeItem: (itemId: string) => void;
    updateQuantity: (itemId: string, quantity: number) => void;
    clearCart: () => void;
    toggleCart: () => void;
    closeCart: () => void;
    openCart: () => void;
    loadCart: () => void;
    saveCart: () => void;
}

// Cart persistence interface
export interface CartPersistence {
    save: (cart: CartItem[]) => void;
    load: () => CartItem[];
    clear: () => void;
}

// Course enrollment request interface
export interface CourseEnrollmentRequest {
    courseId: string;
    scheduleId?: string;
    studentInfo: {
        firstName: string;
        lastName: string;
        email: string;
        phone: string;
    };
    paymentInfo?: {
        method: 'card' | 'check' | 'cash';
        cardNumber?: string;
        expiryDate?: string;
        cvv?: string;
    };
}

// Cart checkout response interface
export interface CartCheckoutResponse {
    success: boolean;
    orderId?: string;
    message: string;
    enrollments?: Array<{
        courseId: string;
        enrollmentId: string;
        accessToken: string;
    }>;
}
