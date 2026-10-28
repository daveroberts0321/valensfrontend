# SAPS Firearms Training Platform - Frontend

**Project:** SAPS Firearms Training Platform  
**Frontend Stack:** SvelteKit + TypeScript + Bootstrap  
**Deployment Target:** Cloudflare Workers via `wrangler.toml`  
**Backend:** Go Fiber + GORM  
**Payment Processing:** Fortis Payment Gateway

**Last Updated:** 2025-10-27  
**Status:** Active Development

📋 IMPLEMENTATION CHECKLIST
Immediate (Week 1)
 Initialize authStore on app load (+layout.ts)
 Make header reactive to auth state
 Add hooks.server.ts for route protection
 Fix XSS vulnerability in chat (sanitize messages)
 Add logout button functionality
Short-term (Week 2)
 Unify auth systems (remove dual login)
 Add JWT to WebSocket connections
 Implement "Forgot Password" flow
 Add "Remember Me" checkbox
 Add loading states to auth forms
Medium-term (Week 3-4)
 Add session timeout warning
 Implement email verification UI
 Create user profile page
 Add client-side rate limiting for chat
 Improve error messaging
Optional (Future)
 OAuth/SSO integration (Google, Microsoft)
 Two-factor authentication (2FA)
 Biometric authentication (WebAuthn)
 Magic link login (passwordless)

---

## Project Overview

Frontend application for the SAPS Firearms Training Platform. Provides course browsing, enrollment, and payment processing for firearms training courses. Built with SvelteKit for optimal performance and SEO, integrated with Fortis for secure PCI-compliant payment processing.

### Current Features (Implemented)

- ✅ **Course Catalog** - Browse available firearms training courses
- ✅ **Shopping Cart** - Add courses to cart with schedule selection
- ✅ **Checkout System** - Complete course enrollment with student information
- ✅ **Fortis Payment Integration** - Secure payment processing with ticket-based authorization
- ✅ **JWT Authentication** - Secure user authentication with backend integration
- ✅ **User Registration** - Complete registration with profile and address
- ✅ **Responsive Design** - Mobile-friendly Bootstrap UI
- ✅ **Cart Store** - Persistent shopping cart with Svelte stores
- ✅ **Auth Store** - User authentication state management

---

## Completed Integrations

### ✅ JWT Authentication System

**Implementation Date:** 2025-11-03  
**Status:** Fully Functional

- **JWT Token Management** - Secure token-based authentication
- **User Registration** - Complete profile creation with address
- **User Login** - Secure authentication with backend API
- **Auth State Management** - Reactive auth store with Svelte
- **Password Security** - Bcrypt hashing on backend
- **Auto Role Assignment** - New users default to "student" role

**Files:**
- `src/lib/api/auth.ts` - Authentication API functions
- `src/lib/stores/authStore.ts` - Auth state management
- `src/routes/auth/registration/+page.svelte` - Registration form
- `src/routes/auth/registration/+page.server.ts` - Registration server logic
- `src/routes/auth/login/+page.svelte` - Login form
- `src/routes/auth/login/+page.server.ts` - Login server logic

**Backend Files:**
- `handlers/authHandlers.go` - Registration and login handlers
- `handlers/jwtHandlers.go` - JWT generation and validation
- `handlers/passwordHandlers.go` - Password hashing utilities

**Features:**
- User registration with full profile (name, email, phone, address)
- Secure password authentication (minimum 8 characters)
- JWT token stored in HTTP-only cookies
- Auto-redirect after successful login/registration
- Form validation on both frontend and backend
- Error handling with user-friendly messages

**Testing:**
1. Start backend: `cd sapsbackend && go run main.go`
2. Start frontend: `cd sapsfrontend && npm run dev`
3. Register new user at `/auth/registration`
4. Login at `/auth/login`

### ✅ Fortis Payment Processing

**Implementation Date:** 2025-10-27  
**Status:** Fully Functional

- **Ticket Intention System** - Server-side client token generation
- **Secure Payment Form** - Fortis CommerceJS SDK integration
- **PCI Compliance** - No card data touches our servers
- **Environment Support** - Sandbox and production configurations
- **Error Handling** - Comprehensive validation and user feedback

**Files:**
- `src/routes/cart/checkout/+page.svelte` - Frontend checkout form
- `src/routes/cart/checkout/+page.server.js` - Server-side token handling
- `FORTIS_INTEGRATION.md` - Complete integration documentation
- `FORTIS_DEBUG_GUIDE.md` - Troubleshooting guide

