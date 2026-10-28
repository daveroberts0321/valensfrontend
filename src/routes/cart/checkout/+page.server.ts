import { fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { PUBLIC_BACKEND_API } from '$env/static/public';
import { env as publicEnv } from '$env/dynamic/public';

// Prefer Cloudflare runtime vars (Variables & Secrets); fall back to build-time .env
function resolveFortisEnv(platform?: App.Platform) {
	return platform?.env?.PUBLIC_FORTIS_ENV || publicEnv.PUBLIC_FORTIS_ENV || 'sandbox';
}

// Load function for guest checkout
// The Fortis client token is created in the browser once the cart total plus sales tax is known
export const load: PageServerLoad = async ({ platform }) => {
    return {
        props: {
            fortisEnv: resolveFortisEnv(platform)
        }
    };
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
        // Optional coupon; the backend re-validates it and re-prices the cart before enrolling
        const couponCode = ((formData.get('couponCode') as string) || '').trim();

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
                    totalAmount: parseFloat(totalAmount),
                    couponCode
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
