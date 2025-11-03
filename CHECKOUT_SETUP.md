# Checkout Setup Guide

This guide explains how to set up the student enrollment checkout with Fortis payment integration.

## Environment Variables Required

Add these to your `.env` file in the **sapsfrontend** root:

```env
# Backend API URL (where sapsbackend is running) - YOU ALREADY HAVE THIS ✅
PUBLIC_BACKEND_API=http://127.0.0.1:3000

# Fortis Environment (sandbox for testing, production for live)
PUBLIC_FORTIS_ENV=sandbox
```

**Note:** You already have `PUBLIC_BACKEND_API` set, so you're good there! Just add `PUBLIC_FORTIS_ENV` if you want to show environment badges.

## How It Works

### 1. **Frontend Flow** (sapsfrontend)

1. User adds classes to cart
2. User goes to `/cart/checkout` (**No login required!** 🎉)
3. Page loads and requests Fortis client token from backend
4. Fortis Elements renders payment form
5. User enters student info and payment details
6. Fortis processes payment on frontend → Returns complete transaction data
7. Form submits to SvelteKit server action with transaction data
8. Server action forwards data to sapsbackend API
9. Backend creates/matches student by email + enrollment records
10. User redirected to confirmation page
11. Student receives welcome email with temporary password

**Guest Checkout:** Students can purchase without an account! The system uses their email address as the unique identifier. When they register/login later, their purchases will be automatically associated with their account.

### 2. **Backend Flow** (sapsbackend)

#### New API Endpoints:

**GET `/api/v1/fortis/client-token`**
- Returns Fortis client token for initializing payment form
- No authentication required (public endpoint)

**POST `/api/v1/enrollment/process`**
- Accepts enrollment data from frontend
- Processes payment transaction data
- Creates or updates student user
- Creates enrollment records for each class
- Creates payment transaction records
- Sends welcome email to new students
- Returns order confirmation

### 3. **Payment Flow**

```
Frontend:
1. Load Fortis Elements
2. User enters card info
3. Click "Pay" in Fortis form
4. Fortis processes payment → Returns transaction object with:
   - Transaction ID
   - Auth code
   - Card details (first 6, last 4)
   - Amount
   - Status code (101 = approved)
   - Full transaction details

Backend:
1. Receives complete transaction data from frontend (**No authentication required**)
2. Verifies status_code === 101 (approved)
3. Checks if user exists by email address:
   - **Existing user:** Uses their account for enrollment
   - **New user:** Creates student account with temp password
4. Creates enrollment records for each class in cart
5. Stores complete transaction details for refunds
6. Sends welcome email with temp password (new users only)
7. Returns confirmation
```

## Database Tables

The backend will automatically create these tables on startup:

- `student_enrollments` - Links students to classes with payment info
- `payment_transactions` - Stores complete Fortis transaction details

## Testing

### Sandbox Test Cards

When `FORTIS_ENV=sandbox`, use these test card numbers:

- **Visa**: 4111 1111 1111 1111
- **Mastercard**: 5500 0000 0000 0004
- **Amex**: 3400 0000 0000 009
- **Discover**: 6011 0000 0000 0004

- **CVV**: Any 3-4 digits
- **Expiry**: Any future date

## Features

### ✅ What's Working

- **Guest checkout** - No login required! 🎉
- Fortis Elements payment form integration
- Real-time payment processing
- Student account creation/matching by email
- Multiple class enrollment (cart support)
- Payment transaction recording for refunds
- Email notifications with temp password
- Order confirmation
- Lazy loading of Fortis script
- Payment authorization verification
- Complete transaction data storage
- Automatic account association when students register later

### 🔒 Security

- Payment data never touches your servers
- PCI compliant (Fortis handles card data)
- Transaction data stored for refunds/disputes
- Secure API communication between frontend/backend

## Troubleshooting

### Payment Form Not Loading

1. Check `FORTIS_SANDBOX_PRODUCT_TRANSACTION_ID` is set
2. Check browser console for errors
3. Verify backend is running and accessible
4. Check `FORTIS_URL` is set correctly in sapsbackend

### Transaction Not Processing

1. Check transaction status_code in console
2. Verify Fortis credentials in sapsbackend `.env`
3. Check backend logs for errors
4. Ensure database migrations ran successfully

### Student Not Created

1. Check backend logs for database errors
2. Run database migration: restart sapsbackend
3. Check enrollment API response in network tab

## Support

For issues:
1. Check browser console for frontend errors
2. Check sapsbackend terminal for backend errors
3. Verify all environment variables are set
4. Test with Fortis sandbox test cards first

