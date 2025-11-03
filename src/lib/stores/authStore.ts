// authStore.ts: Svelte store for managing authentication state
// Provides reactive user state and auth status across the application

import { writable } from 'svelte/store';
import type { UserInfo } from '$lib/api/auth';
import { checkAuth, logout as apiLogout } from '$lib/api/auth';

// AuthState: Interface for authentication state
interface AuthState {
	isAuthenticated: boolean;
	user: UserInfo | null;
	isLoading: boolean;
}

// createAuthStore: Factory function to create the auth store
// Provides methods to initialize, login, logout, and check auth status
function createAuthStore() {
	// Initial state: not authenticated, no user data, not loading
	const { subscribe, set, update } = writable<AuthState>({
		isAuthenticated: false,
		user: null,
		isLoading: true
	});

	return {
		subscribe,
		// initialize: Check authentication status on app load
		// Calls backend to verify JWT token and load user data
		initialize: async () => {
			try {
				update((state) => ({ ...state, isLoading: true }));
				const result = await checkAuth();
				
				// Update store with authentication status
				set({
					isAuthenticated: result.authenticated,
					user: result.user || null,
					isLoading: false
				});
			} catch (error) {
				console.error('Auth initialization error at authStore.ts:', error);
				// On error, set to unauthenticated state
				set({
					isAuthenticated: false,
					user: null,
					isLoading: false
				});
			}
		},
		// login: Set user as authenticated after successful login
		// Updates store with user information from login response
		login: (user: UserInfo) => {
			set({
				isAuthenticated: true,
				user,
				isLoading: false
			});
		},
		// logout: Clear authentication state and call backend logout
		// Removes user data and JWT token
		logout: async () => {
			try {
				await apiLogout();
			} catch (error) {
				console.error('Logout error at authStore.ts:', error);
			}
			// Clear local auth state
			set({
				isAuthenticated: false,
				user: null,
				isLoading: false
			});
		},
		// reset: Clear authentication state without backend call
		// Used for client-side state reset
		reset: () => {
			set({
				isAuthenticated: false,
				user: null,
				isLoading: false
			});
		}
	};
}

// Export singleton auth store instance
export const authStore = createAuthStore();

