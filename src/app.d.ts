// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	namespace App {
		// interface Error {}
		interface Locals {}
		// interface PageData {}
		// interface PageState {}
		interface Platform {
			env: {
				DB: D1Database;
				MEDIA: R2Bucket;
				APP_KV: KVNamespace;
				ASSETS: Fetcher;
				ENVIRONMENT?: string;
				PUBLIC_BACKEND_API?: string;
				PUBLIC_BLOG_API_URL?: string;
				PUBLIC_TURNSTILE_SITE_KEY?: string;
				PUBLIC_POSTHOG_KEY?: string;
				PUBLIC_POSTHOG_HOST?: string;
				PUBLIC_FORTIS_ENV?: string;
			};
			cf: CfProperties;
			ctx: ExecutionContext;
			caches: CacheStorage;
		}
	}
}

export {};
