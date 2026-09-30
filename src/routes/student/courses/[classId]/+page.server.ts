import { error, redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { PUBLIC_BACKEND_API } from '$env/static/public';
import { AUTH_COOKIE_NAME } from '$lib/constants';
import type { OnlineCourseDetail } from '$lib/api/online-course';

const BACKEND_URL = (PUBLIC_BACKEND_API || 'http://127.0.0.1:3000').replace(/\/$/, '');

export const load: PageServerLoad = async ({ cookies, params, fetch }) => {
	const authToken = cookies.get(AUTH_COOKIE_NAME);
	if (!authToken) {
		throw redirect(302, '/auth/login');
	}

	const response = await fetch(`${BACKEND_URL}/backendapi/student/online-courses/${params.classId}`, {
		headers: {
			Cookie: `${AUTH_COOKIE_NAME}=${authToken}`,
			'Content-Type': 'application/json'
		}
	});

	if (response.status === 401) {
		throw redirect(302, '/auth/login');
	}

	if (response.status === 404) {
		error(404, 'Online course enrollment not found');
	}

	if (!response.ok) {
		error(502, 'Unable to load online course');
	}

	const courseData = (await response.json()) as OnlineCourseDetail;

	return {
		...courseData,
		title: `${courseData.course.title} - SAPS Online Course`
	};
};
