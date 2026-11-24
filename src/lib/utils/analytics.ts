/**
 * Stape / Shopify-compatible dataLayer helpers for the provider GTM container.
 * Payload shapes follow https://stape.io/helpdesk/documentation/shopify-app-datalayer
 * Pushes to window.dataLayer only — never injects gtag.js / GA4 measurement IDs.
 * Optional first-party POST supports the admin summary when GA Data API is unavailable.
 */
import { get } from 'svelte/store';
import { PUBLIC_BACKEND_API } from '$env/static/public';
import type { Course } from '$lib/api/course';
import { cartItems } from '$lib/stores/cartStore';
import type { CartItem } from '$lib/types/cart';

type DataLayerEvent = Record<string, unknown>;

declare global {
	interface Window {
		dataLayer?: DataLayerEvent[];
	}
}

const API_BASE = (PUBLIC_BACKEND_API || 'http://localhost:3000').replace(/\/$/, '');
const CURRENCY = 'USD';
const BRAND = 'TNSAPS';
const CART_ID_KEY = 'stape_cart_id';
const CLIENT_ID_KEY = 'stape_client_id';
const COURSES_COLLECTION_ID = 'courses';

/** User fields available for Stape user_data enrichment */
export type StapeUserData = {
	id?: string;
	email?: string;
	username?: string;
	first_name?: string;
	last_name?: string;
	phone?: string;
	city?: string;
	region?: string;
	zip?: string;
	country?: string;
	street?: string;
};

/**
 * CheckoutCommerce
 * Coupon and tax figures for checkout and purchase events.
 * total is the amount charged: list subtotal, minus the pretax coupon, plus sales tax.
 */
export type CheckoutCommerce = {
	coupon?: string;
	discountAmount?: number;
	tax?: number;
	subtotal?: number;
	total?: number;
	lineDiscounts?: number[];
};

/** roundMoney: dollars to cents */
function roundMoney(amount: number): number {
	return Math.round((Number(amount) || 0) * 100) / 100;
}

/** listSubtotal: pretax list price of the cart lines, before any coupon */
function listSubtotal(items: CartItem[]): number {
	return roundMoney(items.reduce((sum, item) => sum + (item.totalPrice ?? item.price), 0));
}

/**
 * checkoutTotals
 * Resolves list subtotal, coupon discount, sales tax, and the amount charged.
 */
function checkoutTotals(items: CartItem[], commerce?: CheckoutCommerce) {
	// Step 1: list price comes from the cart when the caller does not pass a subtotal
	const subtotal = roundMoney(commerce?.subtotal ?? listSubtotal(items));
	// Step 2: discount and tax stay 0 until a coupon or billing address exists
	const discountAmount = roundMoney(commerce?.discountAmount ?? 0);
	const tax = roundMoney(commerce?.tax ?? 0);
	// Step 3: charged total prefers the Fortis amount, otherwise subtotal - discount + tax
	const total = roundMoney(commerce?.total ?? subtotal - discountAmount + tax);
	// The code is the text the customer entered. A percent rate is not a coupon.
	const code = String(commerce?.coupon ?? '').trim();
	return {
		subtotal,
		discountAmount,
		tax,
		total,
		pretax: roundMoney(subtotal - discountAmount),
		code
	};
}

/** discountFields: coupon code as text, plus the pretax discount amount as a number */
function discountFields(totals: ReturnType<typeof checkoutTotals>): DataLayerEvent {
	const fields: DataLayerEvent = {
		discount: totals.discountAmount,
		discount_amount: totals.discountAmount
	};
	// Omit the key when no code was used so a rate cannot be reported as the coupon
	if (totals.code) fields.coupon = totals.code;
	return fields;
}

