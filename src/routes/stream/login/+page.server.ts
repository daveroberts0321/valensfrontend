// StreamLoginServer: Server-side logic for student streaming login
import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { PUBLIC_BACKEND_API } from '$env/static/public';

// StreamLoginServer: Backend API configuration
const BACKEND_URL = PUBLIC_BACKEND_API || 'http://127.0.0.1:3000';

// StreamLoginServer: Load function for login page
export const load: PageServerLoad = async ({ url, cookies }) => {
    const sessionId = url.searchParams.get('sessionId');
    const error = url.searchParams.get('error');
    
    // StreamLoginServer: Validate session ID format (basic UUID check)
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (!sessionId || !uuidRegex.test(sessionId)) {
        throw redirect(302, '/stream?error=invalid_session');
    }
    
    // StreamLoginServer: Check if already authenticated
    const authToken = cookies.get('auth_token');
    if (authToken) {
        // StreamLoginServer: Verify token is still valid
        try {
            const response = await fetch(`${BACKEND_URL}/api/streaming/session/${sessionId}`, {
                headers: {
                    'Authorization': `Bearer ${authToken}`,
                    'Content-Type': 'application/json'
                }
            });
            
            if (response.ok) {
                // StreamLoginServer: Token is valid, redirect to classroom
                throw redirect(302, `/stream/classroom/${sessionId}`);
            }
        } catch (error) {
            // StreamLoginServer: If it's a redirect, re-throw it
            if (error instanceof Error && error.message.includes('redirect')) {
                throw error;
            }
            // StreamLoginServer: Otherwise, continue with login form
            console.log('Token validation failed, showing login form');
        }
    }
    
    return {
        sessionId,
        error: error || null,
        title: 'Student Login - SAPS Streaming'
    };
};

// StreamLoginServer: Form actions for student login
export const actions: Actions = {
    // StreamLoginServer: Default action for student login
    default: async ({ request, cookies, url }) => {
        try {
            // StreamLoginServer: Get form data
            const formData = await request.formData();
            const email = formData.get('email') as string;
            const studentPw = formData.get('student_pw') as string;
            const sessionId = formData.get('session_id') as string;

            // StreamLoginServer: Validate required fields
            if (!email?.trim()) {
                return fail(400, { 
                    error: 'Email is required.',
                    email,
                    studentPw,
                    sessionId
                });
            }

            if (!studentPw?.trim()) {
                return fail(400, { 
                    error: 'Student password is required.',
                    email,
                    studentPw,
                    sessionId
                });
            }

            if (!sessionId?.trim()) {
                return fail(400, { 
                    error: 'Session ID is required.',
                    email,
                    studentPw,
                    sessionId
                });
            }

            // StreamLoginServer: Validate email format
            const emailRegex = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
            if (!emailRegex.test(email)) {
                return fail(400, { 
                    error: 'Invalid email format.',
                    email,
                    studentPw,
                    sessionId
                });
            }

            // StreamLoginServer: Validate session ID format
            const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
            if (!uuidRegex.test(sessionId)) {
                return fail(400, { 
                    error: 'Invalid session ID format.',
                    email,
                    studentPw,
                    sessionId
                });
            }

            // StreamLoginServer: Authenticate with backend
            const response = await fetch(`${BACKEND_URL}/api/streaming/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    email: email.trim(),
                    student_pw: studentPw.trim(),
                    session_id: sessionId.trim()
                })
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                const errorMessage = errorData.error || `Login failed with status ${response.status}`;
                
                return fail(response.status, { 
                    error: errorMessage,
                    email,
                    studentPw,
                    sessionId
                });
            }

            // StreamLoginServer: Parse successful response
            const loginData = await response.json();
            
            // StreamLoginServer: Set authentication cookie
            cookies.set('auth_token', loginData.session_token, {
                path: '/',
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'lax',
                maxAge: 60 * 60 * 12 // 12 hours for streaming session
            });

            // StreamLoginServer: Redirect to classroom
            throw redirect(302, `/stream/classroom/${sessionId}`);

        } catch (error) {
            // StreamLoginServer: Handle redirects
            if (error instanceof Error && error.message.includes('redirect')) {
                throw error;
            }
            
            // StreamLoginServer: Error handling with file location logging
            console.error('StreamLoginServer: Login error at stream/login/+page.server.ts:', error);
            
            return fail(500, { 
                error: 'Login failed. Please try again.',
                email: '',
                studentPw: '',
                sessionId: ''
            });
        }
    }
};
