// StudentDashboardServer: Server-side logic for student dashboard portal
import { redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { PUBLIC_BACKEND_API } from '$env/static/public';

// StudentDashboardServer: Backend API configuration
const BACKEND_URL = PUBLIC_BACKEND_API || 'http://127.0.0.1:3000';

// StudentDashboardServer: Load function for student dashboard portal
export const load: PageServerLoad = async ({ cookies }) => {
    // StudentDashboardServer: Check if user is authenticated
    const authToken = cookies.get('token');
    if (!authToken) {
        throw redirect(302, '/auth/login');
    }

    // StudentDashboardServer: Verify token and get user info
    try {
        const response = await fetch(`${BACKEND_URL}/backendapi/auth/check`, {
            headers: {
                'Cookie': `token=${authToken}`,
                'Content-Type': 'application/json'
            }
        });

        if (!response.ok) {
            throw redirect(302, '/auth/login');
        }

        const authData = await response.json();
        
        // StudentDashboardServer: Log user info for debugging
        console.log('[StudentDashboard] Auth check response:', {
            authenticated: authData.authenticated,
            user: authData.user ? {
                id: authData.user.id,
                email: authData.user.email,
                role: authData.user.role
            } : null
        });
        
        // StudentDashboardServer: Allow any authenticated user to access dashboard
        if (!authData.user) {
            console.log('[StudentDashboard] No user data, redirecting to login');
            throw redirect(302, '/auth/login');
        }
        
        console.log('[StudentDashboard] User authenticated, loading dashboard');

        const userId = authData.user?.id;

        // StudentDashboardServer: Fetch student enrollments
        // Note: This endpoint may need to be created in the backend
        let enrollments = [];
        try {
            const enrollmentsResponse = await fetch(`${BACKEND_URL}/backendapi/student/enrollments`, {
                headers: {
                    'Cookie': `token=${authToken}`,
                    'Content-Type': 'application/json'
                }
            });
            if (enrollmentsResponse.ok) {
                const enrollmentsData = await enrollmentsResponse.json();
                enrollments = enrollmentsData.enrollments || enrollmentsData || [];
            } else if (enrollmentsResponse.status === 404) {
                console.log('[StudentDashboard] Enrollments endpoint not yet implemented');
            }
        } catch (err) {
            console.error('[StudentDashboard] Error fetching enrollments:', err);
        }

        // StudentDashboardServer: Fetch active streaming sessions
        // Note: This endpoint may need to be created in the backend
        let activeSessions = [];
        try {
            const sessionsResponse = await fetch(`${BACKEND_URL}/backendapi/student/sessions`, {
                headers: {
                    'Cookie': `token=${authToken}`,
                    'Content-Type': 'application/json'
                }
            });
            if (sessionsResponse.ok) {
                const sessionsData = await sessionsResponse.json();
                activeSessions = sessionsData.sessions || sessionsData || [];
            } else if (sessionsResponse.status === 404) {
                console.log('[StudentDashboard] Sessions endpoint not yet implemented');
            }
        } catch (err) {
            console.error('[StudentDashboard] Error fetching sessions:', err);
        }

        // StudentDashboardServer: Fetch certifications
        // Note: This endpoint may need to be created in the backend
        let certifications = [];
        try {
            const certsResponse = await fetch(`${BACKEND_URL}/backendapi/student/certifications`, {
                headers: {
                    'Cookie': `token=${authToken}`,
                    'Content-Type': 'application/json'
                }
            });
            if (certsResponse.ok) {
                const certsData = await certsResponse.json();
                certifications = certsData.certifications || certsData || [];
            } else if (certsResponse.status === 404) {
                console.log('[StudentDashboard] Certifications endpoint not yet implemented');
            }
        } catch (err) {
            console.error('[StudentDashboard] Error fetching certifications:', err);
        }

        return {
            user: authData.user,
            enrollments,
            activeSessions,
            certifications,
            title: 'Student Dashboard - SAPS'
        };
    } catch (error) {
        // StudentDashboardServer: If it's a redirect, re-throw it
        if (error && typeof error === 'object' && 'status' in error) {
            throw error;
        }
        // StudentDashboardServer: Otherwise redirect to login
        console.error('[StudentDashboard] Error:', error);
        throw redirect(302, '/auth/login');
    }
};
