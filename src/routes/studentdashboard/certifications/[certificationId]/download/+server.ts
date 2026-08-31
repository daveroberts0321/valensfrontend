import { error, redirect, type RequestHandler } from '@sveltejs/kit';
import { PUBLIC_BACKEND_API } from '$env/static/public';
import { AUTH_COOKIE_NAME } from '$lib/constants';

const BACKEND_URL = PUBLIC_BACKEND_API || 'http://127.0.0.1:3000';

export const GET: RequestHandler = async ({ params, url, cookies, fetch }) => {
	const authToken = cookies.get(AUTH_COOKIE_NAME);
	if (!authToken) {
		throw redirect(302, '/auth/login');
	}

	const source = url.searchParams.get('source');
	const backendUrl = new URL(
		`${BACKEND_URL}/backendapi/student/certifications/${params.certificationId}/download`
	);
	if (source) {
		backendUrl.searchParams.set('source', source);
	}

	const response = await fetch(backendUrl.toString(), {
		headers: {
			Cookie: `${AUTH_COOKIE_NAME}=${authToken}`,
			Authorization: `Bearer ${authToken}`
		},
		redirect: 'follow'
	});

	if (!response.ok) {
		throw error(response.status, 'Unable to download certificate');
	}

	return new Response(await response.arrayBuffer(), {
		headers: {
			'Content-Type': response.headers.get('Content-Type') || 'application/pdf',
			'Content-Disposition':
				response.headers.get('Content-Disposition') || 'attachment; filename="saps-certificate.pdf"'
		}
	});
};
