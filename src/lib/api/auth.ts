// auth.ts: API functions for authentication with sapsbackend
// Handles registration, login, logout, and auth check

// Get API base URL from environment or default to localhost
const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3000';

// RegistrationData: Interface for user registration payload
export interface RegistrationData {
	email: string;
	password: string;
	name: string;
	last_name: string;
	phone?: string;
	address?: {
		street: string;
		city: string;
		state: string;
		zip: string;
	};
}

// LoginData: Interface for user login payload
export interface LoginData {
	email: string;
	password: string;
	auth_type?: string; // "internal" or "json" - defaults to "json" for frontend
}

// UserInfo: Interface for authenticated user data returned from backend
export interface UserInfo {
	id: string;
	username: string;
	email: string;
	role: string;
	is_admin: boolean;
	is_active: boolean;
	is_verified: boolean;
	auth_type: string;
}

// AuthResponse: Interface for login/register response
export interface AuthResponse {
	message: string;
	user?: UserInfo;
	token?: string;
}

// register: Creates a new user with student role by default
// Sends registration data to backend /backendapi/register endpoint
export async function register(data: RegistrationData): Promise<AuthResponse> {
	try {
		const response = await fetch(`${API_BASE}/backendapi/register`, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json'
			},
			credentials: 'include', // Include cookies for JWT
			body: JSON.stringify(data)
		});

		// Handle non-2xx responses
		if (!response.ok) {
			const error = await response.text();
			throw new Error(error || 'Registration failed');
		}

		// Parse and return the response
		const result = await response.json();
		return result;
	} catch (error) {
		console.error('Registration error at auth.ts:', error);
		throw error;
	}
}

// login: Authenticates user and receives JWT token
// Sends credentials to backend /backendapi/login endpoint
export async function login(data: LoginData): Promise<AuthResponse> {
	try {
		// Default auth_type to "json" for frontend requests
		const loginPayload = {
			...data,
			auth_type: data.auth_type || 'json'
		};

		const response = await fetch(`${API_BASE}/backendapi/login`, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json'
			},
			credentials: 'include', // Include cookies for JWT
			body: JSON.stringify(loginPayload)
		});

		// Handle non-2xx responses
		if (!response.ok) {
			const error = await response.text();
			throw new Error(error || 'Login failed');
		}

		// Parse and return the response with user info
		const result = await response.json();
		return result;
	} catch (error) {
		console.error('Login error at auth.ts:', error);
		throw error;
	}
}

// logout: Clears JWT token from backend cookie
// Calls backend /backendapi/logout endpoint
export async function logout(): Promise<void> {
	try {
		const response = await fetch(`${API_BASE}/backendapi/logout`, {
			method: 'POST',
			credentials: 'include' // Include cookies
		});

		if (!response.ok) {
			throw new Error('Logout failed');
		}
	} catch (error) {
		console.error('Logout error at auth.ts:', error);
		throw error;
	}
}

// checkAuth: Verifies JWT token validity and returns user info
// Calls backend /backendapi/auth/check endpoint
export async function checkAuth(): Promise<{ authenticated: boolean; user?: UserInfo }> {
	try {
		const response = await fetch(`${API_BASE}/backendapi/auth/check`, {
			method: 'GET',
			credentials: 'include' // Include cookies
		});

		// If unauthorized, return not authenticated
		if (response.status === 401) {
			return { authenticated: false };
		}

		if (!response.ok) {
			throw new Error('Auth check failed');
		}

		// Parse and return authentication status with user data
		const result = await response.json();
		return result;
	} catch (error) {
		console.error('Auth check error at auth.ts:', error);
		return { authenticated: false };
	}
}

