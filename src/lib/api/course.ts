// Course API service - handles all course-related API calls
import { PUBLIC_BACKEND_API } from '$env/static/public';


// Simple API base URL from environment variable - remove trailing slash to avoid double slashes
const API_BASE_URL = (PUBLIC_BACKEND_API || 'http://localhost:3000').replace(/\/$/, '');


// Course data interfaces
export interface ClassSchedule {
    id: string;
    start_date: string;
    end_date: string;
    available_seats: number;
    unlimited_seats: boolean;
}

export interface Instructor {
    id: string;
    name: string;
    email: string;
}

export interface Course {
    id: string;
    title: string;
    short_description: string;
    long_description: string;
    thumbnail_url: string;
    class_schedules: ClassSchedule[];
    instructor: Instructor; // lead instructor (legacy)
    instructors: Instructor[]; // assigned course instructors; UI shows instructors[0]
    state_license: string;
    tax_nexus_state: string; // state where sales tax applies, blank if undetermined
    state_tax_rate: number; // percentage, charged when customer state matches tax_nexus_state
    local_tax_rate: number; // percentage, added when customer ZIP also matches local_tax_zip exactly
    local_tax_zip: string;
    price: number;
    location: string;
    class_type: 'streaming' | 'in-person' | 'recorded' | 'online';
    created_at: string;
    updated_at: string;
}

export interface ApiResponse {
    classes: Course[];
    count: number;
}

export interface ApiError {
    error: string;
    code: string;
}

// Course API service class
export class CourseApiService {
    /**
     * Fetch all available courses from the API
     * @returns Promise<Course[]> - Array of course objects
     * @throws Error if API call fails
     */
    async getCourses(): Promise<Course[]> {
        const response = await fetch(`${API_BASE_URL}/sapsapi/classes`);

        if (!response.ok) {
            throw new Error(`Failed to fetch courses: ${response.status}`);
        }

        const data: ApiResponse = await response.json();
        // Normalize null schedules from backend (Go nil slice → JSON null)
        return (data.classes ?? []).map((course) => ({
            ...course,
            class_schedules: course.class_schedules ?? []
        }));
    }

    /**
     * Fetch a specific course by ID
     * @param courseId - The UUID of the course to fetch
     * @returns Promise<Course> - The course object
     * @throws Error if API call fails or course not found
     */
    async getCourseById(courseId: string): Promise<Course> {
        const response = await fetch(`${API_BASE_URL}/sapsapi/class/${courseId}`);
        
        if (!response.ok) {
            throw new Error(`Failed to fetch course: ${response.status}`);
        }
        
        const course: Course = await response.json();
        // Normalize null schedules from backend (Go nil slice → JSON null)
        return {
            ...course,
            class_schedules: course.class_schedules ?? []
        };
    }

    /**
     * Check if a course has limited enrollment
     * @param course - The course object to check
     * @returns boolean - True if course has limited enrollment
     */
    hasLimitedEnrollment(course: Course): boolean {
        return (course.class_schedules ?? []).some(schedule => !schedule.unlimited_seats);
    }

    /**
     * Get the next available schedule for a course
     * @param course - The course object
     * @returns ClassSchedule | null - The next available schedule or null if none
     */
    getNextSchedule(course: Course): ClassSchedule | null {
        const now = new Date();
        const futureSchedules = (course.class_schedules ?? [])
            .filter(schedule => new Date(schedule.start_date) > now)
            .sort((a, b) => new Date(a.start_date).getTime() - new Date(b.start_date).getTime());
        
        return futureSchedules.length > 0 ? futureSchedules[0] : null;
    }

    /**
     * Format date for display
     * @param dateString - ISO date string
     * @returns string - Formatted date string
     */
    formatDate(dateString: string): string {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    }

    /**
     * Format time for display
     * @param dateString - ISO date string
     * @returns string - Formatted time string
     */
    formatTime(dateString: string): string {
        const date = new Date(dateString);
        return date.toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: '2-digit',
            hour12: true
        });
    }

    /**
     * Get the current base URL (for debugging)
     * @returns string - The current base URL
     */
    getBaseUrl(): string {
        return API_BASE_URL;
    }
}

// Export a default instance of the service
export const courseApi = new CourseApiService();

// Export the service class for custom instances
export default CourseApiService;