**Testing:**
- Sandbox URL: `https://api.sandbox.fortis.tech`
- Test Card: `4111111111111111`
- Supports test payments in sandbox environment

### ✅ Shopping Cart System

**Implementation:** Cart Store with Svelte Stores  
**Features:**
- Add/remove courses
- Schedule selection
- Price calculation
- Persistent storage
- Item quantity management

**Files:**
- `src/lib/stores/cartStore.ts` - Cart state management

---

## Quick Start

### Prerequisites
- Node.js 18+ 
- npm or pnpm

### Installation

```bash
# Clone repository
git clone [repository-url]
cd sapsfrontend

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

### Environment Configuration

Create a `.env` file in the project root with the following variables:

```bash
# Backend API URL
# For local development
VITE_API_URL=http://localhost:3000

# For production, use your deployed backend URL
# VITE_API_URL=https://api.yourdomain.com
```

For Fortis payment integration, update `src/routes/cart/checkout/+page.server.js`:

```javascript
// Sandbox credentials (already configured)
const sandboxUserId = "11ee265c1ef5ce0a8e20f9c2";
const sandboxUserApiKey = "11eea5bfb9387494bcfa37a6";
const sandboxDeveloperId = "2HW2cbbd";
const sandboxLocationId = "11ee265c1dcba6269c3a97f4";
const sandboxFortisUrl = "https://api.sandbox.fortis.tech";

