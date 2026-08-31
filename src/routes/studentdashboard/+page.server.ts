// StudentDashboardServer: Server-side logic for student dashboard portal
import { redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { PUBLIC_BACKEND_API } from '$env/static/public';
import { AUTH_COOKIE_NAME } from '$lib/constants';

// StudentDashboardServer: Backend API configuration
const BACKEND_URL = PUBLIC_BACKEND_API || 'http://127.0.0.1:3000';

// StudentDashboardServer: Load function for student dashboard portal
export const load: PageServerLoad = async ({ cookies, request, fetch }) => {
    // StudentDashboardServer: Check if user is authenticated
    let authToken = cookies.get(AUTH_COOKIE_NAME);
    
    // StudentDashboardServer: Fallback to raw cookie header if cookies API doesn't work
    if (!authToken) {
        const cookieHeader = request.headers.get('cookie');
        if (cookieHeader) {
            const tokenMatch = cookieHeader.match(new RegExp(`${AUTH_COOKIE_NAME}=([^;]+)`));
            if (tokenMatch) {
                authToken = tokenMatch[1];
            }
        }
    }
    
    if (!authToken) {
        throw redirect(302, '/auth/login');
    }

    // StudentDashboardServer: Verify token and get user info
    try {
        // StudentDashboardServer: Use SvelteKit's fetch which automatically forwards cookies from the request
        // Set the cookie header manually to ensure it's sent to the backend
        const response = await fetch(`${BACKEND_URL}/backendapi/auth/check`, {
            headers: {
                'Cookie': `${AUTH_COOKIE_NAME}=${authToken}`,
                'Content-Type': 'application/json'
            },
            credentials: 'include' // Include cookies in the request
        });

        if (!response.ok) {
            throw redirect(302, '/auth/login');
        }

        const authData = await response.json();
        
        // StudentDashboardServer: Allow any authenticated user to access dashboard
        if (!authData.user) {
            throw redirect(302, '/auth/login');
        }

        const userId = authData.user?.id;

        // StudentDashboardServer: Fetch student enrollments
        // Note: This endpoint may need to be created in the backend
        let enrollments = [];
        try {
            const enrollmentsResponse = await fetch(`${BACKEND_URL}/backendapi/student/enrollments`, {
                headers: {
                    'Cookie': `${AUTH_COOKIE_NAME}=${authToken}`,
                    'Content-Type': 'application/json'
                }
            });
            if (enrollmentsResponse.ok) {
                const enrollmentsData = await enrollmentsResponse.json();
                enrollments = enrollmentsData.enrollments || enrollmentsData || [];
            }
        } catch {
            // Enrollments endpoint not available
        }

        // StudentDashboardServer: Fetch active streaming sessions
        // Note: This endpoint may need to be created in the backend
        let activeSessions = [];
        try {
            const sessionsResponse = await fetch(`${BACKEND_URL}/backendapi/student/sessions`, {
                headers: {
                    'Cookie': `${AUTH_COOKIE_NAME}=${authToken}`,
                    'Content-Type': 'application/json'
                }
            });
            if (sessionsResponse.ok) {
                const sessionsData = await sessionsResponse.json();
                activeSessions = sessionsData.sessions || sessionsData || [];
            }
        } catch {
            // Sessions endpoint not available
        }

		// StudentDashboardServer: Fetch certifications
		// Note: This endpoint may need to be created in the backend
		let certifications = [];
        try {
            const certsResponse = await fetch(`${BACKEND_URL}/backendapi/student/certifications`, {
                headers: {
                    'Cookie': `${AUTH_COOKIE_NAME}=${authToken}`,
                    'Content-Type': 'application/json'
                }
            });
            if (certsResponse.ok) {
                const certsData = await certsResponse.json();
                certifications = certsData.certifications || certsData || [];
            }
		} catch {
			// Certifications endpoint not available
		}

		let messages = [];
		try {
			const messagesResponse = await fetch(`${BACKEND_URL}/backendapi/student/messages`, {
				headers: {
					'Cookie': `${AUTH_COOKIE_NAME}=${authToken}`,
					'Content-Type': 'application/json'
				}
			});
			if (messagesResponse.ok) {
				const messagesData = await messagesResponse.json();
				messages = messagesData.messages || messagesData || [];
			}
		} catch {
			// Messages endpoint not available
		}

		return {
			user: authData.user,
			enrollments,
			activeSessions,
			certifications,
			messages,
			title: 'Student Dashboard - SAPS'
		};
    } catch (error) {
        // StudentDashboardServer: If it's a redirect, re-throw it
        if (error && typeof error === 'object' && 'status' in error) {
            throw error;
        }
        // StudentDashboardServer: Otherwise redirect to login
        throw redirect(302, '/auth/login');
    }
};
