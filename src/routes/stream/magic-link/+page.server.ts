// MagicLinkServer: Server-side logic for magic link authentication
import { fail, redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { PUBLIC_BACKEND_API } from '$env/static/public';
import { AUTH_COOKIE_NAME } from '$lib/constants';
import { dev } from '$app/environment';

// MagicLinkServer: Backend API configuration
const BACKEND_URL = PUBLIC_BACKEND_API || 'http://127.0.0.1:3000';

// MagicLinkServer: Load function to validate magic link token
export const load: PageServerLoad = async ({ url, cookies, fetch }) => {
    const token = url.searchParams.get('token');
    const sessionId = url.searchParams.get('sessionId');
    
    // MagicLinkServer: Validate required parameters
    if (!token || !sessionId) {
        return {
            error: 'Missing required parameters. Please check your magic link.',
            success: false
        };
    }
    
    // MagicLinkServer: Validate session ID format (basic UUID check)
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(sessionId)) {
        return {
            error: 'Invalid session ID format.',
            success: false
        };
    }
    
    // MagicLinkServer: Check if user is logged in (has JWT cookie)
    const jwtToken = cookies.get(AUTH_COOKIE_NAME);
    if (!jwtToken) {
        return {
            error: 'You must be logged in to use a magic link. Please log in first.',
            success: false
        };
    }
    
    const validateUrl = `${BACKEND_URL}/api/v1/streaming/magic-link/validate?token=${encodeURIComponent(token)}&sessionId=${encodeURIComponent(sessionId)}`;
    
    try {
        // MagicLinkServer: Validate magic link token with backend (requires sessionId and JWT auth)
        const response = await fetch(validateUrl, {
            method: 'GET',
            headers: {
                'Cookie': `${AUTH_COOKIE_NAME}=${jwtToken}`,
                'Authorization': `Bearer ${jwtToken}`,
                'Content-Type': 'application/json'
            },
            credentials: 'include'
        });
        
        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            return {
                error: errorData.error || 'Invalid or expired magic link',
                success: false
            };
        }
        
        // MagicLinkServer: Parse successful response
        const data = await response.json();
        
        // MagicLinkServer: Set streaming session token cookie (user already has JWT cookie)
        if (data.sessionToken) {
            cookies.set('auth_token', data.sessionToken, {
                path: '/',
                httpOnly: true,
                secure: !dev,
                sameSite: 'lax',
                maxAge: 60 * 60 * 12 // 12 hours for streaming session
            });
        }
        
        // MagicLinkServer: Redirect to classroom
        throw redirect(302, `/stream/classroom/${sessionId}`);
        
    } catch (error: any) {
        // MagicLinkServer: Handle redirects
        if (error && typeof error === 'object' && 'status' in error && 'location' in error) {
            if (error.status === 302 || error.status === 301 || error.status === 303) {
                throw error; // Rethrow redirect
            }
        }
        
        // MagicLinkServer: Error handling
        return {
            error: 'Failed to validate magic link. Please try again or contact support.',
            success: false
        };
    }
};
