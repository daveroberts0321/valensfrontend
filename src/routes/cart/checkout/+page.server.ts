import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { PUBLIC_BACKEND_API, PUBLIC_FORTIS_ENV } from '$env/static/public';

// Load function to initialize Fortis client token
// Note: Cart total is not available at page load, so we use placeholder
// Frontend will create a new ticket intention with correct amount when cart is ready
export const load: PageServerLoad = async ({ fetch, url }) => {
    // No authentication required for checkout - guest checkout is allowed
    // Students will be matched by email address when they register/login later

    try {
        // Get amount from query parameter if provided (for dynamic ticket creation)
        const amount = url.searchParams.get('amount');
        const apiUrl = amount 
            ? `${PUBLIC_BACKEND_API}/api/v1/fortis/client-token?amount=${amount}`
            : `${PUBLIC_BACKEND_API}/api/v1/fortis/client-token`;
        
        // Call backend API to get Fortis client token
        const response = await fetch(apiUrl, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        });

        if (!response.ok) {
            console.error('Failed to get Fortis client token:', response.statusText);
            return {
                props: {
                    clientToken: null,
                    fortisEnv: PUBLIC_FORTIS_ENV || 'sandbox',
                    error: 'Failed to initialize payment system'
                }
            };
        }

        const data = await response.json();
        
        return {
            props: {
                clientToken: data.clientToken,
                fortisEnv: PUBLIC_FORTIS_ENV || 'sandbox'
            }
        };
    } catch (error) {
        console.error('Error loading checkout page:', error);
        return {
            props: {
                clientToken: null,
                fortisEnv: PUBLIC_FORTIS_ENV || 'sandbox',
                error: 'Failed to initialize payment system'
            }
        };
    }
};

// Form actions
export const actions: Actions = {
    default: async ({ request, fetch }) => {
        // No authentication required - guest checkout is allowed
        // Students will be created/matched by email address

        const formData = await request.formData();
        
        // Extract form data
        const studentInfo = {
            firstName: formData.get('firstName') as string,
            lastName: formData.get('lastName') as string,
            email: formData.get('email') as string,
            phone: formData.get('phone') as string,
            address: formData.get('address') as string,
            city: formData.get('city') as string,
            state: formData.get('state') as string,
            zipCode: formData.get('zipCode') as string,
            driversLicenseNumber: formData.get('driversLicenseNumber') as string,
            driversLicenseState: formData.get('driversLicenseState') as string,
            driversLicenseExp: formData.get('driversLicenseExp') as string
        };

        const ticketId = formData.get('ticketId') as string;
        const transactionData = formData.get('transactionData') as string;
        const cartItems = formData.get('cartItems') as string;
        const totalAmount = formData.get('totalAmount') as string;

        // Validate required fields
        if (!studentInfo.firstName || !studentInfo.lastName || !studentInfo.email || 
            !studentInfo.phone || !ticketId || !transactionData) {
            return fail(400, { 
                error: 'Missing required fields',
                ...studentInfo
            });
        }

        // Parse cart items
        let parsedCartItems;
        try {
            parsedCartItems = JSON.parse(cartItems);
        } catch (error) {
            return fail(400, { 
                error: 'Invalid cart data',
                ...studentInfo
            });
        }

        // Validate that cart is not empty
        if (!parsedCartItems || parsedCartItems.length === 0) {
            return fail(400, { 
                error: 'Cart is empty',
                ...studentInfo
            });
        }

        try {
            // Call backend API to process enrollment
            const response = await fetch(`${PUBLIC_BACKEND_API}/api/v1/enrollment/process`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    studentInfo,
                    ticketId,
                    transactionData: JSON.parse(transactionData),
                    cartItems: parsedCartItems,
                    totalAmount: parseFloat(totalAmount)
                })
            });

            if (!response.ok) {
                const errorData = await response.json();
                console.error('Backend enrollment failed:', errorData);
                return fail(response.status, { 
                    error: errorData.error || 'Enrollment processing failed. Please contact support.',
                    ...studentInfo
                });
            }

            const result = await response.json();
            
            // Success! Redirect to confirmation page
            // Note: redirect() throws a Redirect object - must be rethrown if caught
            throw redirect(303, `/enrollment/confirmation?orderNumber=${result.orderNumber}`);
        } catch (error: any) {
            // Check if this is a redirect (SvelteKit redirect objects have status and location)
            // Redirects must be rethrown to work properly
            if (error && typeof error === 'object' && 'status' in error && 'location' in error) {
                if (error.status === 303 || error.status === 302 || error.status === 301) {
                    throw error; // Rethrow redirect
                }
            }
            
            // Handle actual errors (network, JSON parsing, etc.)
            console.error('Error processing enrollment:', error);
            return fail(500, { 
                error: 'An unexpected error occurred. Please try again or contact support.',
                ...studentInfo
            });
        }
    }
};