// For production, update these values
// userid = PRODUCTION_USER_ID;
// userapikey = PRODUCTION_USER_API_KEY;
// etc.
```

---

## Current Architecture

### Frontend Routes

```
/                           → Home page
/auth/registration         → User registration
/auth/login                → User login
/courses                    → Course catalog
/courses/[id]              → Course details
/cart                       → Shopping cart
/cart/checkout             → Checkout & payment
/courses/enrollment-success → Success confirmation
/courses/enrollment-error   → Error handling
```

### Payment Flow

1. **Load Checkout** → Server requests client token from Fortis
2. **Render Payment Form** → Fortis CommerceJS initializes securely
3. **User Enters Payment** → Processed by Fortis (PCI compliant)
4. **Capture Ticket ID** → Payment authorization token
5. **Submit Enrollment** → Backend processes with ticket ID
6. **Redirect to Success** → Confirmation page

### State Management

- **Auth Store** (`$lib/stores/authStore.ts`)
  - User authentication state
  - JWT token management
  - User profile data
  - Login/logout methods

- **Cart Store** (`$lib/stores/cartStore.ts`)
  - Reactive Svelte stores
  - Persistent cart data
  - Total calculation
  - Item management

---

## Planned Features (Not Yet Implemented)

### Enhanced Authentication Features
**Estimated Time:** 0.5 days

- [x] Login form integration with backend
- [x] Registration flow completion
- [x] JWT token management
- [ ] Role-based routing guards
- [ ] Protected routes middleware
- [ ] Password reset functionality
- [ ] Email verification

---

## Live Classroom Interface
**Estimated Time:** 5–6 days

- [ ] **Classroom Layout Foundation**
  - [ ] Create responsive classroom layout
  - [ ] Implement slide display area
  - [ ] Add video player container
  - [ ] Design chat panel integration

- [ ] **Live Slide Synchronization**
  - [ ] Establish WebSocket connection to `/ws/session/:id`
  - [ ] Implement slide update listener
  - [ ] Add slide navigation controls (instructor only)
  - [ ] Handle connection errors and reconnection

- [ ] **User Presence System**
  - [ ] Implement tab focus/blur detection
  - [ ] Add visibility API monitoring
  - [ ] Create "away" status indicators
  - [ ] Send presence updates to backend

- [ ] **Instructor Controls**
  - [ ] Add slide navigation interface
  - [ ] Implement session start/stop controls
  - [ ] Add participant management view
  - [ ] Create session settings panel

- [ ] **Student View Optimization**
  - [ ] Optimize for read-only slide viewing
  - [ ] Add participation status indicators
  - [ ] Implement attention alerts
  - [ ] Create mobile-friendly layout

---

## Web Video Player
**Estimated Time:** 2–3 days

- [ ] **Video Player Foundation**
  - [ ] Integrate video player component
  - [ ] Implement responsive video container
  - [ ] Add basic playback controls
  - [ ] Test on mobile devices

- [ ] **WebRTC Integration**
  - [ ] Connect to WebRTC signaling server
  - [ ] Implement instructor webcam feed
  - [ ] Add peer connection handling
  - [ ] Handle connection failures gracefully

- [ ] **Fallback Video Support**
  - [ ] Implement recorded session playback
  - [ ] Add video file loading from backend
  - [ ] Create seamless switching between live/recorded
  - [ ] Add video quality controls

- [ ] **Mobile Optimization**
  - [ ] Optimize video player for mobile
  - [ ] Implement touch controls
  - [ ] Add orientation change handling
  - [ ] Test across different screen sizes

---

## Chat System
**Estimated Time:** 2 days

- [ ] **Chat Interface Design**
  - [ ] Create chat panel layout
  - [ ] Implement message display area
  - [ ] Add message input field
  - [ ] Design user identification system

- [ ] **Real-Time Messaging**
  - [ ] Connect to WebSocket `/ws/chat/:session`
  - [ ] Implement message sending
  - [ ] Add message receiving and display
  - [ ] Handle message history loading

- [ ] **Chat Moderation Features**
  - [ ] Add instructor mute controls
  - [ ] Implement message filtering
  - [ ] Create user management for chat
  - [ ] Add chat session logging

- [ ] **Mobile Chat Experience**
  - [ ] Create collapsible chat panel
  - [ ] Implement chat modal for mobile
  - [ ] Add notification badges
  - [ ] Optimize typing experience

---

## User Dashboard
**Estimated Time:** 2 days

- [ ] **Dashboard Layout**
  - [ ] Create responsive dashboard structure
  - [ ] Implement navigation menu
  - [ ] Add user profile section
  - [ ] Design status indicators

- [ ] **Class Management**
  - [ ] Display available classes list
  - [ ] Add class enrollment status
  - [ ] Implement join/launch classroom buttons
  - [ ] Show class schedules and details

- [ ] **Session History**
  - [ ] Create completed sessions view
  - [ ] Add session progress tracking
  - [ ] Display attendance records
  - [ ] Show quiz scores and results

- [ ] **Quick Actions**
  - [ ] Add one-click class joining
  - [ ] Implement upcoming class notifications
  - [ ] Create certificate download shortcuts
  - [ ] Add profile management links

---

## Training Certificate System
**Estimated Time:** 1–1.5 days

- [ ] **Certificate Display**
  - [ ] Create certificate success page
  - [ ] Implement certificate preview
  - [ ] Add certificate details display
  - [ ] Design completion celebration UI

- [ ] **Certificate Download**
  - [ ] Connect to backend certificate API
  - [ ] Implement PDF download functionality
  - [ ] Add download progress indicators
  - [ ] Handle download errors gracefully

- [ ] **Mobile Certificate View**
  - [ ] Optimize certificate display for mobile
  - [ ] Add mobile-friendly download flow
  - [ ] Implement share functionality
  - [ ] Test PDF viewing on mobile browsers

---

## Tab Monitoring & Violation System
**Estimated Time:** 1–2 days

- [ ] **Activity Detection**
  - [ ] Implement tab focus monitoring
  - [ ] Add mouse/keyboard activity tracking
  - [ ] Create idle timeout detection
  - [ ] Monitor window visibility changes

- [ ] **Violation Alerts**
  - [ ] Design warning overlay system
  - [ ] Implement progressive warning levels
  - [ ] Add violation countdown timers
  - [ ] Create return-to-session prompts

- [ ] **Backend Reporting**
  - [ ] Connect to `/api/session/presence` endpoint
  - [ ] Send violation events to backend
  - [ ] Implement attendance tracking
  - [ ] Add violation severity levels

---

## Mobile & Responsive Optimization
**Estimated Time:** 2–3 days

- [ ] **Mobile Layout Optimization**
  - [ ] Implement mobile-first responsive design
  - [ ] Optimize touch interactions
  - [ ] Add swipe gestures where appropriate
  - [ ] Test on various mobile devices

- [ ] **Component Responsiveness**
  - [ ] Ensure all components work on mobile
  - [ ] Implement collapsible navigation
  - [ ] Add mobile-specific UI patterns
  - [ ] Optimize loading performance

- [ ] **Cross-Device Testing**
  - [ ] Test on iOS devices
  - [ ] Test on Android devices
  - [ ] Test on tablets
  - [ ] Verify cross-browser compatibility

---

## Backend Integration Points

### ✅ Implemented

- **Authentication API**
  - `POST /backendapi/register` - User registration
  - `POST /backendapi/login` - User login
  - `GET /backendapi/auth/check` - Verify authentication
  - `POST /backendapi/logout` - Clear JWT token
  - JWT stored in HTTP-only cookies

- **Fortis Payment Gateway**
  - `POST https://api.sandbox.fortis.tech/v1/elements/ticket/intention` - Get client token
  - Client token → Payment form initialization
  - Ticket ID → Payment authorization

