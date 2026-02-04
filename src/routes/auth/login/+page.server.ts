// LoginServer: Server-side logic for user login
import type { PageServerLoad } from './$types';

// LoginServer: Load function for login page
export const load: PageServerLoad = async ({ url }) => {
    // LoginServer: Check for registration success message
    const registered = url.searchParams.get('registered') === 'true';

    return {
        title: 'Login - SAPS',
        registered
    };
};
