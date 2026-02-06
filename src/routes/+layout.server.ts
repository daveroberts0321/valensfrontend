// LayoutServer: Server-side logic for layout - loads user authentication status
import type { LayoutServerLoad } from './$types';
import { PUBLIC_BACKEND_API } from '$env/static/public';
import { AUTH_COOKIE_NAME } from '$lib/constants';

// LayoutServer: Backend API configuration
const BACKEND_URL = PUBLIC_BACKEND_API || 'http://127.0.0.1:3000';

// LayoutServer: Load function for layout - checks authentication status
export const load: LayoutServerLoad = async ({ cookies, fetch }) => {
    // LayoutServer: Check if user is authenticated
    const authToken = cookies.get(AUTH_COOKIE_NAME);
    
    let user = null;
    
    if (authToken) {
        try {
            // LayoutServer: Verify token and get user info
            const response = await fetch(`${BACKEND_URL}/backendapi/auth/check`, {
                headers: {
                    'Cookie': `${AUTH_COOKIE_NAME}=${authToken}`,
                    'Content-Type': 'application/json'
                },
                credentials: 'include'
            });

            if (response.ok) {
                const authData = await response.json();
                user = authData.user || null;
            }
        } catch (error) {
            // LayoutServer: If auth check fails, user remains null
            // This is fine - layout will work without authentication
        }
    }

    return {
        user
    };
};
