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
		console.log('[auth.ts] Registration request:', {
			url: `${API_BASE}/backendapi/register`,
			data: { ...data, password: '***' } // Don't log password
		});

		const response = await fetch(`${API_BASE}/backendapi/register`, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json'
			},
			credentials: 'include', // Include cookies for JWT
			body: JSON.stringify(data)
		});

		console.log('[auth.ts] Registration response:', {
			status: response.status,
			statusText: response.statusText,
			ok: response.ok
		});

		// Handle non-2xx responses
		if (!response.ok) {
			// Try to parse as JSON first, fallback to text
			let errorMessage = 'Registration failed';
			try {
				const errorData = await response.json();
				errorMessage = errorData.error || errorData.message || errorMessage;
				console.error('[auth.ts] Registration error (JSON):', errorData);
			} catch {
				const errorText = await response.text();
				errorMessage = errorText || errorMessage;
				console.error('[auth.ts] Registration error (text):', errorText);
			}
			throw new Error(errorMessage);
		}

		// Parse and return the response
		const result = await response.json();
		console.log('[auth.ts] Registration success:', result);
		return result;
	} catch (error) {
		console.error('[auth.ts] Registration exception:', error);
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

		console.log('[auth.ts] Login request:', {
			url: `${API_BASE}/backendapi/login`,
			email: loginPayload.email,
			auth_type: loginPayload.auth_type
		});

		const response = await fetch(`${API_BASE}/backendapi/login`, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json'
			},
			credentials: 'include', // Include cookies for JWT
			body: JSON.stringify(loginPayload)
		});

		console.log('[auth.ts] Login response:', {
			status: response.status,
			statusText: response.statusText,
			ok: response.ok,
			headers: Object.fromEntries(response.headers.entries())
		});
		
		// Check if Set-Cookie header is present
		const setCookieHeader = response.headers.get('Set-Cookie');
		console.log('[auth.ts] Set-Cookie header:', setCookieHeader);

		// Handle non-2xx responses
		if (!response.ok) {
			// Try to parse as JSON first, fallback to text
			let errorMessage = 'Login failed';
			try {
				const errorData = await response.json();
				errorMessage = errorData.error || errorData.message || errorMessage;
				console.error('[auth.ts] Login error (JSON):', errorData);
			} catch {
				const errorText = await response.text();
				errorMessage = errorText || errorMessage;
				console.error('[auth.ts] Login error (text):', errorText);
			}
			throw new Error(errorMessage);
		}

		// Parse and return the response with user info
		const result = await response.json();
		console.log('[auth.ts] Login success:', {
			message: result.message,
			user: result.user ? { ...result.user, id: result.user.id } : null
		});
		return result;
	} catch (error) {
		console.error('[auth.ts] Login exception:', error);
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

// requestMagicLink: Sends a magic link to the user's email for passwordless login
// Calls backend /api/v1/streaming/magic-link/generate endpoint (public, no auth required)
export async function requestMagicLink(data: MagicLinkRequestData): Promise<{ message: string }> {
	console.log('[auth.ts] requestMagicLink called with data:', data);
	console.log('[auth.ts] API_BASE:', API_BASE);
	
	const requestUrl = `${API_BASE}/api/v1/streaming/magic-link/generate`;
	console.log('[auth.ts] Full request URL:', requestUrl);
	
	try {
		const requestOptions = {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json'
			},
			body: JSON.stringify(data)
		};
		
		console.log('[auth.ts] Request options:', {
			method: requestOptions.method,
			headers: requestOptions.headers,
			body: requestOptions.body
		});
		
		const response = await fetch(requestUrl, requestOptions);
		
		console.log('[auth.ts] Response received:', {
			status: response.status,
			statusText: response.statusText,
			ok: response.ok,
			url: response.url
		});

		if (!response.ok) {
			const error = await response.json().catch(() => ({}));
			console.error('[auth.ts] Response not OK:', {
				status: response.status,
				statusText: response.statusText,
				error,
				fullError: JSON.stringify(error, null, 2)
			});
			// Include the full error message from backend if available
			const errorMessage = error.error || error.message || 'Failed to send magic link';
			console.error('[auth.ts] Error message:', errorMessage);
			throw new Error(errorMessage);
		}

		const result = await response.json();
		console.log('[auth.ts] Success response:', result);
		return result;
	} catch (error) {
		console.error('[auth.ts] Magic link request error:', error);
		console.error('[auth.ts] Error type:', error instanceof Error ? error.constructor.name : typeof error);
		console.error('[auth.ts] Error message:', error instanceof Error ? error.message : String(error));
		throw error;
	}
}

// validateMagicLink: Validates a magic link token and authenticates the user
// Calls backend /backendapi/auth/magic-link/validate endpoint
export async function validateMagicLink(data: MagicLinkValidateData): Promise<AuthResponse> {
	try {
		const response = await fetch(`${API_BASE}/backendapi/auth/magic-link/validate`, {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json'
			},
			credentials: 'include', // Include cookies for JWT
			body: JSON.stringify(data)
		});

		if (!response.ok) {
			const error = await response.json().catch(() => ({}));
			throw new Error(error.error || 'Invalid or expired magic link');
		}

		return await response.json();
	} catch (error) {
		console.error('Magic link validation error at auth.ts:', error);
		throw error;
	}
}

