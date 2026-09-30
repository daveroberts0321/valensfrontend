import { PUBLIC_BACKEND_API } from '$env/static/public';

const API_BASE = (PUBLIC_BACKEND_API || 'http://localhost:3000').replace(/\/$/, '');

export interface OnlineCourseSummary {
	enrollment_id: string;
	class_id: string;
	title: string;
	short_description: string;
	thumbnail_url: string;
	price: number;
	state_license: string;
	enrollment_status: string;
	total_slides: number;
	completion_percent: number;
	completed: boolean;
	last_slide_id: string | null;
	continue_course_url: string;
	updated_at: string;
}

export interface OnlineAnswer {
	text: string;
	is_correct: boolean;
}

export interface OnlineQuestion {
	prompt: string;
	answers: OnlineAnswer[];
}

export interface OnlineSlide {
	id: string;
	training_day_id: string;
	slide_number: number;
	image_url: string;
	mobile_image_url: string;
	video_url: string;
	notes: string;
	reading_html: string;
	questions_json: string;
	passing_percent: number;
	completed: boolean;
	last_updated: string;
}

export interface OnlineCourseDetail {
	course: {
		id: string;
		title: string;
		short_description: string;
		long_description: string;
		thumbnail_url: string;
		state_license: string;
		price: number;
		class_type: string;
	};
	enrollment_id: string;
	slides: OnlineSlide[];
	progress: {
		completion_percent: number;
		completed: boolean;
		completed_slide_ids: string[];
		last_slide_id: string | null;
		updated_at: string;
	};
}

async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
	const response = await fetch(`${API_BASE}${path}`, {
		...init,
		credentials: 'include',
		headers: {
			'Content-Type': 'application/json',
			...(init?.headers ?? {})
		}
	});

	if (!response.ok) {
		const error = await response.json().catch(() => ({}));
		throw new Error(error.error || `Request failed: ${response.status}`);
	}

	return (await response.json()) as T;
}

export async function getOnlineCourses(): Promise<OnlineCourseSummary[]> {
	const data = await apiFetch<{ courses: OnlineCourseSummary[] }>('/backendapi/student/online-courses');
	return data.courses ?? [];
}

export async function getOnlineCourse(classId: string): Promise<OnlineCourseDetail> {
	return await apiFetch<OnlineCourseDetail>(`/backendapi/student/online-courses/${classId}`);
}

export async function updateOnlineProgress(
	classId: string,
	slideId: string,
	complete = true
): Promise<{ completion_percent: number; completed: boolean; completed_slide_ids: string[] }> {
	return await apiFetch(`/backendapi/student/online-courses/${classId}/progress`, {
		method: 'POST',
		body: JSON.stringify({ slide_id: slideId, complete })
	});
}

export function parseQuestions(raw: string): OnlineQuestion[] {
	if (!raw) return [];
	try {
		const parsed = JSON.parse(raw) as OnlineQuestion[];
		return Array.isArray(parsed) ? parsed : [];
	} catch {
		return [];
	}
}