/** pushDataLayer: feed custom events to the provider GTM container */
function pushDataLayer(payload: DataLayerEvent) {
	if (typeof window === 'undefined') return;
	window.dataLayer = window.dataLayer || [];
	// GTM merges ecommerce.items by position, so wipe the previous object before each ecommerce event
	if ('ecommerce' in payload) {
		window.dataLayer.push({ ecommerce: null });
	}
	window.dataLayer.push(payload);
}

/** sendToBackend: first-party admin summary (not Google tag injection) */
function sendToBackend(event: string, courseId: string, pagePath?: string) {
	if (typeof window === 'undefined') return;
	fetch(`${API_BASE}/api/v1/analytics/events`, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify({
			event,
			courseId,
			pagePath: pagePath ?? window.location.pathname
		}),
		keepalive: true
	}).catch(() => {});
}

/** getCookie: read a single document cookie value */
function getCookie(name: string): string | undefined {
	if (typeof document === 'undefined') return undefined;
	const match = document.cookie
		.split(';')
		.map((part) => part.trim())
		.find((part) => part.startsWith(`${name}=`));
	if (!match) return undefined;
	return decodeURIComponent(match.slice(name.length + 1));
}

/** ensureId: persist a random id in localStorage for cart / client identity */
function ensureId(storageKey: string): string {
	if (typeof window === 'undefined') return '';
	try {
		const existing = window.localStorage.getItem(storageKey);
		if (existing) return existing;
		const id = crypto.randomUUID();
		window.localStorage.setItem(storageKey, id);
		return id;
	} catch {
		return crypto.randomUUID();
	}
}

/** absoluteUrl: make thumbnail / relative paths absolute for ad platforms */
function absoluteUrl(url: string | undefined | null): string | undefined {
	if (!url) return undefined;
	if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('//')) return url;
	if (typeof window === 'undefined') return url;
	return `${window.location.origin}${url.startsWith('/') ? '' : '/'}${url}`;
}

/** coursePath: stable product path for a course */
function coursePath(courseId: string): string {
	return `/courses/${courseId}`;
}

/** buildUserData: Stape user_data block (logged-in / checkout / anonymous) */
function buildUserData(user?: StapeUserData | null): DataLayerEvent {
	return {
		first_name: user?.first_name || undefined,
		last_name: user?.last_name || undefined,
		email: user?.email || undefined,
		phone: user?.phone || undefined,
		customer_id: user?.id || undefined,
		city: user?.city || undefined,
		region: user?.region || undefined,
		zip: user?.zip || undefined,
		country: user?.country || 'US',
		street: user?.street || undefined,
		// Stape Shopify field name; filled from Stape cookie or first-party fallback
		shopify_client_id: getCookie('stapeUserId') || ensureId(CLIENT_ID_KEY)
	};
}

/** cartLineFromItem: one cart_state.lines entry */
function cartLineFromItem(item: CartItem) {
	return {
		item_variant: item.selectedSchedule?.id || item.course.id,
		item_id: item.course.id,
		item_sku: null,
		item_name: item.course.title,
		quantity: item.quantity || 1,
		line_total_price: item.totalPrice ?? item.price,
		price: item.price
	};
}

/** buildCartState: current cart snapshot in Stape cart_state shape */
function buildCartState(items?: CartItem[]) {
	const linesSource = items ?? get(cartItems);
	const lines = linesSource.map(cartLineFromItem);
	const cart_quantity = lines.reduce((sum, line) => sum + (line.quantity || 0), 0);
	const cart_value = lines.reduce((sum, line) => sum + (Number(line.line_total_price) || 0), 0);
	return {
		cart_id: ensureId(CART_ID_KEY),
		cart_quantity,
		cart_value,
		currency: CURRENCY,
		lines
	};
}

