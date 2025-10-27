# Fortis Payment Integration Guide

## Overview

This document explains how Fortis payment processing has been integrated into the SAPS Firearms Training course checkout system.

## Integration Components

### 1. Frontend (`+page.svelte`)

The checkout page loads the Fortis CommerceJS library and creates a payment form where users can securely enter their payment information.

**Key Features:**
- Loads Fortis CommerceJS SDK (`https://js.fortis.tech/commercejs-v1.0.0.min.js`)
- Creates a secure payment form using Fortis Elements
- Handles payment events (ready, done, error, etc.)
- Captures payment ticket ID for backend processing
- Prevents form submission until payment is complete

**Payment Flow:**
1. Page loads and fetches client token from backend
2. Fortis CommerceJS initializes with client token
3. Secure payment form renders in the `#payment` div
4. User enters payment information
5. Fortis processes payment and returns ticket ID
6. Form can be submitted with ticket ID

### 2. Backend (`+page.server.js`)

The server handles two main operations:

#### Load Function
- Requests a "ticket intention" from Fortis API
- Returns client token to frontend for payment form initialization
- Configures environment (sandbox vs production)

#### Enroll Action
- Receives form submission with student info and ticket ID
- Validates all required fields
- Prepares enrollment data structure
- Sends enrollment request to SAPS backend API
- Redirects to success or error page based on result

## Fortis Ticket System

Fortis uses a two-step authentication process:

### Step 1: Ticket Intention (Client Token)
- **Purpose:** Initialize the payment form securely
- **When:** On page load
- **Where:** Server-side in `load()` function
- **Result:** Client token passed to frontend

```javascript
// Server request to Fortis
POST https://api-sandbox.fortis.tech/v1/elements/ticket/intention
Headers:
  - user-id: YOUR_USER_ID
  - user-api-key: YOUR_API_KEY
  - developer-id: YOUR_DEVELOPER_ID
Body:
  { location_id: "YOUR_LOCATION_ID" }

Response:
  { data: { client_token: "abc123..." } }
```

### Step 2: Payment Ticket (Ticket ID)
- **Purpose:** Authorize the actual payment
- **When:** After user enters payment info
- **Where:** Frontend via Fortis Elements
- **Result:** Ticket ID for backend processing

```javascript
// Frontend event handler
elements.on('done', (event) => {
  ticket = event.data.id; // This is the ticket ID
});
```

## Environment Configuration

### Required Environment Variables

Add these to your `.env` file:

```bash
# Fortis Environment
FORTIS_ENV=sandbox  # or "production"

# Sandbox Credentials
SANDBOX_USER_ID=11ee265c1ef5ce0a8e20f9c2
SANDBOX_USER_API_KEY=11eea5bfb9387494bcfa37a6
SANDBOX_DEVELOPER_ID=2HW2cbbd
SANDBOX_LOCATION_ID=11ee265c1dcba6269c3a97f4
SANDBOX_FORTIS_URL=https://api-sandbox.fortis.tech

# Production Credentials (when ready)
# PRODUCTION_USER_ID=your_production_user_id
# PRODUCTION_USER_API_KEY=your_production_api_key
# PRODUCTION_DEVELOPER_ID=your_production_developer_id
# PRODUCTION_LOCATION_ID=your_production_location_id
```

## Testing

### Sandbox Mode

The integration is currently configured for sandbox testing. Use these test card numbers:

**Successful Payment:**
- Card: `4111111111111111`
- Expiry: Any future date
- CVV: Any 3 digits

**Failed Payment (for testing error handling):**
- Card: `4000000000000002`
- Expiry: Any future date
- CVV: Any 3 digits

### Testing Checklist

- [ ] Load checkout page - verify Fortis form appears
- [ ] Enter test card - verify no validation errors
- [ ] Submit without payment - verify error message
- [ ] Complete payment - verify ticket ID is captured
- [ ] Submit form - verify redirects to success page
- [ ] Check console logs - verify no errors

## Backend API Integration

The frontend sends enrollment data to your SAPS backend API endpoint. You need to:

1. **Create the backend endpoint** at `/api/course-enrollment`
2. **Process the enrollment data** including:
   - Student information
   - Course selections
   - Payment ticket ID
3. **Charge the payment** using Fortis API with the ticket ID
4. **Store enrollment** in your database
5. **Send confirmation email** to student
6. **Return success/failure** response

### Example Backend Handler (Go)

```go
// handlers/courseEnrollment.go

// Processes course enrollment with Fortis payment
// POST /api/course-enrollment
func CourseEnrollmentHandler(c *gin.Context) {
    var enrollmentData EnrollmentRequest
    
    // Parse request
    if err := c.ShouldBindJSON(&enrollmentData); err != nil {
        c.JSON(400, gin.H{"success": false, "error": "Invalid request"})
        return
    }
    
    // Process payment with Fortis using ticket ID
    paymentResult, err := processPaymentWithFortis(
        enrollmentData.Payment.TicketID,
        enrollmentData.Payment.TotalAmount,
    )
    
    if err != nil {
        c.JSON(400, gin.H{"success": false, "error": "Payment failed"})
        return
    }
    
    // Save enrollment to database
    enrollment := models.Enrollment{
        OrderNumber: enrollmentData.OrderNumber,
        StudentInfo: enrollmentData.StudentInfo,
        Courses: enrollmentData.Courses,
        PaymentID: paymentResult.TransactionID,
        Status: "confirmed",
    }
    
    db.Create(&enrollment)
    
    // Send confirmation email
    sendEnrollmentEmail(enrollment)
    
    c.JSON(200, gin.H{"success": true, "orderNumber": enrollment.OrderNumber})
}
```

## Security Considerations

1. **Never store card information** - Fortis handles all sensitive data
2. **Use HTTPS only** in production
3. **Validate ticket IDs** on the backend before processing
4. **Environment isolation** - Keep sandbox and production credentials separate
5. **Error logging** - Log payment failures but never log card details
6. **Token expiration** - Client tokens expire; handle the `tokenExpired` event

## Troubleshooting

### Payment Form Not Appearing

**Problem:** The `#payment` div is empty

**Solutions:**
1. Check console for Fortis script loading errors
2. Verify client token is not empty in data.props.clientToken
3. Check network tab for failed API requests
4. Verify Fortis environment variable is set correctly

### "Payment information is not ready" Error

**Problem:** Form submits before payment is complete

**Solution:** User must complete payment fields and wait for the `done` event before submitting

### Fortis API Returns 401/403

**Problem:** Authentication failure

**Solutions:**
1. Verify environment variables are loaded correctly
2. Check USER_ID and USER_API_KEY match your Fortis account
3. Ensure DEVELOPER_ID and LOCATION_ID are correct
4. Verify you're using the correct API URL (sandbox vs production)

### Payment Succeeds but Enrollment Fails

**Problem:** Backend API error

**Solutions:**
1. Check backend API URL is correct
2. Verify backend endpoint is running
3. Check backend logs for errors
4. Ensure database is accessible

## Production Deployment

Before deploying to production:

1. [ ] Update environment variables with production credentials
2. [ ] Set `FORTIS_ENV=production`
3. [ ] Update backend API URLs to production endpoints
4. [ ] Test with real card numbers in staging
5. [ ] Implement proper error logging
6. [ ] Set up payment reconciliation process
7. [ ] Configure email notifications
8. [ ] Test refund process
9. [ ] Document support procedures
10. [ ] Train staff on enrollment verification

## Additional Resources

- [Fortis API Documentation](https://docs.fortis.tech)
- [Fortis CommerceJS SDK](https://docs.fortis.tech/commercejs)
- [Fortis Support](https://support.fortis.tech)

## Code Locations

- **Frontend Checkout:** `src/routes/cart/checkout/+page.svelte`
- **Backend Logic:** `src/routes/cart/checkout/+page.server.js`
- **Cart Store:** `src/lib/stores/cartStore.ts`
- **Environment Config:** `.env`

## Summary

The Fortis integration provides secure, PCI-compliant payment processing for course enrollments. The two-token system (client token + ticket ID) ensures that sensitive payment data never touches your servers while still giving you control over the enrollment process.

