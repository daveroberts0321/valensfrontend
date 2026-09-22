// StreamingAPI: Client-side API functions for streaming backend communication
import { browser } from '$app/environment';

// StreamingAPI: Backend API configuration
const BACKEND_URL = browser ? (import.meta.env.VITE_BACKEND_URL || 'http://localhost:8080') : '';

// StreamingAPI: API response types
export interface StreamingSession {
  id: string;
  title: string;
  class_name: string;
  instructor: string;
  status: string;
  playback_url: string;
}

export interface StreamingLoginResponse {
  message: string;
  session: StreamingSession;
  session_token: string;
  user: {
    id: string;
    email: string;
    name: string;
  };
}

export interface StreamingSessionData {
  session: StreamingSession;
  chat: {
    region: string;
    token: string;
    endpoint: string;
    room_id: string;
  };
}

export interface Slide {
  id: string;
  slide_number: number;
  image_url: string;
  mobile_image_url?: string;
  notes: string;
}

export interface SlideSession {
  current_slide: number;
  total_slides: number;
  last_updated: string;
}

export interface StreamingSlidesResponse {
  current_slide: number;
  total_slides: number;
  slides: Slide[];
  last_updated: string;
}

// StreamingAPI: Error handling
export class StreamingAPIError extends Error {
  constructor(
    message: string,
    public status: number,
    public response?: any
  ) {
    super(message);
    this.name = 'StreamingAPIError';
  }
}

// StreamingAPI: Generic API request function
async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  if (!browser) {
    throw new StreamingAPIError('API calls can only be made in the browser', 0);
  }

  const url = `${BACKEND_URL}${endpoint}`;
  
  const defaultOptions: RequestInit = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers
    },
    ...options
  };

  try {
    const response = await fetch(url, defaultOptions);
    
    if (!response.ok) {
      let errorData;
      try {
        errorData = await response.json();
      } catch {
        errorData = { error: `HTTP ${response.status}` };
      }
      
      throw new StreamingAPIError(
        errorData.error || `Request failed with status ${response.status}`,
        response.status,
        errorData
      );
    }

    return await response.json();
  } catch (error) {
    if (error instanceof StreamingAPIError) {
      throw error;
    }
    
    throw new StreamingAPIError(
      `Network error: ${error instanceof Error ? error.message : 'Unknown error'}`,
      0
    );
  }
}

// StreamingAPI: Student login for streaming
export async function loginToStreaming(
  email: string,
  studentPw: string,
  sessionId: string
): Promise<StreamingLoginResponse> {
  return apiRequest<StreamingLoginResponse>('/api/streaming/login', {
    method: 'POST',
    body: JSON.stringify({
      email: email.trim(),
      student_pw: studentPw.trim(),
      session_id: sessionId.trim()
    })
  });
}

// StreamingAPI: Get session data (authenticated)
export async function getStreamingSession(
  sessionId: string,
  authToken: string
): Promise<StreamingSessionData> {
  return apiRequest<StreamingSessionData>(`/api/streaming/session/${sessionId}`, {
    headers: {
      'Authorization': `Bearer ${authToken}`
    }
  });
}

// StreamingAPI: Get session data (development mode)
export async function getStreamingSessionDev(sessionId: string): Promise<any> {
  return apiRequest<any>(`/api/streaming/dev/${sessionId}`);
}

// StreamingAPI: Get slides for session
export async function getStreamingSlides(
  sessionId: string,
  authToken?: string
): Promise<StreamingSlidesResponse> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json'
  };
  
  if (authToken) {
    headers['Authorization'] = `Bearer ${authToken}`;
  }

  return apiRequest<StreamingSlidesResponse>(`/api/streaming/slides/${sessionId}`, {
    headers
  });
}

// StreamingAPI: Validate session ID format
export function validateSessionId(sessionId: string): boolean {
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  return uuidRegex.test(sessionId);
}

// StreamingAPI: Get auth token from cookies
export function getAuthToken(): string | null {
  if (!browser) return null;
  
  const cookies = document.cookie.split(';');
  const authCookie = cookies.find(cookie => 
    cookie.trim().startsWith('auth_token=')
  );
  
  return authCookie ? authCookie.split('=')[1] : null;
}

// StreamingAPI: Set auth token in cookies
export function setAuthToken(token: string, maxAge: number = 4 * 60 * 60): void {
  if (!browser) return;
  
  document.cookie = `auth_token=${token}; path=/; max-age=${maxAge}; samesite=lax`;
}

// StreamingAPI: Clear auth token
export function clearAuthToken(): void {
  if (!browser) return;
  
  document.cookie = 'auth_token=; path=/; max-age=0';
}

// StreamingAPI: Check if user is authenticated
export function isAuthenticated(): boolean {
  return getAuthToken() !== null;
}
