import { error } from '@sveltejs/kit';

type CloudflareEnv = App.Platform['env'];
type PlatformLike = App.Platform | undefined;

export function getCloudflareEnv(platform: PlatformLike): CloudflareEnv | null {
	return platform?.env ?? null;
}

export function requireCloudflareEnv(platform: PlatformLike): CloudflareEnv {
	const env = getCloudflareEnv(platform);

	if (!env) {
		throw error(500, 'Cloudflare bindings are not available for this request.');
	}

	return env;
}

export function getCloudflareBindings(platform: PlatformLike) {
	const env = requireCloudflareEnv(platform);

	return {
		db: env.DB,
		media: env.MEDIA,
		kv: env.APP_KV,
		assets: env.ASSETS
	};
}
