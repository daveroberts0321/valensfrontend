<!-- StreamLoginPage: Student streaming login interface (Email/Password or Magic Link) -->
<script lang="ts">
  import type { PageData } from './$types';
  import { login } from '$lib/api/auth';
  import { goto } from '$app/navigation';

  // StreamLoginPage: Props from server load
  let { data } = $props<{ data: PageData }>();

  import { login } from '$lib/api/auth';
  import { goto } from '$app/navigation';

  // StreamLoginPage: Form state
  let email = $state('');
  let password = $state('');
  let sessionId = $state(data.sessionId);
  let loading = $state(false);
  let error = $state(data.error || '');

  // StreamLoginPage: Clear error when user starts typing
  function clearError() {
    if (error) {
      error = '';
    }
  }

  // StreamLoginPage: Handle email/password login
  async function handleLogin() {
    if (!email.trim()) {
      error = 'Please enter your email address';
      return;
    }

    if (!password.trim()) {
      error = 'Please enter your password';
      return;
    }

    // StreamLoginPage: Validate email format
    const emailRegex = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
    if (!emailRegex.test(email)) {
      error = 'Please enter a valid email address';
      return;
    }

    loading = true;
    error = '';

    try {
      console.log('[Login] Attempting email/password login');
      await login({
        email: email.trim(),
        password: password,
        auth_type: 'json'
      });

      console.log('[Login] Login successful, redirecting to classroom');
      // StreamLoginPage: Redirect to classroom after successful login
      goto(`/stream/classroom/${sessionId}`);
    } catch (err) {
      console.error('[Login] Login error:', err);
      error = err instanceof Error ? err.message : 'Login failed. Please check your credentials.';
    } finally {
      loading = false;
    }
  }

  // StreamLoginPage: Handle email/password login
  async function handleLogin() {
    if (!email.trim()) {
      error = 'Please enter your email address';
      return;
    }

    if (!password.trim()) {
      error = 'Please enter your password';
      return;
    }

    // StreamLoginPage: Validate email format
    const emailRegex = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
    if (!emailRegex.test(email)) {
      error = 'Please enter a valid email address';
      return;
    }

    // StreamLoginPage: Validate sessionId is present
    if (!sessionId || !sessionId.trim()) {
      error = 'Session ID is missing. Please access this page through a valid class link.';
      return;
    }

    loading = true;
    error = '';

    try {
      console.log('[Login] Attempting email/password login');
      await login({
        email: email.trim(),
        password: password,
        auth_type: 'json'
      });

      console.log('[Login] Login successful, redirecting to classroom');
      // StreamLoginPage: Redirect to classroom after successful login
      goto(`/stream/classroom/${sessionId}`);
    } catch (err) {
      console.error('[Login] Login error:', err);
      error = err instanceof Error ? err.message : 'Login failed. Please check your credentials.';
    } finally {
      loading = false;
    }
  }
</script>

<svelte:head>
  <title>{data.title}</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">
  <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.2/font/bootstrap-icons.css" rel="stylesheet">
</svelte:head>

<!-- StreamLoginPage: Main login container -->
<div class="container mt-5">
  <div class="row justify-content-center">
    <div class="col-12 col-md-6 col-lg-4">
      <!-- StreamLoginPage: Login card -->
      <div class="card shadow">
        <div class="card-header bg-primary text-white text-center">
          <h4 class="mb-0">
            <i class="bi bi-person-circle me-2"></i>
            Student Login
          </h4>
          <p class="mb-0 mt-2">Login to join your class session</p>
        </div>

        <div class="card-body p-4">
      {#if false}
            <!-- StreamLoginPage: Success message -->
            <div class="text-center py-3">
              <div class="mb-4">
                <i class="bi bi-envelope-check text-success" style="font-size: 4rem;"></i>
              </div>
              <h5 class="mb-3">Check Your Email</h5>
              <p class="text-muted mb-4">
                We've sent a magic link to <strong>{email}</strong>.
                Click the link in the email to join this session.
              </p>
              <div class="alert alert-info small" role="alert">
                <i class="bi bi-info-circle me-2"></i>
                The link will expire in 24 hours. You must be logged in to use the magic link. Check your spam folder if you don't see the email.
              </div>
              <button
                type="button"
                class="btn btn-outline-primary mt-2"
                onclick={() => { magicLinkSuccess = false; }}
              >
                <i class="bi bi-arrow-left me-2"></i>
                Back to Login
              </button>
            </div>
          {:else}
            <!-- StreamLoginPage: Error display -->
            {#if error}
              <div class="alert alert-danger" role="alert">
                <i class="bi bi-exclamation-triangle me-2"></i>
                {error}
              </div>
            {/if}

            <!-- StreamLoginPage: Email/Password Login Form -->
            <form onsubmit={(e) => { e.preventDefault(); handleLogin(); }}>
              <!-- StreamLoginPage: Email input -->
              <div class="mb-3">
                <label for="email" class="form-label">
                  <i class="bi bi-envelope me-1"></i>
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  class="form-control form-control-lg"
                  bind:value={email}
                  oninput={clearError}
                  placeholder="Enter your email address"
                  autocomplete="email"
                  disabled={loading}
                  required
                />
              </div>

              <!-- StreamLoginPage: Password input -->
              <div class="mb-4">
                <label for="password" class="form-label">
                  <i class="bi bi-lock me-1"></i>
                  Password
                </label>
                <input
                  type="password"
                  id="password"
                  class="form-control form-control-lg"
                  bind:value={password}
                  oninput={clearError}
                  onkeydown={(e) => e.key === 'Enter' && handleLogin()}
                  placeholder="Enter your password"
                  autocomplete="current-password"
                  disabled={loading}
                  required
                />
              </div>

              <!-- StreamLoginPage: Submit button -->
              <button
                type="submit"
                class="btn btn-primary btn-lg w-100"
                disabled={loading || !email.trim() || !password.trim()}
              >
                {#if loading}
                  <span class="spinner-border spinner-border-sm me-2" role="status"></span>
                  Logging in...
                {:else}
                  <i class="bi bi-box-arrow-in-right me-2"></i>
                  Login
                {/if}
              </button>
            </form>
          {/if}
        </div>

        <!-- StreamLoginPage: Footer with help -->
        <div class="card-footer text-center text-muted">
          <small>
            <i class="bi bi-question-circle me-1"></i>
            Need help? Contact your instructor or administrator
          </small>
        </div>
      </div>
    </div>
  </div>
</div>

<style>
  /* StreamLoginPage: Custom styles */
  .card {
    border: none;
    border-radius: 12px;
  }

  .card-header {
    border-radius: 12px 12px 0 0 !important;
    border: none;
  }

  .form-control:focus {
    border-color: #0d6efd;
    box-shadow: 0 0 0 0.2rem rgba(13, 110, 253, 0.25);
  }

  .form-control-lg {
    padding: 0.75rem 1rem;
    font-size: 1.1rem;
  }

  .btn-primary {
    border-radius: 8px;
    font-weight: 500;
  }

  .btn-lg {
    padding: 0.85rem 1.5rem;
  }

  .btn-primary:disabled {
    opacity: 0.6;
  }

  .alert {
    border-radius: 8px;
    border: none;
  }

  /* StreamLoginPage: Mobile optimizations */
  @media (max-width: 768px) {
    .container {
      padding: 1rem;
    }

    .card-body {
      padding: 1.5rem;
    }
  }
</style>
