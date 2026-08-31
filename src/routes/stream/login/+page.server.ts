// StreamLoginServer: Server-side logic for student streaming login (Magic Link for Session Access)
import { redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { PUBLIC_BACKEND_API } from '$env/static/public';
import { AUTH_COOKIE_NAME } from '$lib/constants';

// StreamLoginServer: Backend API configuration
const BACKEND_URL = PUBLIC_BACKEND_API || 'http://127.0.0.1:3000';

// StreamLoginServer: Load function for login page
export const load: PageServerLoad = async ({ url, cookies }) => {
    const sessionId = url.searchParams.get('sessionId');
    const error = url.searchParams.get('error');
    const errorMessage = error === 'access_denied'
        ? 'You are not authorized to access this class session. Please log in with the enrolled student account.'
        : error;

    // StreamLoginServer: Validate session ID format (basic UUID check)
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (!sessionId || !uuidRegex.test(sessionId)) {
        throw redirect(302, '/stream?error=invalid_session');
    }

    // StreamLoginServer: Check if already authenticated with JWT
    const authToken = cookies.get(AUTH_COOKIE_NAME);
    if (authToken) {
        // StreamLoginServer: Verify token is still valid and check session access
        try {
            const response = await fetch(`${BACKEND_URL}/api/streaming/session/${sessionId}`, {
                headers: {
                    'Cookie': `${AUTH_COOKIE_NAME}=${authToken}`,
                    'Authorization': `Bearer ${authToken}`,
                    'Content-Type': 'application/json'
                },
                credentials: 'include'
            });

            if (response.ok) {
                // StreamLoginServer: Token is valid, redirect to classroom
                throw redirect(302, `/stream/classroom/${sessionId}`);
            }
        } catch (error) {
            // StreamLoginServer: If it's a redirect, re-throw it
            if (error && typeof error === 'object' && 'status' in error) {
                throw error;
            }
            // StreamLoginServer: Token validation failed, showing login page
        }
    }

    return {
        sessionId,
        error: errorMessage || null,
        title: 'Student Login - SAPS Streaming'
    };
};
