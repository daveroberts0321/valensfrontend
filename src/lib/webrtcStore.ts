import { writable } from 'svelte/store';

// Store for the current streaming session (id, role, etc.)
export const session = writable({
  sessionId: '',
  userId: '',
  role: '', // 'instructor' or 'student'
  connected: false,
  error: '',
});

// Store for the WebRTC connection state (for future expansion)
export const connection = writable({
  ws: null as WebSocket | null,
  peerConnection: null as RTCPeerConnection | null,
  stream: null as MediaStream | null,
});

// Store for remote video stream (for student view)
export const remoteStream = writable<MediaStream | null>(null);

// Store for local video stream (for instructor preview)
export const localStream = writable<MediaStream | null>(null); 