import type { Course } from '$lib/api/course';

/**
 * calculateSalesTax
 * Returns the sales tax in dollars for a course given the customer's billing state and ZIP.
 * Must stay in sync with Class.SalesTaxFor in sapsbackend/models/classModels.go or payments will fail verification.
 */
export function calculateSalesTax(course: Course, state: string, zip: string): number {
	// Step 1: no tax unless the customer is in the course's nexus state
	if (!course.tax_nexus_state || state.trim().toUpperCase() !== course.tax_nexus_state.toUpperCase()) {
		return 0;
	}
	// Step 2: start with the state rate, add the local rate only on an exact ZIP match
	let rate = course.state_tax_rate ?? 0;
	if (course.local_tax_zip && zip.trim() === course.local_tax_zip) {
		rate += course.local_tax_rate ?? 0;
	}
	// Step 3: rates are percentages, round the tax to cents
	return Math.round(course.price * rate) / 100;
}
