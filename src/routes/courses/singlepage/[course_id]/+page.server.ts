import { error, fail, redirect } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { PUBLIC_BACKEND_API } from '$env/static/public';
import { env as publicEnv } from '$env/dynamic/public';
import type { Course } from '$lib/api/course';

const API_BASE_URL = (PUBLIC_BACKEND_API || 'http://localhost:3000').replace(/\/$/, '');

// Prefer Cloudflare runtime vars (Variables & Secrets); fall back to build-time .env
function resolveFortisEnv(platform?: App.Platform) {
	return platform?.env?.PUBLIC_FORTIS_ENV || publicEnv.PUBLIC_FORTIS_ENV || 'sandbox';
}

interface CoursesResponse {
	classes: Course[];
	count: number;
}

export const load: PageServerLoad = async ({ fetch, params, url, platform }) => {
	const courseId = params.course_id;

	const courseResponse = await fetch(`${API_BASE_URL}/sapsapi/classes`);

	if (!courseResponse.ok || !courseResponse.headers.get('content-type')?.includes('application/json')) {
		console.error('Failed to load single page course list:', courseResponse.statusText);
		error(502, 'Unable to load course');
	}

	const coursesData = (await courseResponse.json()) as CoursesResponse;
	const course = coursesData.classes.find((item) => item.id === courseId);

	if (!course) {
		error(404, 'Course not found');
	}

	// The Fortis client token is created in the browser once the taxed total is known
	return {
		course,
		canonicalUrl: url.href,
		props: {
			fortisEnv: resolveFortisEnv(platform)
		}
	};
};

export const actions: Actions = {
	default: async ({ request, fetch, params }) => {
		const formData = await request.formData();

		const studentInfo = {
			firstName: formData.get('firstName') as string,
			lastName: formData.get('lastName') as string,
			email: formData.get('email') as string,
			phone: formData.get('phone') as string,
			address: formData.get('address') as string,
			city: formData.get('city') as string,
			state: formData.get('state') as string,
			zipCode: formData.get('zipCode') as string,
			driversLicenseNumber: formData.get('driversLicenseNumber') as string,
			driversLicenseState: formData.get('driversLicenseState') as string,
			driversLicenseExp: formData.get('driversLicenseExp') as string
		};

		const ticketId = formData.get('ticketId') as string;
		const transactionData = formData.get('transactionData') as string;
		const cartItems = formData.get('cartItems') as string;
		const totalAmount = formData.get('totalAmount') as string;

		if (
			!studentInfo.firstName ||
			!studentInfo.lastName ||
			!studentInfo.email ||
			!studentInfo.phone ||
			!studentInfo.address ||
			!studentInfo.city ||
			!studentInfo.state ||
			!studentInfo.zipCode ||
			!studentInfo.driversLicenseNumber ||
			!studentInfo.driversLicenseState ||
			!studentInfo.driversLicenseExp ||
			!ticketId ||
			!transactionData
		) {
			return fail(400, {
				error: 'Missing required fields',
				...studentInfo
			});
		}

		let parsedCartItems;
		try {
			parsedCartItems = JSON.parse(cartItems);
		} catch {
			return fail(400, {
				error: 'Invalid cart data',
				...studentInfo
			});
		}

		if (!parsedCartItems || parsedCartItems.length !== 1) {
			return fail(400, {
				error: 'Single page checkout requires exactly one course',
				...studentInfo
			});
		}

		if (parsedCartItems[0]?.id !== params.course_id) {
			return fail(400, {
				error: 'Course checkout data does not match this page',
				...studentInfo
			});
		}

		try {
			const response = await fetch(`${API_BASE_URL}/api/v1/enrollment/process`, {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json'
				},
				body: JSON.stringify({
					studentInfo,
					ticketId,
					transactionData: JSON.parse(transactionData),
					cartItems: parsedCartItems,
					totalAmount: parseFloat(totalAmount)
				})
			});

			if (!response.ok) {
				const errorData = await response.json();
				console.error('Backend enrollment failed:', errorData);
				return fail(response.status, {
					error: errorData.error || 'Enrollment processing failed. Please contact support.',
					...studentInfo
				});
			}

			const result = await response.json();
			throw redirect(303, `/enrollment/confirmation?orderNumber=${result.orderNumber}`);
		} catch (err: unknown) {
			if (
				err &&
				typeof err === 'object' &&
				'status' in err &&
				'location' in err &&
				((err as { status: number }).status === 303 ||
					(err as { status: number }).status === 302 ||
					(err as { status: number }).status === 301)
			) {
				throw err;
			}

			console.error('Error processing single page enrollment:', err);
			return fail(500, {
				error: 'An unexpected error occurred. Please try again or contact support.',
				...studentInfo
			});
		}
	}
};
