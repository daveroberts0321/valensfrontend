// ClassroomChatToken: Proxies IVS Chat token requests to the backend using the student's httpOnly auth cookie
import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { PUBLIC_BACKEND_API } from '$env/static/public';
import { AUTH_COOKIE_NAME } from '$lib/constants';

const BACKEND_URL = PUBLIC_BACKEND_API || 'http://127.0.0.1:3000';

// GET: Returns { token, tokenExpirationTime, sessionExpirationTime } for the chat SDK tokenProvider
export const GET: RequestHandler = async ({ params, cookies, fetch }) => {
    // Use the student login cookie, falling back to the magic-link streaming token
    const authToken = cookies.get(AUTH_COOKIE_NAME) || cookies.get('auth_token');
    if (!authToken) {
        return json({ error: 'authentication required' }, { status: 401 });
    }

    // Ask the backend for a token scoped to this session's chat room
    const response = await fetch(`${BACKEND_URL}/api/streaming/chat-token/${params.sessionId}`, {
        headers: { Authorization: `Bearer ${authToken}` }
    });
    const body = await response.json().catch(() => ({ error: 'invalid backend response' }));
    return json(body, { status: response.status });
};
