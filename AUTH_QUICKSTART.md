# Authentication Quick Start Guide

## Setup (First Time Only)

### 1. Configure Frontend Environment

Create `.env` file in `sapsfrontend/` directory:

```bash
VITE_API_URL=http://localhost:3000
```

### 2. Verify Backend Environment

Ensure `sapsbackend/.env` has:

```bash
SITESECRET=your-secret-key
PORT=3000
```

---

## Running the System

### Terminal 1 - Backend
```bash
cd C:\Users\dave\go\src\github.com\daveroberts0321\sapsbackend
go run main.go
```

Backend will start on `http://localhost:3000`

### Terminal 2 - Frontend
```bash
cd C:\Users\dave\coding\SvelteKit\sapsfrontend
npm run dev
```

Frontend will start on `http://localhost:5173`

---

## Testing Authentication

### 1. Register a New User

Navigate to: `http://localhost:5173/auth/registration`

Fill in the form:
- Full Name
- Address (Street, City, State, Zip)
- Email
- Phone Number
- Password (minimum 8 characters)
- Confirm Password

Click "Register" → Redirects to login page

### 2. Login

Navigate to: `http://localhost:5173/auth/login`

Enter:
- Email
- Password

Click "Login" → Redirects to courses page

### 3. Verify Authentication

Open browser DevTools Console:

```javascript
// Check if authenticated
fetch('http://localhost:3000/backendapi/auth/check', {
  credentials: 'include'
}).then(r => r.json()).then(console.log)
```

Should show:
```json
{
  "authenticated": true,
  "user": { ... }
}
```

### 4. Logout

```javascript
fetch('http://localhost:3000/backendapi/logout', {
  method: 'POST',
  credentials: 'include'
}).then(r => r.json()).then(console.log)
```

---

## Key Files

### Frontend
- `src/lib/api/auth.ts` - API functions
- `src/lib/stores/authStore.ts` - State management
- `src/routes/auth/registration/` - Registration page
- `src/routes/auth/login/` - Login page

### Backend
- `handlers/authHandlers.go` - Auth handlers
- `handlers/jwtHandlers.go` - JWT utilities
- `main.go` - Routes configuration

---

## User Roles

New users automatically get:
- **Role:** `student`
- **Status:** `active`
- **IsActive:** `true`

---

## Troubleshooting

**CORS Error?**
- Check backend is running on port 3000
- Verify `VITE_API_URL` in frontend `.env`

**Cookie Not Set?**
- Check browser Network tab for Set-Cookie header
- Verify `credentials: 'include'` in API calls

**Login Failed?**
- Password must be at least 8 characters
- Email must match registered email
- Check backend console for errors

---

## Critical Fixes Applied

### ✅ Fixed Issues:
1. **JWT Middleware** - Register/login routes are now public (no auth required)
2. **CORS Credentials** - Added `Access-Control-Allow-Credentials: true` header
3. **Input Validation** - Added validation for all required fields
4. **Error Messages** - Improved error responses with specific messages

### What Changed:
- `/backendapi/register` and `/backendapi/login` are now **outside** the JWT-protected group
- Other `/backendapi/*` routes still require authentication
- CORS now properly supports credentials for cookies

