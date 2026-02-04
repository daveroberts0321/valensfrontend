// ClassroomServer: Server-side logic for student classroom streaming
import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';

// ClassroomServer: Backend API configuration
import { PUBLIC_BACKEND_API } from '$env/static/public';
const BACKEND_URL = PUBLIC_BACKEND_API || 'http://127.0.0.1:3000';

// ClassroomServer: Load function for classroom page
export const load: PageServerLoad = async ({ params, url, cookies }) => {
    const sessionId = params.sessionId;
    
    // ClassroomServer: Validate session ID format (basic UUID check)
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (!sessionId || !uuidRegex.test(sessionId)) {
        throw redirect(302, '/stream?error=invalid_session');
    }

    // ClassroomServer: Check for authentication token
    const authToken = cookies.get('auth_token');
    const isDev = url.searchParams.get('dev') === 'true';
    
    try {
        let sessionData;
        
        if (isDev) {
            // ClassroomServer: Use development endpoint (no auth required)
            const response = await fetch(`${BACKEND_URL}/api/streaming/dev/${sessionId}`);
            if (!response.ok) {
                throw new Error(`Dev endpoint failed: ${response.status}`);
            }
            sessionData = await response.json();
        } else {
            // ClassroomServer: Use authenticated endpoint
            if (!authToken) {
                throw redirect(302, `/stream/login?sessionId=${sessionId}`);
            }
            
            const response = await fetch(`${BACKEND_URL}/api/streaming/session/${sessionId}`, {
                headers: {
                    'Authorization': `Bearer ${authToken}`,
                    'Content-Type': 'application/json'
                }
            });
            
            if (!response.ok) {
                if (response.status === 401) {
                    throw redirect(302, `/stream/login?sessionId=${sessionId}`);
                }
                throw new Error(`Session endpoint failed: ${response.status}`);
            }
            
            sessionData = await response.json();
        }

        return {
            sessionId,
            sessionData,
            isDev,
            title: `Classroom - ${sessionData.session?.title || 'Loading...'}`
        };

    } catch (error) {
        console.error('ClassroomServer: Error loading session data:', error);
        
        // ClassroomServer: Handle different error types
        if (error instanceof Error && error.message.includes('redirect')) {
            throw error; // Re-throw redirects
        }
        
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
            console.log('Quiz submission:', { sessionId, answers });
            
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
            console.log('Chat message:', { sessionId, message });
            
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
