import { PUBLIC_BACKEND_API } from '$env/static/public';

const API_BASE = (PUBLIC_BACKEND_API || 'http://localhost:3000').replace(/\/$/, '');

export interface MarketingEmailSignupResult {
	success: boolean;
	message: string;
}

export async function signupForMarketingEmail(
	email: string,
	name = ''
): Promise<MarketingEmailSignupResult> {
	const response = await fetch(`${API_BASE}/api/v1/marketing-email/signup`, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json'
		},
		body: JSON.stringify({ email, name })
	});

	const data = await response.json().catch(() => ({}));
	if (!response.ok) {
		throw new Error(data.error || 'Unable to sign up for email updates.');
	}

	return {
		success: Boolean(data.success),
		message: data.message || 'You are signed up for SAPS email updates.'
	};
}
