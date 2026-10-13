import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { BLOG_API_BASE, type BlogPost } from '$lib/api/blog';

export const load: PageServerLoad = async ({ fetch, params, setHeaders }) => {
	const response = await fetch(`${BLOG_API_BASE}/sapsapi/blogs/${encodeURIComponent(params.slug)}`);

	if (response.status === 404) {
		error(404, 'Blog post not found');
	}
	if (!response.ok || !response.headers.get('content-type')?.includes('application/json')) {
		console.error('Failed to load blog post:', response.statusText);
		error(502, 'Unable to load blog post');
	}

	const data = (await response.json()) as { blog: BlogPost };

	setHeaders({ 'cache-control': 'public, max-age=300' });

	return {
		blog: data.blog
	};
};
