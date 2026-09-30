// StudentDashboardServer: Server-side logic for student dashboard
import { redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { PUBLIC_BACKEND_API } from '$env/static/public';
import { AUTH_COOKIE_NAME } from '$lib/constants';
import type { OnlineCourseSummary } from '$lib/api/online-course';

// StudentDashboardServer: Backend API configuration
const BACKEND_URL = PUBLIC_BACKEND_API || 'http://127.0.0.1:3000';

// StudentDashboardServer: Load function for student dashboard
export const load: PageServerLoad = async ({ cookies }) => {
    // StudentDashboardServer: Check if user is authenticated
    const authToken = cookies.get(AUTH_COOKIE_NAME);
    if (!authToken) {
        throw redirect(302, '/auth/login');
    }

    // StudentDashboardServer: Verify token and get user info
    try {
        const response = await fetch(`${BACKEND_URL}/backendapi/auth/check`, {
            headers: {
                'Cookie': `${AUTH_COOKIE_NAME}=${authToken}`,
                'Content-Type': 'application/json'
            }
        });

        if (!response.ok) {
            throw redirect(302, '/auth/login');
        }

        const authData = await response.json();
        
        // StudentDashboardServer: Only allow students to access this dashboard
        if (authData.user && authData.user.role !== 'student') {
            throw redirect(302, '/');
        }

        let onlineCourses: OnlineCourseSummary[] = [];
        try {
            const onlineResponse = await fetch(`${BACKEND_URL}/backendapi/student/online-courses`, {
                headers: {
                    'Cookie': `${AUTH_COOKIE_NAME}=${authToken}`,
                    'Content-Type': 'application/json'
                }
            });
            if (onlineResponse.ok) {
                const onlineData = await onlineResponse.json();
                onlineCourses = onlineData.courses ?? [];
            }
        } catch {
            onlineCourses = [];
        }

        return {
            user: authData.user,
            onlineCourses,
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
