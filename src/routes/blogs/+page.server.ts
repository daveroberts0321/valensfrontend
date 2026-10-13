import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { BLOG_API_BASE, type BlogListResponse } from '$lib/api/blog';

export const load: PageServerLoad = async ({ fetch, setHeaders }) => {
	const response = await fetch(`${BLOG_API_BASE}/sapsapi/blogs`);

	if (!response.ok || !response.headers.get('content-type')?.includes('application/json')) {
		console.error('Failed to load blog list:', response.statusText);
		error(502, 'Unable to load blog posts');
	}

	const data = (await response.json()) as BlogListResponse;

	setHeaders({ 'cache-control': 'public, max-age=300' });

	return {
		blogs: data.blogs ?? []
	};
};
