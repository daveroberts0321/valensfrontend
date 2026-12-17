import type { LayoutServerLoad } from './$types';

// The public site does not contact the SAPS backend while Valens is in its marketing phase.
export const load: LayoutServerLoad = () => ({ user: null });
