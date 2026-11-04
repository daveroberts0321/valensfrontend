import { writable } from 'svelte/store';

type DataLayerPayload = Record<string, unknown>;

export type MarketingEvent = {
	id: number;
	name: string;
	time: string;
	path: string;
	payload: string;
};

type ViewerState = {
	enabled: boolean;
	open: boolean;
	entries: MarketingEvent[];
};

const SESSION_KEY = 'marketing-viewer-enabled';
const MAX_EVENTS = 100;
const allowedEmail = /^[^\s@]+@transparentdigitalservices\.com$/i;

export const marketingViewer = writable<ViewerState>({ enabled: false, open: false, entries: [] });

let nextId = 0;
let observedLayer: DataLayerPayload[] | undefined;
let originalPush: typeof Array.prototype.push | undefined;

export function isMarketingEmail(email: string): boolean {
	return allowedEmail.test(email.trim());
}

function record(payload: unknown) {
	if (!payload || typeof payload !== 'object') return;
	const value = payload as DataLayerPayload;
	let serialized: string;
	try {
		serialized = JSON.stringify(value, null, 2) ?? String(value);
	} catch {
		serialized = '[Payload could not be serialized]';
	}
	const entry: MarketingEvent = {
		id: ++nextId,
		name:
			typeof value.event === 'string'
				? value.event
				: value.ecommerce === null
					? 'ecommerce reset'
					: 'dataLayer update',
		time: new Date().toLocaleTimeString(),
		path: window.location.pathname,
		payload: serialized
	};
	marketingViewer.update((state) => ({
		...state,
		entries: [entry, ...state.entries].slice(0, MAX_EVENTS)
	}));
}

function observeLayer() {
	if (typeof window === 'undefined') return;
	const layer = (window.dataLayer ??= []);
	if (observedLayer === layer) return;
	if (observedLayer && originalPush) observedLayer.push = originalPush;
	observedLayer = layer;
	originalPush = layer.push;
	for (const payload of layer) record(payload);
	layer.push = function (...payloads: DataLayerPayload[]) {
		const length = originalPush!.apply(this, payloads);
		for (const payload of payloads) record(payload);
		return length;
	};
}

export function restoreMarketingViewer() {
	if (typeof window === 'undefined') return;
	try {
		if (window.sessionStorage.getItem(SESSION_KEY) !== '1') return;
		marketingViewer.update((state) => ({ ...state, enabled: true, open: true }));
		observeLayer();
	} catch {
		// Session storage may be blocked; the email form can still enable this tab.
	}
}

export function enableMarketingViewer(email: string): boolean {
	if (!isMarketingEmail(email)) return false;
	try {
		window.sessionStorage.setItem(SESSION_KEY, '1');
	} catch {
		// The viewer remains available until the page reloads.
	}
	marketingViewer.update((state) => ({ ...state, enabled: true, open: true }));
	observeLayer();
	return true;
}

export function setMarketingViewerOpen(open: boolean) {
	marketingViewer.update((state) => ({ ...state, open }));
}

export function clearMarketingEvents() {
	marketingViewer.update((state) => ({ ...state, entries: [] }));
}

export function disableMarketingViewer() {
	try {
		window.sessionStorage.removeItem(SESSION_KEY);
	} catch {
		// Ignore blocked storage.
	}
	if (observedLayer && originalPush) observedLayer.push = originalPush;
	observedLayer = undefined;
	originalPush = undefined;
	marketingViewer.set({ enabled: false, open: false, entries: [] });
}
