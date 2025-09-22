// Course detail page server-side logic
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
    // Return the course ID for client-side fetching
    return {
        courseId: params.id
    };
};
