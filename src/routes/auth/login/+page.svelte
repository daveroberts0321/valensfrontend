<!-- LoginForm: User login form for SAPS website (Email/Password or Magic Link) -->
<script lang="ts">
  import type { PageData } from './$types';
  import { login } from '$lib/api/auth';
  import { goto } from '$app/navigation';

  // Props for page data
  let { data } = $props<{ data: PageData }>();

  // Form state variables
  let email = $state('');
  let password = $state('');
  let loading = $state(false);
  let error = $state('');

  // Clear error when user starts typing
  function clearError() {
    if (error) {
      error = '';
    }
  }

  // LoginForm: Handle email/password login
  async function handlePasswordLogin(e: Event) {
    e.preventDefault();

    if (!email.trim()) {
      error = 'Please enter your email address';
      return;
    }

    if (!password.trim()) {
      error = 'Please enter your password';
      return;
    }

    // Validate email format
    const emailRegex = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
    if (!emailRegex.test(email)) {
      error = 'Please enter a valid email address';
      return;
    }

    loading = true;
    error = '';

    try {
      console.log('[Login] Attempting email/password login for:', email.toLowerCase().trim());
      const result = await login({
        email: email.toLowerCase().trim(),
        password: password,
        auth_type: 'json'
      });

      console.log('[Login] Login successful:', result);
      console.log('[Login] User role:', result.user?.role);
      console.log('[Login] Cookie should be set by backend (HTTP-only)');
      
      // LoginForm: Redirect any authenticated user to student dashboard
      // Use full page reload to ensure cookie is sent with request
      console.log('[Login] Redirecting to student dashboard');
      
      // Small delay to ensure cookie is fully set before redirect
      setTimeout(() => {
        window.location.replace('/studentdashboard');
      }, 50);
      
      // This should not execute, but just in case
      return;
    } catch (err: any) {
      console.error('[Login] Login error:', err);
      console.error('[Login] Error details:', {
        message: err.message,
        stack: err.stack
      });
      loading = false;
      error = err.message || 'Login failed. Please check your credentials.';
    }
  }
</script>

<style>
  /* LoginForm: Center form and style card */
  .login-container {
    min-height: 60vh;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--light-color, #f8f9fa);
    padding: 2rem 0;
  }
  .login-card {
    max-width: 420px;
    width: 100%;
    margin: 0 auto;
    box-shadow: 0 4px 16px rgba(0,0,0,0.08);
    border-radius: 8px;
    border: none;
  }
  .form-links {
    margin-top: 1.5rem;
    text-align: center;
  }
  .form-links a {
    color: var(--primary-color, #202C54);
    text-decoration: none;
  }
  .form-links a:hover {
    text-decoration: underline;
  }
  .success-icon {
    font-size: 4rem;
    color: #198754;
  }
</style>

<!-- LoginForm: Login page content -->
<div class="login-container">
  <div class="card login-card">
    <div class="card-body">
      <h2 class="card-title mb-4 text-center">Login</h2>

      {#if data.registered}
        <div class="alert alert-success" role="alert">
          Registration successful! You can now log in with your email and password.
        </div>
      {/if}

      <!-- LoginForm: Error display -->
      {#if error}
        <div class="alert alert-danger" role="alert">
          {error}
        </div>
      {/if}

      <!-- LoginForm: Email/Password Login Form -->
      <form onsubmit={handlePasswordLogin} novalidate>
        <!-- Email -->
        <div class="mb-3">
          <label for="email" class="form-label">Email</label>
          <input
            id="email"
            name="email"
            class="form-control form-control-lg"
            type="email"
            bind:value={email}
            oninput={clearError}
            placeholder="Enter your email"
            autocomplete="email"
            disabled={loading}
            required
          />
        </div>

        <!-- Password -->
        <div class="mb-4">
          <label for="password" class="form-label">Password</label>
          <input
            id="password"
            name="password"
            class="form-control form-control-lg"
            type="password"
            bind:value={password}
            oninput={clearError}
            onkeydown={(e) => e.key === 'Enter' && handlePasswordLogin(e)}
            placeholder="Enter your password"
            autocomplete="current-password"
            disabled={loading}
            required
          />
        </div>

        <!-- Submit Button -->
        <button type="submit" class="btn btn-danger btn-lg w-100" disabled={loading || !email.trim() || !password.trim()}>
          {#if loading}
            <span class="spinner-border spinner-border-sm me-2" role="status"></span>
            Logging in...
          {:else}
            <i class="bi bi-box-arrow-in-right me-2"></i>
            Login
          {/if}
        </button>
      </form>

      <!-- LoginForm: Navigation links below form -->
      <div class="form-links">
        <a href="/auth/registration">Create Account</a>
      </div>
    </div>
  </div>
</div>
<!-- End LoginForm -->
