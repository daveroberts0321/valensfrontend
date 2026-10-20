// Coupon API — validate promo codes against a cart before Fortis charge
import { PUBLIC_BACKEND_API } from '$env/static/public';

const API_BASE = (PUBLIC_BACKEND_API || 'http://localhost:3000').replace(/\/$/, '');

export interface CouponCartItem {
	id: string;
	scheduleId: string;
}

export interface CouponQuoteItem {
	classId: string;
	title: string;
	listPrice: number;
	discountAmount: number;
	pretax: number;
	stateTax: number;
	localTax: number;
	lineTotal: number;
}

export interface CouponInfo {
	code: string;
	description: string;
	discountType: string;
	discountValue: number;
	appliesToAll: boolean;
	expiresAt: string;
}

export interface CouponValidateResult {
	success: boolean;
	coupon: CouponInfo;
	subtotal: number;
	discountTotal: number;
	taxTotal: number;
	total: number;
	items: CouponQuoteItem[];
}

// validateCoupon: ask the backend to price the cart with a pretax coupon (discount → tax)
export async function validateCoupon(params: {
	code: string;
	state: string;
	zipCode: string;
	cartItems: CouponCartItem[];
}): Promise<CouponValidateResult> {
	// Step 1: POST only ids — trusted prices and tax rates live on the backend
	const response = await fetch(`${API_BASE}/api/v1/coupon/validate`, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify({
			code: params.code,
			state: params.state,
			zipCode: params.zipCode,
			cartItems: params.cartItems
		})
	});

	// Step 2: surface the backend's public error text on failure
	const data = await response.json().catch(() => ({}));
	if (!response.ok || !data.success) {
		throw new Error(data.error || 'Unable to apply coupon');
	}

	return data as CouponValidateResult;
}
