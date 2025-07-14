# Frontend Scope of Work – SAPS Training Platform

**Project:** Florida Security Guard Training Platform  
**Frontend Stack:** SvelteKit + Tailwind CSS  
**Development Site:** [https://sapsfrontend.netlify.app/](https://sapsfrontend.netlify.app/)  
**Backend:** Go Fiber + GORM (see backend scope for details)

**Total Estimated Time:** 12–15 working days  
**Last Updated:** [Insert Date]

---

## Project Overview

This scope of work and functional requirements for the frontend system of the TNSAPS Training Platform. We are working toward a seamless, responsive, and mobile-friendly experience that integrates login, classroom functionality, video delivery, chat, tab monitoring, and course certification. We might as well integrate live training classes as well since you are already offering it. 

---

## Authentication & Session Management
**Estimated Time:** 1 day

- [ ] **Login Form Implementation**
  - [ ] Create responsive login form component
  - [ ] Implement form validation
  - [ ] Add error handling and user feedback

- [ ] **Registration Flow**
  - [ ] Build registration form
  - [ ] Implement client-side validation
  - [ ] Connect to backend registration endpoint

- [ ] **JWT Token Management**
  - [ ] Implement secure cookie storage for tokens
  - [ ] Set up automatic token refresh handling
  - [ ] Add token expiration detection

- [ ] **Role-Based Routing**
  - [ ] Implement role detection from JWT
  - [ ] Set up student dashboard redirect
  - [ ] Set up instructor dashboard redirect
  - [ ] Set up admin dashboard redirect

- [ ] **Session Persistence**
  - [ ] Implement session detection on app load
  - [ ] Add logout functionality with token purge
  - [ ] Test session behavior across browser tabs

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

- [ ] **API Authentication**
  - [ ] `/api/login` - User login
  - [ ] `/api/register` - User registration

- [ ] **WebSocket Connections**
  - [ ] `/ws/session/:id` - Slide synchronization
  - [ ] `/ws/chat/:session` - Real-time chat
  - [ ] `/ws/webrtc/:session` - Video signaling

- [ ] **Data Endpoints**
  - [ ] `/api/certificate/:id` - Certificate download
  - [ ] `/api/session/presence` - Attendance tracking

---

## Final Testing & Deployment

- [ ] **End-to-End Testing**
  - [ ] Test complete user workflows
  - [ ] Verify all integrations work
  - [ ] Test error handling scenarios
  - [ ] Validate mobile experience

- [ ] **Performance Optimization**
  - [ ] Optimize bundle size
  - [ ] Implement lazy loading
  - [ ] Add caching strategies
  - [ ] Test loading speeds

- [ ] **Deployment Preparation**
  - [ ] Configure build process
  - [ ] Set up environment variables
  - [ ] Test production deployment
  - [ ] Document deployment process

