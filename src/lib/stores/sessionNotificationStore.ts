// sessionNotificationStore.ts: Svelte store for real-time session notifications
// Manages WebSocket connection to backend for live session updates

import { writable, derived, get } from 'svelte/store';
import { PUBLIC_BACKEND_API } from '$env/static/public';

// SessionNotification: Interface for session notification data from backend
export interface SessionNotification {
	type: 'session_live' | 'session_ended' | 'session_starting' | 'connected' | 'pong' | 'error' | 'debug_response';
	session_id?: string;
	session_title?: string;
	class_id?: string;
	class_title?: string;
	class_thumbnail?: string;
	playback_url?: string;
	status?: string;
	start_time?: string;
	timestamp: number;
	message?: string;
	error?: string;
	user_id?: string;
	enrollment_count?: number;
	connected_clients?: number;
	enrollments?: string[];
}

// DebugLog: Interface for debug log entries
export interface DebugLog {
	timestamp: Date;
	type: 'info' | 'error' | 'received' | 'sent';
	message: string;
}

// SessionNotificationState: Interface for notification store state
interface SessionNotificationState {
	connected: boolean;
	connecting: boolean;
	notifications: SessionNotification[];
	liveSessions: SessionNotification[];
	error: string | null;
	debugLogs: DebugLog[];
	lastConnectedUserId: string | null;
	wsUrl: string | null;
}