/** ecommerceItemFromCourse: one ecommerce.items entry for a course */
function ecommerceItemFromCourse(
	course: Pick<Course, 'id' | 'title' | 'price'> &
		Partial<Pick<Course, 'thumbnail_url' | 'state_license' | 'class_type'>>,
	opts?: { index?: number; quantity?: number | string; variantId?: string; variantName?: string }
) {
	const item: DataLayerEvent = {
		imageURL: absoluteUrl(course.thumbnail_url),
		item_brand: BRAND,
		item_category: course.state_license || course.class_type || 'Courses',
		item_id: course.id,
		item_name: course.title,
		item_sku: null,
		item_url: coursePath(course.id),
		item_variant: opts?.variantId || course.id,
		price: course.price ?? 0,
		variant_name: opts?.variantName || course.class_type || 'Default Title'
	};
	if (opts?.index != null) item.index = opts.index;
	if (opts?.quantity != null) item.quantity = opts.quantity;
	return item;
}

/** ecommerceItemFromCartItem: ecommerce item from an in-cart line */
function ecommerceItemFromCartItem(
	item: CartItem,
	index?: number,
	discountAmount?: number,
	couponCode?: string
) {
	const quantity = item.quantity || 1;
	const entry = ecommerceItemFromCourse(item.course, {
		index,
		quantity,
		variantId: item.selectedSchedule?.id || item.course.id,
		variantName: item.selectedSchedule
			? `Session ${item.selectedSchedule.start_date}`
			: item.course.class_type || 'Default Title'
	});
	// Checkout lines report the unit price after the coupon, and keep discount as the dollars removed
	if (discountAmount != null) {
		const list = Number(item.price ?? item.course.price ?? 0);
		const lineDiscount = roundMoney(discountAmount);
		entry.discount = lineDiscount;
		entry.price = roundMoney(Math.max(0, list * quantity - lineDiscount) / quantity);
		if (couponCode && lineDiscount > 0) entry.coupon = couponCode;
	}
	return entry;
}

/** checkoutLineItems: cart lines priced after the coupon, with the code on each discounted line */
function checkoutLineItems(items: CartItem[], lineDiscounts?: number[], couponCode?: string) {
	return items.map((item, index) =>
		ecommerceItemFromCartItem(item, index + 1, lineDiscounts?.[index] ?? 0, couponCode)
	);
}

/** actualUrl: current page URL for Stape actual_url */
function actualUrl(): string {
	if (typeof window === 'undefined') return '';
	return window.location.href;
}

/** trackViewCollection: courses catalog loaded — view_collection_stape */
export function trackViewCollection(
	courses: Array<
		Pick<Course, 'id' | 'title' | 'price'> &
			Partial<Pick<Course, 'thumbnail_url' | 'state_license' | 'class_type'>>
	>,
	user?: StapeUserData | null
) {
	pushDataLayer({
		event: 'view_collection_stape',
		ecomm_pagetype: 'category',
		actual_url: actualUrl(),
		ecommerce: {
			collection_id: COURSES_COLLECTION_ID,
			item_list_id: COURSES_COLLECTION_ID,
			currency: CURRENCY,
			item_list_name: 'Courses',
			items: courses.map((course, index) =>
				ecommerceItemFromCourse(course, { index: index + 1 })
			)
		},
		user_data: buildUserData(user),
		cart_state: buildCartState()
	});
}

/** trackSelectItem: user clicked a course from the catalog — select_item_stape */
export function trackSelectItem(
	course: Pick<Course, 'id' | 'title' | 'price'> &
		Partial<Pick<Course, 'thumbnail_url' | 'state_license' | 'class_type'>>,
	opts?: { index?: number; user?: StapeUserData | null }
) {
	pushDataLayer({
		event: 'select_item_stape',
		ecomm_pagetype: 'category',
		actual_url: actualUrl(),
		ecommerce: {
			collection_id: COURSES_COLLECTION_ID,
			item_list_id: COURSES_COLLECTION_ID,
			currency: CURRENCY,
			item_list_name: 'Courses',
			items: [
				ecommerceItemFromCourse(course, {
					index: opts?.index ?? 1,
					variantId: course.id
				})
			]
		},
		user_data: buildUserData(opts?.user),
		cart_state: buildCartState()
	});
	sendToBackend('select_item', course.id);
}

