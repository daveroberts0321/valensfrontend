// MagicLinkServer: Server-side logic for magic link authentication
import { fail, redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { PUBLIC_BACKEND_API } from '$env/static/public';

// MagicLinkServer: Backend API configuration
const BACKEND_URL = PUBLIC_BACKEND_API || 'http://127.0.0.1:3000';

// MagicLinkServer: Load function to validate magic link token
export const load: PageServerLoad = async ({ url, cookies, fetch }) => {
    console.log('[MagicLinkServer] Starting magic link validation');
    
    const token = url.searchParams.get('token');
    const sessionId = url.searchParams.get('sessionId');
    
    console.log('[MagicLinkServer] URL params:', {
        token: token ? `${token.substring(0, 10)}...` : null,
        sessionId,
        fullUrl: url.toString()
    });
    
    // MagicLinkServer: Validate required parameters
    if (!token || !sessionId) {
        console.error('[MagicLinkServer] Missing required parameters');
        return {
            error: 'Missing required parameters. Please check your magic link.',
            success: false
        };
    }
    
    // MagicLinkServer: Validate session ID format (basic UUID check)
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(sessionId)) {
        console.error('[MagicLinkServer] Invalid session ID format');
        return {
            error: 'Invalid session ID format.',
            success: false
        };
    }
    
    // MagicLinkServer: Check if user is logged in (has JWT cookie)
    const jwtToken = cookies.get('token');
    if (!jwtToken) {
        console.error('[MagicLinkServer] User not logged in - JWT cookie missing');
        return {
            error: 'You must be logged in to use a magic link. Please log in first.',
            success: false
        };
    }
    
    console.log('[MagicLinkServer] BACKEND_URL:', BACKEND_URL);
    const validateUrl = `${BACKEND_URL}/api/v1/streaming/magic-link/validate?token=${encodeURIComponent(token)}&sessionId=${encodeURIComponent(sessionId)}`;
    console.log('[MagicLinkServer] Validation URL:', validateUrl);
    
    try {
        // MagicLinkServer: Validate magic link token with backend (requires sessionId and JWT auth)
        // SvelteKit's fetch automatically forwards cookies from the request
        console.log('[MagicLinkServer] Making validation request with JWT cookie...');
        const response = await fetch(validateUrl, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
            // Cookies are automatically forwarded by SvelteKit's fetch in server-side code
        });
        
        console.log('[MagicLinkServer] Validation response:', {
            status: response.status,
            statusText: response.statusText,
            ok: response.ok,
            url: response.url
        });
        
        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            console.error('[MagicLinkServer] Validation failed:', {
                status: response.status,
                errorData
            });
            return {
                error: errorData.error || 'Invalid or expired magic link',
                success: false
            };
        }
        
        // MagicLinkServer: Parse successful response
        const data = await response.json();
        console.log('[MagicLinkServer] Validation successful:', {
            hasSessionToken: !!data.sessionToken,
            sessionId: data.sessionId,
            email: data.email,
            message: data.message
        });
        
        // MagicLinkServer: Set streaming session token cookie (user already has JWT cookie)
        if (data.sessionToken) {
            console.log('[MagicLinkServer] Setting auth_token cookie for streaming session');
            cookies.set('auth_token', data.sessionToken, {
                path: '/',
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'lax',
                maxAge: 60 * 60 * 12 // 12 hours for streaming session
            });
            console.log('[MagicLinkServer] Cookie set successfully');
        } else {
            console.error('[MagicLinkServer] No sessionToken in response:', data);
        }
        
        // MagicLinkServer: Redirect to classroom
        console.log('[MagicLinkServer] Redirecting to /stream/classroom/' + sessionId);
        throw redirect(302, `/stream/classroom/${sessionId}`);
        
    } catch (error: any) {
        // MagicLinkServer: Handle redirects
        if (error && typeof error === 'object' && 'status' in error && 'location' in error) {
            if (error.status === 302 || error.status === 301 || error.status === 303) {
                console.log('[MagicLinkServer] Redirect detected, rethrowing:', error.location);
                throw error; // Rethrow redirect
            }
        }
        
        // MagicLinkServer: Error handling
        console.error('[MagicLinkServer] Magic link validation error:', error);
        console.error('[MagicLinkServer] Error details:', {
            message: error?.message,
            stack: error?.stack,
            type: typeof error
        });
        return {
            error: 'Failed to validate magic link. Please try again or contact support.',
            success: false
        };
    }
};