// createSessionNotificationStore: Factory function to create the notification store
// Provides WebSocket connection and notification management
function createSessionNotificationStore() {
	// Initial state: not connected, no notifications
	const { subscribe, set, update } = writable<SessionNotificationState>({
		connected: false,
		connecting: false,
		notifications: [],
		liveSessions: [],
		error: null,
		debugLogs: [],
		lastConnectedUserId: null,
		wsUrl: null
	});

	let ws: WebSocket | null = null;
	let reconnectTimer: ReturnType<typeof setTimeout> | null = null;
	let pingInterval: ReturnType<typeof setInterval> | null = null;
	let userId: string | null = null;

	// addDebugLog: Add a log entry to the debug logs
	const addDebugLog = (type: DebugLog['type'], message: string) => {
		const logEntry: DebugLog = {
			timestamp: new Date(),
			type,
			message
		};
		update((state) => ({
			...state,
			debugLogs: [logEntry, ...state.debugLogs].slice(0, 100) // Keep last 100 logs
		}));
	};

	// getWebSocketUrl: Convert HTTP URL to WebSocket URL
	const getWebSocketUrl = (userIdParam: string): string => {
		const backendUrl = PUBLIC_BACKEND_API || 'http://localhost:3000';
		const wsProtocol = backendUrl.startsWith('https') ? 'wss' : 'ws';
		const wsHost = backendUrl.replace(/^https?:\/\//, '');
		const url = `${wsProtocol}://${wsHost}/ws/session-notifications?user=${userIdParam}`;
		addDebugLog('info', `Generated WebSocket URL: ${url}`);
		addDebugLog('info', `Backend API: ${backendUrl}`);
		return url;
	};

	// connect: Establish WebSocket connection for session notifications
	// Requires authenticated user ID
	const connect = (userIdParam: string) => {
		addDebugLog('info', `=== CONNECT CALLED with userId: ${userIdParam} ===`);
		
		if (!userIdParam) {
			addDebugLog('error', 'Cannot connect: userIdParam is empty or undefined');
			update((state) => ({ ...state, error: 'User ID is required' }));
			return;
		}

		if (ws && ws.readyState === WebSocket.OPEN) {
			addDebugLog('info', 'Already connected, skipping');
			return;
		}
		
		if (ws && ws.readyState === WebSocket.CONNECTING) {
			addDebugLog('info', 'Connection already in progress, skipping');
			return;
		}

		userId = userIdParam;
		const wsUrl = getWebSocketUrl(userIdParam);
		
		update((state) => ({ 
			...state, 
			connecting: true, 
			lastConnectedUserId: userIdParam,
			wsUrl: wsUrl
		}));

		try {
			addDebugLog('info', `Creating WebSocket connection...`);
			ws = new WebSocket(wsUrl);
			addDebugLog('info', `WebSocket object created, readyState: ${ws.readyState}`);

			// Handle connection open
			ws.onopen = () => {
				addDebugLog('info', '=== WebSocket CONNECTED ===');
				update((state) => ({ ...state, connected: true, connecting: false, error: null }));

				// Start ping interval to keep connection alive
				if (pingInterval) clearInterval(pingInterval);
				pingInterval = setInterval(() => {
					if (ws && ws.readyState === WebSocket.OPEN) {
						addDebugLog('sent', 'Sending ping');
						ws.send(JSON.stringify({ type: 'ping' }));
					}
				}, 30000); // Ping every 30 seconds
				
				// Request debug info after connection
				setTimeout(() => {
					if (ws && ws.readyState === WebSocket.OPEN) {
						addDebugLog('sent', 'Requesting debug info');
						ws.send(JSON.stringify({ type: 'debug' }));
					}
				}, 1000);
			};

			// Handle incoming messages
			ws.onmessage = (event) => {
				try {
					const notification: SessionNotification = JSON.parse(event.data);
					addDebugLog('received', `Message type: ${notification.type}, data: ${JSON.stringify(notification).substring(0, 200)}`);

					// Handle error messages
					if (notification.type === 'error') {
						addDebugLog('error', `Server error: ${notification.error}`);
						update((state) => ({ ...state, error: notification.error || 'Unknown error' }));
						return;
					}

					// Handle debug response
					if (notification.type === 'debug_response') {
						addDebugLog('info', `Debug response - Enrollments: ${notification.enrollments?.length || 0}, Connected clients: ${notification.connected_clients}`);
						return;
					}

					// Handle connected confirmation
					if (notification.type === 'connected') {
						addDebugLog('info', `Connected confirmation - User: ${notification.user_id}, Enrollments: ${notification.enrollment_count}`);
						return;
					}

					// Handle pong
					if (notification.type === 'pong') {
						addDebugLog('received', 'Pong received');
						return;
					}

					if (notification.type === 'session_live') {
						addDebugLog('info', `=== SESSION LIVE: ${notification.class_title} ===`);
						// Add to live sessions and notifications
						update((state) => {
							// Check if session already in live sessions
							const existingIndex = state.liveSessions.findIndex(
								(s) => s.session_id === notification.session_id
							);
							const newLiveSessions =
								existingIndex >= 0
									? state.liveSessions
									: [...state.liveSessions, notification];

							return {
								...state,
								notifications: [notification, ...state.notifications].slice(0, 50), // Keep last 50
								liveSessions: newLiveSessions
							};
						});
					} else if (notification.type === 'session_ended') {
						addDebugLog('info', `=== SESSION ENDED: ${notification.class_title} ===`);
						// Remove from live sessions, add to notifications
						update((state) => ({
							...state,
							notifications: [notification, ...state.notifications].slice(0, 50),
							liveSessions: state.liveSessions.filter(
								(s) => s.session_id !== notification.session_id
							)
						}));
					}
				} catch (err) {
					addDebugLog('error', `Error parsing message: ${err}, raw data: ${event.data}`);
				}
			};

			// Handle connection close
			ws.onclose = (event) => {
				addDebugLog('info', `WebSocket closed - code: ${event.code}, reason: ${event.reason}, wasClean: ${event.wasClean}`);
				update((state) => ({ ...state, connected: false, connecting: false }));

				if (pingInterval) {
					clearInterval(pingInterval);
					pingInterval = null;
				}

				// Attempt reconnection after 5 seconds if not intentionally closed
				if (event.code !== 1000 && userId) {
					addDebugLog('info', 'Will attempt reconnection in 5 seconds...');
					reconnectTimer = setTimeout(() => {
						addDebugLog('info', 'Attempting reconnection...');
						connect(userId!);
					}, 5000);
				}
			};

			// Handle connection errors
			ws.onerror = (error) => {
				addDebugLog('error', `WebSocket error: ${JSON.stringify(error)}`);
				update((state) => ({ ...state, error: 'Connection error', connected: false, connecting: false }));
			};
		} catch (err) {
			addDebugLog('error', `Failed to create WebSocket: ${err}`);
			update((state) => ({ ...state, error: 'Failed to connect', connected: false, connecting: false }));
		}
	};

	// disconnect: Close WebSocket connection
	const disconnect = () => {
		addDebugLog('info', 'Disconnect called');
		userId = null;

		if (reconnectTimer) {
			clearTimeout(reconnectTimer);
			reconnectTimer = null;
		}

		if (pingInterval) {
			clearInterval(pingInterval);
			pingInterval = null;
		}

		if (ws) {
			addDebugLog('info', 'Closing WebSocket connection');
			ws.close(1000, 'User disconnected');
			ws = null;
		}

		set({
			connected: false,
			connecting: false,
			notifications: [],
			liveSessions: [],
			error: null,
			debugLogs: [],
			lastConnectedUserId: null,
			wsUrl: null
		});
	};

	// refresh: Request fresh session data from server
	const refresh = () => {
		if (ws && ws.readyState === WebSocket.OPEN) {
			addDebugLog('sent', 'Sending refresh request');
			ws.send(JSON.stringify({ type: 'refresh' }));
		} else {
			addDebugLog('error', `Cannot refresh - WebSocket not open (readyState: ${ws?.readyState})`);
		}
	};
	
	// requestDebug: Request debug info from server
	const requestDebug = () => {
		if (ws && ws.readyState === WebSocket.OPEN) {
			addDebugLog('sent', 'Sending debug request');
			ws.send(JSON.stringify({ type: 'debug' }));
		} else {
			addDebugLog('error', `Cannot request debug - WebSocket not open (readyState: ${ws?.readyState})`);
		}
	};
	
	// getDebugState: Get current state for debugging
	const getDebugState = () => {
		return get({ subscribe });
	};

	// clearNotification: Remove a notification from the list
	const clearNotification = (sessionId: string) => {
		update((state) => ({
			...state,
			notifications: state.notifications.filter((n) => n.session_id !== sessionId)
		}));
	};

	// clearAllNotifications: Clear all notifications
	const clearAllNotifications = () => {
		update((state) => ({
			...state,
			notifications: []
		}));
	};

	return {
		subscribe,
		connect,
		disconnect,
		refresh,
		clearNotification,
		clearAllNotifications,
		requestDebug,
		getDebugState
	};
}

// Export singleton session notification store instance
export const sessionNotificationStore = createSessionNotificationStore();

// Derived store: hasLiveSessions - true if there are any live sessions
export const hasLiveSessions = derived(
	sessionNotificationStore,
	($store) => $store.liveSessions.length > 0
);

// Derived store: liveSessionCount - number of live sessions
export const liveSessionCount = derived(
	sessionNotificationStore,
	($store) => $store.liveSessions.length
);

// Derived store: unreadNotificationCount - number of unread notifications
export const unreadNotificationCount = derived(
	sessionNotificationStore,
	($store) => $store.notifications.filter((n) => n.type === 'session_live').length
);
