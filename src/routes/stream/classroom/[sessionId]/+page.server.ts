// ClassroomServer: Server-side logic for student classroom streaming
import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';

// ClassroomServer: Backend API configuration
import { PUBLIC_BACKEND_API } from '$env/static/public';
import { AUTH_COOKIE_NAME } from '$lib/constants';

const BACKEND_URL = PUBLIC_BACKEND_API || 'http://127.0.0.1:3000';

// ClassroomServer: Load function for classroom page
export const load: PageServerLoad = async ({ params, url, cookies, request, fetch }) => {
    const sessionId = params.sessionId;
    
    // ClassroomServer: Validate session ID format (basic UUID check)
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (!sessionId || !uuidRegex.test(sessionId)) {
        throw redirect(302, '/stream?error=invalid_session');
    }

    const isDev = url.searchParams.get('dev') === 'true';

    // ClassroomServer: Check for authentication token (student login cookie, then magic-link streaming token)
    let authToken = cookies.get(AUTH_COOKIE_NAME) || cookies.get('auth_token');
    
    // ClassroomServer: Fallback to raw cookie header if cookies API doesn't work
    if (!authToken) {
        const cookieHeader = request.headers.get('cookie');
        if (cookieHeader) {
            const tokenMatch = cookieHeader.match(new RegExp(`${AUTH_COOKIE_NAME}=([^;]+)`));
            if (tokenMatch) {
                authToken = tokenMatch[1];
            }
        }
    }
    
    if (!authToken && !isDev) {
        throw redirect(302, `/stream/login?sessionId=${sessionId}`);
    }
    
    try {
        const endpoint = isDev
            ? `${BACKEND_URL}/api/streaming/dev/${sessionId}`
            : `${BACKEND_URL}/api/streaming/session/${sessionId}`;

        const headers: Record<string, string> = {
            'Content-Type': 'application/json'
        };

        if (authToken) {
            headers['Cookie'] = `${AUTH_COOKIE_NAME}=${authToken}`;
            headers['Authorization'] = `Bearer ${authToken}`;
        }

        const response = await fetch(endpoint, {
            headers,
            credentials: 'include'
        });
        
        if (!response.ok) {
            if (!isDev && (response.status === 401 || response.status === 403)) {
                throw redirect(302, `/stream/login?sessionId=${sessionId}&error=access_denied`);
            }
            throw new Error(`Session endpoint failed: ${response.status}`);
        }
        
        const sessionData = await response.json();

        return {
            sessionId,
            sessionData,
            isDev,
            title: `Classroom - ${sessionData.session?.title || 'Loading...'}`
        };

    } catch (error: any) {
        // ClassroomServer: Re-throw redirects (SvelteKit Redirect objects have status property)
        if (error?.status && error?.location) {
            throw error;
        }
        
        console.error('ClassroomServer: Error loading session data:', error);
        
        return {
            sessionId,
            sessionData: null,
            isDev,
            error: 'Failed to load session data',
            title: 'Classroom - Error'
        };
    }
};

// ClassroomServer: Form actions for classroom interactions
export const actions: Actions = {
    // ClassroomServer: Submit quiz answers
    submitQuiz: async ({ request, params, cookies }) => {
        try {
            const formData = await request.formData();
            const answers = JSON.parse(formData.get('answers') as string);
            const sessionId = params.sessionId;
            
            // ClassroomServer: TODO - Submit quiz to backend
            
            return {
                success: true,
                message: 'Quiz submitted successfully'
            };
            
        } catch (error) {
            console.error('ClassroomServer: Quiz submission error:', error);
            return fail(500, {
                error: 'Failed to submit quiz'
            });
        }
    },
    
    // ClassroomServer: Send chat message
    sendMessage: async ({ request, params, cookies }) => {
        try {
            const formData = await request.formData();
            const message = formData.get('message') as string;
            const sessionId = params.sessionId;
            
            // ClassroomServer: TODO - Send message to backend chat
            
            return {
                success: true,
                message: 'Message sent'
            };
            
        } catch (error) {
            console.error('ClassroomServer: Chat message error:', error);
            return fail(500, {
                error: 'Failed to send message'
            });
        }
    }
};
