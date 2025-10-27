import { redirect } from '@sveltejs/kit';

// Set default production credentials
let USER_ID = "YOUR_PRODUCTION_USER_ID";
let USER_API_KEY = "YOUR_PRODUCTION_USER_API_KEY";
let DEVELOPER_ID = "YOUR_PRODUCTION_DEVELOPER_ID";
let LOCATION_ID = "YOUR_PRODUCTION_LOCATION_ID";
let FORTIS_URL = "https://api.fortis.tech";

// For testing, we'll use sandbox mode with hardcoded credentials
// In production, import from $env/static/private
const fortisEnv = "sandbox";

// Sandbox credentials
const sandboxDeveloperId = "2HW2cbbd";
const sandboxLocationId = "11ee265c1dcba6269c3a97f4";
const sandboxUserApiKey = "11eea5bfb9387494bcfa37a6";
const sandboxUserId = "11ee265c1ef5ce0a8e20f9c2";
const sandboxFortisUrl = "https://api.sandbox.fortis.tech";

let userid = USER_ID;
let userapikey = USER_API_KEY;
let developerid = DEVELOPER_ID;
let locationid = LOCATION_ID;
let fortisUrl = FORTIS_URL;

// Use sandbox credentials for testing
userid = sandboxUserId;
userapikey = sandboxUserApiKey;
developerid = sandboxDeveloperId;
locationid = sandboxLocationId;
fortisUrl = sandboxFortisUrl;

// For production, update these values:
// userid = USER_ID;
// userapikey = USER_API_KEY;
// developerid = DEVELOPER_ID;
// locationid = LOCATION_ID;
// fortisUrl = FORTIS_URL;

// Define the data for ticket intention
const intentionRequestData = {
  location_id: `${locationid}`,
};

// Define the headers for ticket intention
const intentionHeaders = {
  'user-id': `${userid}`,
  'user-api-key': `${userapikey}`,
  'developer-id': `${developerid}`,
  'Accept': 'application/json',
  'Content-Type': 'application/json',
};

export async function load() {
  try {
    const response = await fetch(`${fortisUrl}/v1/elements/ticket/intention`, {
      method: 'POST',
      headers: intentionHeaders,
      body: JSON.stringify(intentionRequestData),
    });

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
          clientToken: null,
          fortisEnv: fortisEnv,
          errorResponseData: {
            status: response.status,
            error: errorText,
          },
        }
      };
    }
  } catch (error) {
    console.error("Error retrieving Fortis client token:", error);
    return {
      props: {
        clientToken: null,
        fortisEnv: fortisEnv,
      },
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
      
      // Log ticket ID for server-side tracking
      console.log("Processing enrollment with Fortis ticket ID:", ticketId);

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

      // Send to your backend API for processing
      // Update this URL to point to your actual SAPS backend API endpoint
      const apiUrl = "http://127.0.0.1:3000/api/course-enrollment"; // Sandbox/development
      // For production: const apiUrl = "https://your-saps-backend-api.com/api/course-enrollment";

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
        console.log("Course enrollment successful - Order:", orderNumber, "Ticket:", ticketId);
        // Redirect to success page
        throw redirect(302, '/courses/enrollment-success?order=' + orderNumber);
      } else {
        console.error('Course enrollment failed:', response.status, responseData);
        throw redirect(302, '/courses/enrollment-error?reason=api_failure');
      }
    } catch (error) {
      // Check if this is a redirect error
      if (typeof error === 'object' && error !== null && 'status' in error && error.status === 302) {
        // Re-throw redirect errors
        throw error;
      }
      console.error('Error processing course enrollment:', error);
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