/**
 * trackCoursePageView: course detail opened.
 * Fires page_view_stape + view_item_stape to match Stape Shopify view layers.
 */
export function trackCoursePageView(
	course: Pick<Course, 'id' | 'title' | 'price'> &
		Partial<Pick<Course, 'thumbnail_url' | 'state_license' | 'class_type'>>,
	user?: StapeUserData | null
) {
	const cart_state = buildCartState();
	const user_data = buildUserData(user);
	const url = actualUrl();
	const price = course.price ?? 0;

	pushDataLayer({
		event: 'page_view_stape',
		ecomm_pagetype: 'product',
		actual_url: url,
		user_data,
		cart_state
	});

	pushDataLayer({
		event: 'view_item_stape',
		ecomm_pagetype: 'product',
		actual_url: url,
		ecommerce: {
			currency: CURRENCY,
			value: String(price),
			items: [ecommerceItemFromCourse(course, { quantity: '1' })]
		},
		user_data,
		cart_state
	});

	sendToBackend('page_view', course.id);
}

/**
 * trackCourseInterest / trackAddToCart: add-to-cart for provider GTM.
 * Kept as trackCourseInterest alias for existing call sites.
 */
export function trackAddToCart(
	course: Pick<Course, 'id' | 'title' | 'price'> &
		Partial<Pick<Course, 'thumbnail_url' | 'state_license' | 'class_type'>>,
	opts?: { variantId?: string; user?: StapeUserData | null; cartItemsSnapshot?: CartItem[] }
) {
	const price = course.price ?? 0;
	const cart_state = buildCartState(opts?.cartItemsSnapshot);

	pushDataLayer({
		event: 'add_to_cart_stape',
		ecomm_pagetype: 'product',
		actual_url: actualUrl(),
		ecommerce: {
			currency: CURRENCY,
			value: String(price),
			items: [
				ecommerceItemFromCourse(course, {
					quantity: '1',
					variantId: opts?.variantId || course.id
				})
			]
		},
		user_data: buildUserData(opts?.user),
		cart_state
	});

	sendToBackend('course_interest', course.id);
}

/** Alias used by course pages before rename */
export const trackCourseInterest = trackAddToCart;

/** trackBeginCheckout: checkout page opened — begin_checkout_stape */
export function trackBeginCheckout(opts?: {
	user?: StapeUserData | null;
	checkoutToken?: string;
	items?: CartItem[];
	commerce?: CheckoutCommerce;
}) {
	const items = opts?.items ?? get(cartItems);
	if (!items.length) return;

	// Totals are the list price until billing and a coupon are known
	const totals = checkoutTotals(items, opts?.commerce);

	pushDataLayer({
		event: 'begin_checkout_stape',
		ecomm_pagetype: 'basket',
		actual_url: actualUrl(),
		checkout_token: opts?.checkoutToken || ensureId(CART_ID_KEY),
		market_handle: 'us',
		ecommerce: {
			cart_total: String(totals.total),
			value: String(totals.total),
			currency: CURRENCY,
			cart_quantity: items.length,
			sub_total: totals.pretax,
			tax: totals.tax,
			...discountFields(totals),
			items: checkoutLineItems(items, opts?.commerce?.lineDiscounts, totals.code)
		},
		user_data: buildUserData(opts?.user),
		cart_state: buildCartState(items)
	});
}

