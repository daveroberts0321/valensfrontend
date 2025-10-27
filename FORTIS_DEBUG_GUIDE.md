# Fortis Payment Form Debug Guide

## Issue: Payment Form Not Rendering

This guide helps debug why the Fortis payment form isn't appearing on the checkout page.

## Quick Debugging Steps

### 1. Check Browser Console

Open your browser's developer console (F12) and look for these log messages:

**Expected Success Flow:**
```
🔍 Checkout page mounted
🔍 Client token: Present
🔍 Fortis environment: sandbox
✅ Fortis CommerceJS script loaded
🔍 Commerce object available: true
🔍 Using client token: 11ee...
🚀 Initializing Fortis Elements...
✅ Fortis Elements object created
✅ Fortis Elements.create() called
✅ Fortis payment form ready
```

**If you see errors, check below for solutions:**

### 2. Common Issues and Solutions

#### Issue: "Client token: Missing"

**Problem:** Server didn't receive or generate the client token

**Check server logs for:**
```
=== FORTIS TOKEN REQUEST ===
Fortis environment: sandbox
Fortis URL: https://api-sandbox.fortis.tech
Location ID: 11ee265c1dcba6269c3a97f4
...
Fortis intention response status: 200
✅ Fortis token retrieved successfully
```

**If status is NOT 200:**
- Check environment variables are set correctly
- Verify Fortis credentials (user-id, user-api-key, developer-id, location-id)
- Check internet connection to Fortis API

**Solution:**
1. Check if `.env` file exists (if using one)
2. Verify credentials in `+page.server.js` lines 5-15
3. Make sure you're using sandbox credentials for testing

#### Issue: "Commerce object available: false"

**Problem:** Fortis CommerceJS script didn't load

**Possible causes:**
- Network connectivity issue
- Blocked by ad blocker or security software
- CDN unavailable

**Solution:**
1. Check network tab for failed requests to `js.fortis.tech`
2. Disable ad blockers temporarily
3. Try different browser
4. Check if firewall is blocking the CDN

#### Issue: Payment form container is empty (no error)

**Problem:** Container exists but Fortis isn't mounting into it

**Check:**
1. The `#payment` div exists in the DOM (inspect element)
2. Client token is valid and not expired
3. Environment setting matches your Fortis account setup

**Solution:**
1. Refresh the page to get a new client token
2. Verify environment: `console.log(fortisEnv)` should show "sandbox" for testing
3. Check that `data.props.clientToken` has a value

### 3. Environment Variable Check

Make sure these are set correctly in your server:

```javascript
// In +page.server.js
FORTIS_ENV = "sandbox"  // NOT "production" for testing
SANDBOX_LOCATION_ID = "11ee265c1dcba6269c3a97f4"
SANDBOX_USER_ID = "11ee265c1ef5ce0a8e20f9c2"
SANDBOX_USER_API_KEY = "11eea5bfb9387494bcfa37a6"
SANDBOX_DEVELOPER_ID = "2HW2cbbd"
SANDBOX_FORTIS_URL = "https://api-sandbox.fortis.tech"
```

### 4. Manual Token Test

Test if you can get a token manually:

```bash
curl -X POST https://api-sandbox.fortis.tech/v1/elements/ticket/intention \
  -H "Content-Type: application/json" \
  -H "user-id: 11ee265c1ef5ce0a8e20f9c2" \
  -H "user-api-key: 11eea5bfb9387494bcfa37a6" \
  -H "developer-id: 2HW2cbbd" \
  -d '{"location_id":"11ee265c1dcba6269c3a97f4"}'
```

**Expected response:**
```json
{
  "data": {
    "client_token": "11ee..."
  }
}
```

### 5. Verify Cart Has Items

The checkout page redirects to `/courses` if the cart is empty. Make sure:
1. You have items in your cart
2. Navigate to `/cart/checkout` with items

### 6. Check Page Structure

The payment form needs this container:
```html
<div id="payment" class="fortis-payment-container">
  <!-- Fortis Elements will mount here -->
</div>
```

Verify it exists: `document.getElementById('payment')`

### 7. Browser Compatibility

Fortis CommerceJS requires:
- Modern browser (Chrome 90+, Firefox 88+, Safari 14+, Edge 90+)
- JavaScript enabled
- Cookies enabled
- Local storage enabled

### 8. Network Issues

If behind a corporate firewall or VPN:
- Fortis CDN might be blocked: `https://js.fortis.tech`
- Fortis API might be blocked: `https://api-sandbox.fortis.tech`
- Check with IT to whitelist these domains

## Debug Mode Console Commands

Run these in browser console while on checkout page:

```javascript
// Check if client token is present
console.log('Client token:', window.client_token);

// Check if Commerce SDK loaded
console.log('Commerce SDK:', window.Commerce ? 'Loaded' : 'Missing');

// Check payment container
console.log('Payment container:', document.getElementById('payment'));

// Check data prop
console.log('Data:', data);
```

## Still Not Working?

### Collect Debug Information

1. **Browser console logs** (copy all messages)
2. **Server logs** (from terminal running `npm run dev`)
3. **Network tab** (check for failed requests)
4. **Screenshots** of any error messages

### Check These Files

1. **`+page.server.js`** - Server-side token generation
2. **`+page.svelte`** - Frontend payment form initialization
3. **Browser DevTools Console** - Runtime errors
4. **Network Tab** - API request/response details

### Contact Support

If still having issues:
1. Check Fortis documentation: https://docs.fortis.tech
2. Verify your Fortis account status
3. Contact Fortis support with your merchant ID

## Success Checklist

Once working, you should see:
- ✅ "Loading secure payment form..." message appears briefly
- ✅ Payment form renders with card input field
- ✅ Sandbox warning badge shows (if in sandbox mode)
- ✅ Console shows all success messages
- ✅ Can enter test card: 4111111111111111

## Next Steps After Form Renders

1. Test with test card: `4111111111111111`
2. Use any future expiry date
3. Use any 3-digit CVV
4. Complete form and verify ticket ID is captured
5. Submit enrollment form
6. Check server logs for enrollment processing

---

**Last Updated:** 2025-10-27  
**Integration Version:** 1.0