- **Course Enrollment** (Ready for backend)
  - `POST /api/course-enrollment` - Process enrollment with ticket ID
  - Expects: Student info, courses, payment ticket
  - Returns: Success/failure, order number

### 🔜 Planned

- [ ] **WebSocket Connections**
  - [ ] `/ws/session/:id` - Slide synchronization
  - [ ] `/ws/chat/:session` - Real-time chat
  - [ ] `/ws/webrtc/:session` - Video signaling

- [ ] **Data Endpoints**
  - [ ] `/api/certificate/:id` - Certificate download
  - [ ] `/api/session/presence` - Attendance tracking
  - [ ] `/api/courses` - Course catalog API
  - [ ] `/api/schedules` - Course schedules API

---

## Development Guidelines

### Code Standards

- **Language:** TypeScript for type safety
- **Style:** Idiomatic SvelteKit patterns
- **Comments:** Explain functionality and why
- **Error Handling:** Comprehensive with logging
- **Concise Code:** Minimal abstractions, easy to understand

### Git Commit Messages

Format: `YYYY-MM-DD: Brief summary`

Example:
```
2025-10-27: Integrate Fortis payment processing into checkout
- Added Fortis CommerceJS SDK integration
- Implemented secure payment form
- Created server-side token retrieval
```

### File Structure

```
src/
├── lib/
│   ├── stores/          # Svelte stores (cart, etc.)
│   └── components/      # Reusable components
├── routes/
│   ├── cart/
│   │   └── checkout/    # Checkout & payment
│   ├── courses/         # Course pages
│   └── +layout.svelte   # Root layout
└── app.html             # HTML template
```

---

## Testing Payment Integration

### Sandbox Testing

1. Start dev server: `npm run dev`
2. Add course to cart
3. Go to checkout: `/cart/checkout`
4. Use test card: `4111111111111111`
5. Expiry: Any future date (e.g., `12/25`)
6. CVV: Any 3 digits (e.g., `123`)
7. Complete form and submit

### Server Logs to Monitor

```
Processing enrollment with Fortis ticket ID: [ticket-id]
Course enrollment successful - Order: [order] Ticket: [ticket]
```

### Common Issues

See `FORTIS_DEBUG_GUIDE.md` for troubleshooting steps.

---

## Documentation

- **`DATA_TRACKING.md`** - Stape/GTM dataLayer events, field mapping, and funnel examples
- **`FORTIS_INTEGRATION.md`** - Complete Fortis integration guide
- **`FORTIS_DEBUG_GUIDE.md`** - Troubleshooting payment issues
- **`FORTIS_SETUP_COMPLETE.md`** - Integration completion summary

---

## Next Steps

### Immediate Priorities

1. **Backend API Endpoint** - Create `/api/course-enrollment` handler
2. **Payment Processing** - Implement Fortis charge with ticket ID
3. **Database Integration** - Store enrollment records
4. **Email Notifications** - Send confirmation emails
5. **Success/Error Pages** - Build enrollment result pages

### Before Production Deployment

- [ ] **Fortis Production Credentials**
  - [ ] Obtain production API keys
  - [ ] Update credentials in server code
  - [ ] Test in production environment

- [ ] **Security Review**
  - [ ] Verify PCI compliance
  - [ ] Test SSL/HTTPS configuration
  - [ ] Review error handling

- [ ] **Performance Testing**
  - [ ] Load testing
  - [ ] Mobile performance
  - [ ] Bundle size optimization

- [ ] **Deployment Configuration**
  - [ ] Configure build process
  - [ ] Set up environment variables
  - [ ] Document deployment steps

---

## Support & Resources

- **Fortis Documentation:** https://docs.fortis.tech
- **SvelteKit Docs:** https://kit.svelte.dev
- **Backend Repository:** [Link to SAPS backend]
- **Issue Tracking:** [Link to issue tracker]

---

## License

[Your License]

---

**Maintained by:** Dave Roberts  
**Last Updated:** 2025-10-27