/** trackAddContactInfo: student details captured — add_contact_info_stape */
export function trackAddContactInfo(opts: {
	user: StapeUserData;
	checkoutToken?: string;
	items?: CartItem[];
	commerce?: CheckoutCommerce;
}) {
	const items = opts.items ?? get(cartItems);
	const totals = checkoutTotals(items, opts.commerce);

	pushDataLayer({
		event: 'add_contact_info_stape',
		ecomm_pagetype: 'basket',
		actual_url: actualUrl(),
		checkout_token: opts.checkoutToken || ensureId(CART_ID_KEY),
		market_handle: 'us',
		ecommerce: {
			cart_total: String(totals.total),
			value: String(totals.total),
			currency: CURRENCY,
			cart_quantity: items.length,
			sub_total: totals.pretax,
			tax: totals.tax,
			...discountFields(totals),
			items: checkoutLineItems(items, opts.commerce?.lineDiscounts, totals.code)
		},
		user_data: buildUserData(opts.user),
		cart_state: buildCartState(items)
	});
}

/** trackAddPaymentInfo: Fortis / card authorized — add_payment_info_stape */
export function trackAddPaymentInfo(opts?: {
	user?: StapeUserData | null;
	checkoutToken?: string;
	paymentType?: string;
	items?: CartItem[];
	commerce?: CheckoutCommerce;
}) {
	const items = opts?.items ?? get(cartItems);
	const totals = checkoutTotals(items, opts?.commerce);

	pushDataLayer({
		event: 'add_payment_info_stape',
		ecomm_pagetype: 'basket',
		actual_url: actualUrl(),
		checkout_token: opts?.checkoutToken || ensureId(CART_ID_KEY),
		market_handle: 'us',
		ecommerce: {
			cart_total: String(totals.total),
			value: String(totals.total),
			currency: CURRENCY,
			cart_quantity: items.length,
			payment_type: opts?.paymentType || 'creditCard',
			sub_total: totals.pretax,
			tax: totals.tax,
			...discountFields(totals),
			items: checkoutLineItems(items, opts?.commerce?.lineDiscounts, totals.code)
		},
		user_data: buildUserData(opts?.user),
		cart_state: buildCartState(items)
	});
}

/** trackPurchase: enrollment completed — purchase_stape */
export function trackPurchase(opts: {
	transactionId: string;
	value: number;
	items: CartItem[];
	user?: StapeUserData | null;
	checkoutToken?: string;
	tax?: number;
	commerce?: CheckoutCommerce;
}) {
	// value is the amount Fortis charged; commerce breaks that into discount, pretax, and tax
	const totals = checkoutTotals(opts.items, {
		...opts.commerce,
		total: opts.commerce?.total ?? opts.value,
		tax: opts.commerce?.tax ?? opts.tax
	});

	pushDataLayer({
		event: 'purchase_stape',
		ecomm_pagetype: 'basket',
		actual_url: actualUrl(),
		checkout_token: opts.checkoutToken || ensureId(CART_ID_KEY),
		market_handle: 'us',
		ecommerce: {
			cart_quantity: opts.items.length,
			cart_total: String(totals.total),
			currency: CURRENCY,
			payment_type: 'creditCard',
			shipping: 0,
			sub_total: totals.pretax,
			tax: totals.tax,
			transaction_id: opts.transactionId,
			value: String(totals.total),
			...discountFields(totals),
			items: checkoutLineItems(opts.items, opts.commerce?.lineDiscounts, totals.code)
		},
		user_data: buildUserData(opts.user),
		cart_state: buildCartState(opts.items)
	});

	const primaryCourseId = opts.items[0]?.course.id;
	if (primaryCourseId) sendToBackend('purchase', primaryCourseId);
}

/** trackRemoveFromCart: line removed — remove_from_cart_stape */
export function trackRemoveFromCart(item: CartItem, user?: StapeUserData | null) {
	pushDataLayer({
		event: 'remove_from_cart_stape',
		ecomm_pagetype: 'basket',
		actual_url: actualUrl(),
		ecommerce: {
			currency: CURRENCY,
			value: String(item.totalPrice ?? item.price),
			items: [ecommerceItemFromCartItem(item)]
		},
		user_data: buildUserData(user),
		cart_state: buildCartState()
	});
}
