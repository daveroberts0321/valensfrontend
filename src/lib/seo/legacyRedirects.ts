/**
 * LegacyRedirects: Permanent (301) path map from the old tnsaps.com static/Grav site
 * to SvelteKit routes. Applied in hooks.server.ts before page rendering.
 *
 * Query strings are preserved by the hook. URL fragments (#anchors) are kept by
 * the browser across 301s and are never seen by the server.
 *
 * Individual article URLs still point at `/` — once those posts are recreated in
 * the backend blog tool, point them at `/blogs/<slug>`.
 */
export const legacyRedirects: Record<string, string> = {
	// Homepage aliases
	'/index.html': '/',
	'/index.htm': '/',

	// Core marketing pages
	'/about.html': '/about',
	'/services.html': '/services',
	'/contact.html': '/contact',

	// Training pages had no same-named routes on the new site
	'/security-training.html': '/courses',
	'/red-cross-training.html': '/courses',

	// Grav article indexes → blog list
	'/blog': '/blogs',
	'/articles': '/blogs',
	'/articles/': '/blogs',
	'/articles/home': '/blogs',
	'/articles/home/': '/blogs',

	// Individual Grav articles (temporary → home; replace with /articles/[slug] later)
	'/articles/home/welcome-to-saps-articles': '/',
	'/articles/home/crazed-fan-charged-who-ambushed-ariana-grande-at-wicked-red-carpet': '/',
	'/articles/home/event-security-failures-what-went-wrong-at-major-events-and-how-to-prevent-disasters':
		'/'
};

/**
 * ResolveLegacyRedirect: Return a destination path for a legacy URL, or null.
 * Strips trailing slash (except `/`) so `/about.html/` still matches.
 */
export function resolveLegacyRedirect(pathname: string): string | null {
	if (legacyRedirects[pathname]) {
		return legacyRedirects[pathname];
	}

	if (pathname.length > 1 && pathname.endsWith('/')) {
		const trimmed = pathname.slice(0, -1);
		if (legacyRedirects[trimmed]) {
			return legacyRedirects[trimmed];
		}
	}

	return null;
}
