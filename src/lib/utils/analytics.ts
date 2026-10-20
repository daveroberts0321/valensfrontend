/**
 * Course engagement: dataLayer for GTM/GA4, plus first-party POST for admin summary.
 */
import { PUBLIC_BACKEND_API } from '$env/static/public';

type DataLayerEvent = Record<string, unknown>;

declare global {
	interface Window {
		dataLayer?: DataLayerEvent[];
	}
}

const API_BASE = (PUBLIC_BACKEND_API || 'http://localhost:3000').replace(/\/$/, '');

function pushDataLayer(payload: DataLayerEvent) {
	if (typeof window === 'undefined') return;
	window.dataLayer = window.dataLayer || [];
	window.dataLayer.push(payload);
}

function sendToBackend(event: string, courseId: string, pagePath?: string) {
	if (typeof window === 'undefined') return;
	fetch(`${API_BASE}/api/v1/analytics/events`, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify({
			event,
			courseId,
			pagePath: pagePath ?? window.location.pathname
		}),
		keepalive: true
	}).catch(() => {});
}

/** Course detail page opened */
export function trackCoursePageView(course: { id: string; title: string }) {
	pushDataLayer({
		event: 'page_view',
		course_id: course.id,
		course_title: course.title
	});
	sendToBackend('page_view', course.id);
}

/** Add to Cart / purchase interest */
export function trackCourseInterest(course: {
	id: string;
	title: string;
	price?: number;
}) {
	pushDataLayer({
		event: 'course_interest',
		course_id: course.id,
		course_title: course.title,
		value: course.price ?? undefined,
		currency: 'USD'
	});
	sendToBackend('course_interest', course.id);
}
