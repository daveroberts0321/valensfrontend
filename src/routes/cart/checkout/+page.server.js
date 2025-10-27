import { redirect } from '@sveltejs/kit';

// Import environment variables with fallbacks
// @ts-ignore - Environment variables may not be defined in all environments
const FORTIS_ENV = process.env.FORTIS_ENV || "sandbox";
// @ts-ignore
const SANDBOX_DEVELOPER_ID = process.env.SANDBOX_DEVELOPER_ID || "2HW2cbbd";
// @ts-ignore
const SANDBOX_LOCATION_ID = process.env.SANDBOX_LOCATION_ID || "11ee265c1dcba6269c3a97f4";
// @ts-ignore
const SANDBOX_USER_API_KEY = process.env.SANDBOX_USER_API_KEY || "11eea5bfb9387494bcfa37a6";
// @ts-ignore
const SANDBOX_USER_ID = process.env.SANDBOX_USER_ID || "11ee265c1ef5ce0a8e20f9c2";
// @ts-ignore
const SANDBOX_FORTIS_URL = process.env.SANDBOX_FORTIS_URL || "https://api-sandbox.fortis.tech";

// Set default credentials - replace with your real values
let USER_ID = "YOUR_PRODUCTION_USER_ID";
let USER_API_KEY = "YOUR_PRODUCTION_USER_API_KEY";
let DEVELOPER_ID = "YOUR_PRODUCTION_DEVELOPER_ID";
let LOCATION_ID = "YOUR_PRODUCTION_LOCATION_ID";
let FORTIS_URL = "https://api.fortis.tech";

const fortisEnv = FORTIS_ENV;
const sandboxDeveloperId = SANDBOX_DEVELOPER_ID;
const sandboxLocationId = SANDBOX_LOCATION_ID;
const sandboxUserApiKey = SANDBOX_USER_API_KEY;
const sandboxUserId = SANDBOX_USER_ID;
const sandboxFortisUrl = SANDBOX_FORTIS_URL;

if (fortisEnv === "sandbox" || fortisEnv === "development") {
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
      error: error?.toString() || 'Unknown error',
    };
  }
}

// Course enrollment form submission action
export const actions = {
  /**
   * Handles course enrollment form submission
   * @param {object} params - Request parameters
   * @param {Request} params.request - The form request
   */
  enroll: async ({ request }) => {
    console.log("=== COURSE ENROLLMENT SUBMISSION STARTED ===");
    console.log("Timestamp:", new Date().toISOString());
    
    try {
      const data = await request.formData();
      
      // Extract student information
      const firstName = data.get("firstName");
      const lastName = data.get("lastName");
      const email = data.get("email");
      const phone = data.get("phone");
      const address = data.get("address");
      const city = data.get("city");
      const state = data.get("state");
      const zipCode = data.get("zipCode");
      const driversLicenseNumber = data.get("driversLicenseNumber");
      const driversLicenseState = data.get("driversLicenseState");
      const driversLicenseExp = data.get("driversLicenseExp");
      
      // Extract payment data
      const ticketId = data.get("ticketId");
      const totalAmountValue = data.get("totalAmount");
      const totalAmount = parseFloat(typeof totalAmountValue === 'string' ? totalAmountValue : "0");
      
      // Extract course data
      const cartItemsJson = data.get("cartItems") || "";
      
      // Validate cart data
      if (!cartItemsJson || cartItemsJson.toString() === "[]") {
        console.error("Empty or invalid cart data");
        throw redirect(302, '/courses/enrollment-error?reason=empty_cart');
      }
      
      let cartItems;
      try {
        cartItems = JSON.parse(cartItemsJson.toString());
        if (!Array.isArray(cartItems) || cartItems.length === 0) {
          console.error("Cart is not a valid array or is empty");
          throw redirect(302, '/courses/enrollment-error?reason=invalid_cart');
        }
      } catch (parseError) {
        console.error("Error parsing cart JSON:", parseError);
        throw redirect(302, '/courses/enrollment-error?reason=parse_error');
      }
      
      // Validate payment ticket
      if (!ticketId || ticketId === "") {
        console.error("Payment ticket is missing");
        throw redirect(302, '/courses/enrollment-error?reason=missing_payment');
      }
      
      console.log("Enrollment data:", {
        firstName,
        lastName,
        email,
        phone,
        address,
        city,
        state,
        zipCode,
        ticketId,
        courses: cartItems.length,
        totalAmount
      });

      // Generate order number
      const orderNumber = generateOrderNumber();
      const orderDate = new Date().toISOString();
      
      // Prepare enrollment data for backend
      const enrollmentData = {
        orderNumber,
        orderDate,
        studentInfo: {
          firstName,
          lastName,
          email,
          phone,
          address,
          city,
          state,
          zipCode,
          driversLicense: {
            number: driversLicenseNumber,
            state: driversLicenseState,
            expiration: driversLicenseExp
          }
        },
        payment: {
          ticketId,
          totalAmount,
          fortisEnv
        },
        courses: cartItems.map(item => ({
          courseId: item.courseId,
          courseTitle: item.courseTitle,
          scheduleId: item.scheduleId,
          quantity: item.quantity,
          price: item.price,
          totalPrice: item.totalPrice,
          instructor: item.instructor,
          startDate: item.startDate,
          endDate: item.endDate
        })),
        status: 'pending'
      };

      console.log("Prepared enrollment data:", enrollmentData);

      // Send to your backend API for processing
      // Update this URL to point to your actual SAPS backend API endpoint
      const apiUrl = fortisEnv === "sandbox" 
        ? "http://127.0.0.1:3000/api/course-enrollment"
        : "https://your-saps-backend-api.com/api/course-enrollment";

      console.log("Sending enrollment to:", apiUrl);

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'user-id': USER_ID,
          'user-api-key': USER_API_KEY,
          'developer-id': DEVELOPER_ID
        },
        body: JSON.stringify(enrollmentData)
      });

      let responseData;
      try {
        responseData = await response.json();
      } catch (jsonError) {
        console.error('Error parsing response JSON:', jsonError);
        throw redirect(302, '/courses/enrollment-error?reason=api_error');
      }

      if (response.ok && responseData.success) {
        console.log("✅ Course enrollment successful:", responseData);
        // Redirect to success page
        throw redirect(302, '/courses/enrollment-success?order=' + orderNumber);
      } else {
        console.error('❌ Course enrollment failed:', response.status, responseData);
        throw redirect(302, '/courses/enrollment-error?reason=api_failure');
      }
    } catch (error) {
      // Check if this is a redirect error
      if (typeof error === 'object' && error !== null && 'status' in error && error.status === 302) {
        // Re-throw redirect errors
        throw error;
      }
      console.error('❌ Error processing course enrollment:', error);
      throw redirect(302, '/courses/enrollment-error?reason=server_error');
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
  const diff = now.getTime() - startOfYear.getTime();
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