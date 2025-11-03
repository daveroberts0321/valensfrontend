// LoginServer: Server-side logic for user login
import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { login } from '$lib/api/auth';

// LoginServer: Load function for login page
export const load: PageServerLoad = async ({ locals, url }) => {
    // Check if user is already logged in (adjust based on your auth setup)
    // if (locals.user) {
    //     throw redirect(302, '/dashboard');
    // }
    
    // Check for registration success message
    const registered = url.searchParams.get('registered') === 'true';
    
    return {
        title: 'Login - SAPS',
        registered
    };
};

// LoginServer: Form actions for login
export const actions: Actions = {
    // Default action for form submission
    default: async ({ request, cookies }) => {
        try {
            // Get form data
            const formData = await request.formData();
            const email = formData.get('email') as string;
            const password = formData.get('password') as string;

            // LoginServer: Validate required fields
            if (!email?.trim()) {
                return fail(400, { 
                    error: 'Email is required.',
                    email,
                    password
                });
            }

            if (!password?.trim()) {
                return fail(400, { 
                    error: 'Password is required.',
                    email,
                    password
                });
            }

            // LoginServer: Validate email format
            const emailRegex = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
            if (!emailRegex.test(email)) {
                return fail(400, { 
                    error: 'Invalid email format.',
                    email,
                    password
                });
            }

            // LoginServer: Validate password length
            if (password.length < 8) {
                return fail(400, { 
                    error: 'Password must be at least 8 characters.',
                    email,
                    password
                });
            }

            // LoginServer: Call backend API to authenticate user
            try {
                const response = await login({
                    email: email.toLowerCase().trim(),
                    password,
                    auth_type: 'json' // Frontend uses JSON auth type
                });

                // LoginServer: Backend sets JWT cookie automatically via credentials: 'include'
                // The token cookie is set by the backend in the response
                
                console.log('Login successful for:', email);

                // LoginServer: Redirect to courses page after successful login
                throw redirect(302, '/courses');
            } catch (apiError: any) {
                // LoginServer: Handle API errors
                console.error('API login error at login/+page.server.ts:', apiError);
                
                return fail(401, { 
                    error: apiError.message || 'Invalid email or password.',
                    email,
                    password: ''
                });
            }

        } catch (error: any) {
            // LoginServer: Error handling for redirect errors
            // If error is a redirect, rethrow it
            if (error?.status === 302) {
                throw error;
            }
            
            // LoginServer: Error handling with file location logging
            console.error('Login error at login/+page.server.ts:', error);
            
            return fail(500, { 
                error: 'Login failed. Please try again.',
                email: '',
                password: ''
            });
        }
    }
}; 