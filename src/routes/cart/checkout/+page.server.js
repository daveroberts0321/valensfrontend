import { FORTIS_ENV, SANDBOX_DEVELOPER_ID, SANDBOX_LOCATION_ID, SANDBOX_USER_API_KEY, SANDBOX_USER_ID, SANDBOX_FORTIS_URL } from '$env/static/private';
import { redirect } from '@sveltejs/kit';

// Set default credentials - replace with your real values
let USER_ID = "YOUR_PRODUCTION_USER_ID";
let USER_API_KEY = "YOUR_PRODUCTION_USER_API_KEY";
let DEVELOPER_ID = "YOUR_PRODUCTION_DEVELOPER_ID";
let LOCATION_ID = "YOUR_PRODUCTION_LOCATION_ID";
let FORTIS_URL = "https://api.fortis.tech";

const fortisEnv = FORTIS_ENV || "sandbox"; // Default to sandbox for testing

const sandboxDeveloperId = SANDBOX_DEVELOPER_ID || "2HW2cbbd";
const sandboxLocationId = SANDBOX_LOCATION_ID || "11ee265c1dcba6269c3a97f4";
const sandboxUserApiKey = SANDBOX_USER_API_KEY || "11eea5bfb9387494bcfa37a6";
const sandboxUserId = SANDBOX_USER_ID || "11ee265c1ef5ce0a8e20f9c2";
const sandboxFortisUrl = SANDBOX_FORTIS_URL || "https://api-sandbox.fortis.tech";

if (fortisEnv === "development") {
  USER_ID = sandboxUserId;
  USER_API_KEY = sandboxUserApiKey;
  DEVELOPER_ID = sandboxDeveloperId;
  LOCATION_ID = sandboxLocationId;
  FORTIS_URL = sandboxFortisUrl;
}

if (fortisEnv === "production") {
  // Use production values - replace with your real production credentials
  USER_ID = "YOUR_PRODUCTION_USER_ID";
  USER_API_KEY = "YOUR_PRODUCTION_USER_API_KEY";
  DEVELOPER_ID = "YOUR_PRODUCTION_DEVELOPER_ID";
  LOCATION_ID = "YOUR_PRODUCTION_LOCATION_ID";
  FORTIS_URL = "https://api.fortis.tech";
}

// Define the data for ticket intention
const intentionRequestData = {
  location_id: `${LOCATION_ID}`,
};

// Define the headers for ticket intention
const intentionHeaders = {
  'user-id': `${USER_ID}`,
  'user-api-key': `${USER_API_KEY}`,
  'developer-id': `${DEVELOPER_ID}`,
  'Accept': 'application/json',
  'Content-Type': 'application/json',
};

export async function load() {
  try {
    console.log("Fortis environment:", fortisEnv);
    console.log("Location ID:", LOCATION_ID);
    
    const response = await fetch(`${FORTIS_URL}/v1/elements/ticket/intention`, {
      method: 'POST',
      headers: intentionHeaders,
      body: JSON.stringify(intentionRequestData),
    });

    console.log("Fortis intention response status:", response.status);

    if (response.status === 200) {
      const intentionResponseData = await response.json();
      
      return {
        props: {
          clientToken: intentionResponseData.data.client_token,
          fortisEnv: fortisEnv,
        }
      };
    } else {
      const errorText = await response.text();
      console.error(`Fortis API error (${response.status}):`, errorText);
      
      return {
        props: {
          errorResponseData: {
            status: response.status,
            error: errorText,
          },
        }
      };
    }
  } catch (error) {
    console.error("Error at course checkout page server:", error);
    return {
      status: 500,
      error: error.toString(),
    };
  }
}

// Course enrollment form submission action
export const actions = {
  enroll: async ({ request }) => {
    console.log("=== COURSE ENROLLMENT SUBMISSION STARTED ===");
    console.log("Timestamp:", new Date().toISOString());
    
    try {
      const data = await request.formData();
      
      // Extract form data
      const firstName = data.get("firstName");
      const lastName = data.get("lastName");
      const email = data.get("email");
      const phone = data.get("phone");
      const paymentMethod = data.get("paymentMethod");
      const cardNumber = data.get("cardNumber");
      const expiryDate = data.get("expiryDate");
      const cvv = data.get("cvv");
      const ticketId = data.get("ticketId");
      
      // Extract course data
      const cartItemsJson = data.get("cartItems");
      const cartItems = JSON.parse(cartItemsJson);
      const totalAmount = parseFloat(data.get("totalAmount"));
      
      console.log("Enrollment data:", {
        firstName,
        lastName,
        email,
        phone,
        paymentMethod,
        cartItems: cartItems.length,
        totalAmount
      });

      // Generate order number
      const orderNumber = generateOrderNumber();
      
      // Prepare enrollment data for backend
      const enrollmentData = {
        orderNumber,
        firstName,
        lastName,
        email,
        phone,
        paymentMethod,
        ticketId,
        totalAmount,
        courses: cartItems.map(item => ({
          courseId: item.course.id,
          courseTitle: item.course.title,
          scheduleId: item.selectedSchedule?.id,
          quantity: item.quantity,
          price: item.price,
          totalPrice: item.totalPrice,
          instructor: item.course.instructor.name,
          startDate: item.selectedSchedule?.start_date,
          endDate: item.selectedSchedule?.end_date
        })),
        enrollmentDate: new Date().toISOString(),
        status: 'pending'
      };

      // Send to your backend API for processing
      const apiUrl = fortisEnv === "sandbox" 
        ? "http://127.0.0.1:3000/api/course-enrollment"
        : "https://gunstorewebsite.com/api/course-enrollment";

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(enrollmentData)
      });

      const responseData = await response.json();

      if (response.ok && responseData.success) {
        console.log("Course enrollment successful:", responseData);
        // Redirect to success page
        throw redirect(302, '/courses/enrollment-success');
      } else {
        console.error('Course enrollment failed:', response.status, responseData);
        throw redirect(302, '/courses/enrollment-error');
      }
    } catch (error) {
      console.error('Error processing course enrollment:', error);
      throw redirect(302, '/courses/enrollment-error');
    }
  }
};

function generateOrderNumber() {
  const year = new Date().getFullYear().toString().slice(-2);
  const julianDate = getJulianDate();
  const time = getCurrentTime();
  return `CS${year}${julianDate}${time}`;
}

function getJulianDate() {
  const now = new Date();
  const startOfYear = new Date(now.getFullYear(), 0, 0);
  const diff = now - startOfYear;
  const oneDay = 1000 * 60 * 60 * 24;
  const julianDate = Math.floor(diff / oneDay);
  return julianDate.toString().padStart(3, '0');
}

function getCurrentTime() {
  const now = new Date();
  const hours = now.getHours().toString().padStart(2, '0');
  const minutes = now.getMinutes().toString().padStart(2, '0');
  const seconds = now.getSeconds().toString().padStart(2, '0');
  return `${hours}${minutes}${seconds}`;
}