import type { Course } from '$lib/api/course';

/**
 * normalizeTaxZip
 * Returns the 5-digit ZIP used for local nexus matching (ignores ZIP+4).
 * Must stay in sync with normalizeTaxZip in sapsbackend/models/classModels.go.
 */
function normalizeTaxZip(zip: string): string {
	const digits = zip.trim().replace(/\D/g, '');
	return digits.length >= 5 ? digits.slice(0, 5) : digits;
}

/**
 * calculateSalesTax
 * Returns the sales tax in dollars for a course given the customer's billing state and ZIP.
 * Must stay in sync with Class.SalesTaxFor in sapsbackend/models/classModels.go or payments will fail verification.
 */
export function calculateSalesTax(course: Course, state: string, zip: string): number {
	// Step 1: no tax unless the customer is in the course's nexus state. US (nationwide) matches every state; a blank nexus or a 0 rate charges nothing.
	const nexus = (course.tax_nexus_state ?? '').trim();
	const nationwide = nexus.toUpperCase() === 'US';
	if (!nexus || (!nationwide && state.trim().toUpperCase() !== nexus.toUpperCase())) {
		return 0;
	}
	// Step 2: start with the state rate, add the local rate when the 5-digit ZIP matches
	let rate = course.state_tax_rate ?? 0;
	const localZip = normalizeTaxZip(course.local_tax_zip ?? '');
	if (localZip && normalizeTaxZip(zip) === localZip) {
		rate += course.local_tax_rate ?? 0;
	}
	// Step 3: rates are percentages, round the tax to cents
	return Math.round(course.price * rate) / 100;
}
