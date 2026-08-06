import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { PUBLIC_BACKEND_API } from '$env/static/public';
import type { Course } from '$lib/api/course';

const API_BASE_URL = (PUBLIC_BACKEND_API || 'http://localhost:3000').replace(/\/$/, '');

interface CoursesResponse {
	classes: Course[];
	count: number;
}

export const load: PageServerLoad = async ({ fetch }) => {
	const response = await fetch(`${API_BASE_URL}/sapsapi/classes`);

	if (!response.ok || !response.headers.get('content-type')?.includes('application/json')) {
		console.error('Failed to load single page course list:', response.statusText);
		error(502, 'Unable to load courses');
	}

	const coursesData = (await response.json()) as CoursesResponse;

	// Normalize null schedules from backend so the page never crashes on missing arrays
	const courses = (coursesData.classes ?? []).map((course) => ({
		...course,
		class_schedules: course.class_schedules ?? []
	}));

	return {
		courses
	};
};
