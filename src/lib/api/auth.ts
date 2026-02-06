// auth.ts: API functions for authentication with sapsbackend
// Handles registration, login, logout, and auth check

import { PUBLIC_BACKEND_API } from '$env/static/public';

// Get API base URL from environment or default to localhost
const API_BASE = PUBLIC_BACKEND_API || 'http://localhost:3000';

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

// LoginData: Interface for user login payload (legacy - kept for reference)
export interface LoginData {
	email: string;
	password: string;
	auth_type?: string; // "internal" or "json" - defaults to "json" for frontend
}

// MagicLinkRequestData: Interface for requesting a magic link
export interface MagicLinkRequestData {
	email: string;
}

// MagicLinkValidateData: Interface for validating a magic link
export interface MagicLinkValidateData {
	token: string;
}

// PasswordResetRequestData: Interface for requesting password reset
export interface PasswordResetRequestData {
	email: string;
}

// PasswordResetData: Interface for resetting password with token
export interface PasswordResetData {
	token: string;
	password: string;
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
	const response = await fetch(`${API_BASE}/backendapi/register`, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json'
		},
		credentials: 'include',
		body: JSON.stringify(data)
	});

	if (!response.ok) {
		let errorMessage = 'Registration failed';
		try {
			const errorData = await response.json();
			errorMessage = errorData.error || errorData.message || errorMessage;
		} catch {
			const errorText = await response.text();
			errorMessage = errorText || errorMessage;
		}
		throw new Error(errorMessage);
	}

	return await response.json();
}

// login: Authenticates user and receives JWT token
// Sends credentials to backend /backendapi/login endpoint
export async function login(data: LoginData): Promise<AuthResponse> {
	const loginPayload = {
		...data,
		auth_type: data.auth_type || 'json'
	};

	const response = await fetch(`${API_BASE}/backendapi/login`, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json'
		},
		credentials: 'include',
		body: JSON.stringify(loginPayload)
	});

	if (!response.ok) {
		let errorMessage = 'Login failed';
		try {
			const errorData = await response.json();
			errorMessage = errorData.error || errorData.message || errorMessage;
		} catch {
			const errorText = await response.text();
			errorMessage = errorText || errorMessage;
		}
		throw new Error(errorMessage);
	}

	return await response.json();
}

// logout: Clears JWT token from backend cookie
// Calls backend /backendapi/logout endpoint
export async function logout(): Promise<void> {
	const response = await fetch(`${API_BASE}/backendapi/logout`, {
		method: 'POST',
		credentials: 'include'
	});

	if (!response.ok) {
		throw new Error('Logout failed');
	}
}

// checkAuth: Verifies JWT token validity and returns user info
// Calls backend /backendapi/auth/check endpoint
export async function checkAuth(): Promise<{ authenticated: boolean; user?: UserInfo }> {
	try {
		const response = await fetch(`${API_BASE}/backendapi/auth/check`, {
			method: 'GET',
			credentials: 'include'
		});

		if (response.status === 401) {
			return { authenticated: false };
		}

		if (!response.ok) {
			throw new Error('Auth check failed');
		}

		return await response.json();
	} catch {
		return { authenticated: false };
	}
}

// requestMagicLink: Sends a magic link to the user's email for passwordless login
// Calls backend /api/v1/streaming/magic-link/generate endpoint (public, no auth required)
export async function requestMagicLink(data: MagicLinkRequestData): Promise<{ message: string }> {
	const response = await fetch(`${API_BASE}/api/v1/streaming/magic-link/generate`, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json'
		},
		body: JSON.stringify(data)
	});

	if (!response.ok) {
		const error = await response.json().catch(() => ({}));
		throw new Error(error.error || error.message || 'Failed to send magic link');
	}

	return await response.json();
}

// validateMagicLink: Validates a magic link token and authenticates the user
// Calls backend /backendapi/auth/magic-link/validate endpoint
export async function validateMagicLink(data: MagicLinkValidateData): Promise<AuthResponse> {
	const response = await fetch(`${API_BASE}/backendapi/auth/magic-link/validate`, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json'
		},
		credentials: 'include',
		body: JSON.stringify(data)
	});

	if (!response.ok) {
		const error = await response.json().catch(() => ({}));
		throw new Error(error.error || 'Invalid or expired magic link');
	}

	return await response.json();
}

// requestPasswordReset: Sends password reset email to user
// Calls backend /backendapi/password/request-reset endpoint
export async function requestPasswordReset(data: PasswordResetRequestData): Promise<{ success: boolean; message: string }> {
	const response = await fetch(`${API_BASE}/backendapi/password/request-reset`, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json'
		},
		body: JSON.stringify(data)
	});

	if (!response.ok) {
		const error = await response.json().catch(() => ({}));
		throw new Error(error.error || 'Failed to request password reset');
	}

	return await response.json();
}

// resetPassword: Resets password using token
// Calls backend /backendapi/password/reset endpoint
export async function resetPassword(data: PasswordResetData): Promise<{ success: boolean; message: string }> {
	const response = await fetch(`${API_BASE}/backendapi/password/reset`, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json'
		},
		body: JSON.stringify(data)
	});

	if (!response.ok) {
		const error = await response.json().catch(() => ({}));
		throw new Error(error.error || 'Failed to reset password');
	}

	return await response.json();
}
