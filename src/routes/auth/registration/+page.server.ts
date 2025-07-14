// RegistrationServer: Server-side logic for user registration
import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';

// RegistrationServer: Load function for registration page
export const load: PageServerLoad = async ({ locals }) => {
    // Check if user is already logged in (adjust based on your auth setup)
    // if (locals.user) {
    //     throw redirect(302, '/dashboard');
    // }
    
    return {
        title: 'Register - SAPS'
    };
};

// RegistrationServer: Form actions for registration
export const actions: Actions = {
    // Default action for form submission
    default: async ({ request, cookies }) => {
        try {
            // Get form data
            const formData = await request.formData();
            const fullName = formData.get('fullName') as string;
            const street = formData.get('street') as string;
            const city = formData.get('city') as string;
            const state = formData.get('state') as string;
            const zipcode = formData.get('zipcode') as string;
            const email = formData.get('email') as string;
            const phone = formData.get('phone') as string;

            // RegistrationServer: Validate required fields
            if (!fullName?.trim()) {
                return fail(400, { 
                    error: 'Full name is required.',
                    fullName,
                    street,
                    city,
                    state,
                    zipcode,
                    email,
                    phone
                });
            }

            if (!street?.trim()) {
                return fail(400, { 
                    error: 'Street address is required.',
                    fullName,
                    street,
                    city,
                    state,
                    zipcode,
                    email,
                    phone
                });
            }

            if (!city?.trim()) {
                return fail(400, { 
                    error: 'City is required.',
                    fullName,
                    street,
                    city,
                    state,
                    zipcode,
                    email,
                    phone
                });
            }

            if (!state?.trim()) {
                return fail(400, { 
                    error: 'State is required.',
                    fullName,
                    street,
                    city,
                    state,
                    zipcode,
                    email,
                    phone
                });
            }

            if (!zipcode?.trim()) {
                return fail(400, { 
                    error: 'Zip code is required.',
                    fullName,
                    street,
                    city,
                    state,
                    zipcode,
                    email,
                    phone
                });
            }

            if (!email?.trim()) {
                return fail(400, { 
                    error: 'Email is required.',
                    fullName,
                    street,
                    city,
                    state,
                    zipcode,
                    email,
                    phone
                });
            }

            if (!phone?.trim()) {
                return fail(400, { 
                    error: 'Phone number is required.',
                    fullName,
                    street,
                    city,
                    state,
                    zipcode,
                    email,
                    phone
                });
            }

            // RegistrationServer: Validate email format
            const emailRegex = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
            if (!emailRegex.test(email)) {
                return fail(400, { 
                    error: 'Invalid email format.',
                    fullName,
                    street,
                    city,
                    state,
                    zipcode,
                    email,
                    phone
                });
            }

            // RegistrationServer: Validate zipcode format (5 digits)
            const zipcodeDigits = zipcode.replace(/\D/g, '');
            if (zipcodeDigits.length !== 5) {
                return fail(400, { 
                    error: 'Zip code must be 5 digits.',
                    fullName,
                    street,
                    city,
                    state,
                    zipcode,
                    email,
                    phone
                });
            }

            // RegistrationServer: Validate phone format (basic US format)
            const phoneDigits = phone.replace(/\D/g, '');
            if (phoneDigits.length !== 10) {
                return fail(400, { 
                    error: 'Phone number must be 10 digits.',
                    fullName,
                    street,
                    city,
                    state,
                    zipcode,
                    email,
                    phone
                });
            }

            // RegistrationServer: TODO - Add user to database
            // This is where you would integrate with your backend API
            // For now, we'll simulate a successful registration
            
            console.log('Registration attempt:', { fullName, street, city, state, zipcode, email, phone });
            
            // RegistrationServer: Set success cookie and redirect
            cookies.set('registration_success', 'true', {
                path: '/',
                httpOnly: true,
                secure: false, // Adjust based on your environment
                sameSite: 'lax',
                maxAge: 60 * 5 // 5 minutes
            });

            throw redirect(302, '/auth/login?registered=true');

        } catch (error) {
            // RegistrationServer: Error handling with file location logging
            console.error('Registration error at registration/+page.server.ts:', error);
            
            return fail(500, { 
                error: 'Registration failed. Please try again.',
                fullName: '',
                street: '',
                city: '',
                state: '',
                zipcode: '',
                email: '',
                phone: ''
            });
        }
    }
}; 