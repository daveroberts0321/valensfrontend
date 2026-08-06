import { redirect } from '@sveltejs/kit';
import type { Handle } from '@sveltejs/kit';
import { resolveLegacyRedirect } from '$lib/seo/legacyRedirects';

/**
 * Handle: Run SEO legacy redirects, then continue the normal SvelteKit request.
 */
export const handle: Handle = async ({ event, resolve }) => {
	// Handle: Check old tnsaps.com paths before rendering
	const destination = resolveLegacyRedirect(event.url.pathname);
	if (destination) {
		const location = destination + event.url.search;
		throw redirect(301, location);
	}

	return resolve(event);
};
