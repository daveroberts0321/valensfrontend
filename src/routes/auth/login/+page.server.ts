// LoginServer: Server-side logic for user login
import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';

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
            if (password.length < 6) {
                return fail(400, { 
                    error: 'Password must be at least 6 characters.',
                    email,
                    password
                });
            }

            // LoginServer: TODO - Authenticate user with backend API
            // This is where you would integrate with your backend authentication
            // For now, we'll simulate a successful login
            
            console.log('Login attempt:', { email });
            
            // LoginServer: Set authentication cookie and redirect
            cookies.set('auth_token', 'sample_token_here', {
                path: '/',
                httpOnly: true,
                secure: false, // Adjust based on your environment
                sameSite: 'lax',
                maxAge: 60 * 60 * 24 * 7 // 7 days
            });

            throw redirect(302, '/dashboard');

        } catch (error) {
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