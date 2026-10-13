import { PUBLIC_BACKEND_API } from '$env/static/public';

export const BLOG_API_BASE = (PUBLIC_BACKEND_API || 'http://localhost:3000').replace(/\/$/, '');

export interface BlogSummary {
	id: string;
	title: string;
	slug: string;
	excerpt: string;
	thumbnail_url: string;
	video_url: string;
	published_at: string | null;
	updated_at: string;
}

export interface BlogPost extends BlogSummary {
	content: string;
}

export interface BlogListResponse {
	blogs: BlogSummary[];
	count: number;
	total: number;
}

export function formatBlogDate(value: string | null): string {
	if (!value) return '';
	const date = new Date(value);
	if (Number.isNaN(date.getTime())) return '';
	return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}
