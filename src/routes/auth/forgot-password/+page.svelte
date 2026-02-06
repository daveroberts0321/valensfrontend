<!-- ForgotPasswordForm: User forgot password form -->
<script lang="ts">
  import { requestPasswordReset } from '$lib/api/auth';

  // Form state variables
  let email = $state('');
  let loading = $state(false);
  let error = $state('');
  let success = $state(false);

  // ForgotPasswordForm: Clear error when user starts typing
  function clearError() {
    if (error) {
      error = '';
    }
  }

  // ForgotPasswordForm: Handle password reset request
  async function handleRequestReset(e: Event) {
    e.preventDefault();

    if (!email.trim()) {
      error = 'Please enter your email address';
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
    success = false;

    try {
      await requestPasswordReset({
        email: email.toLowerCase().trim()
      });

      success = true;
      loading = false;
    } catch (err: any) {
      loading = false;
      error = err.message || 'Failed to send password reset email. Please try again.';
    }
  }
</script>

<style>
  /* ForgotPasswordForm: Center form and style card */
  .forgot-password-container {
    min-height: 60vh;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--light-color, #f8f9fa);
    padding: 2rem 0;
  }
  .forgot-password-card {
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
</style>

<!-- ForgotPasswordForm: Forgot password page content -->
<div class="forgot-password-container">
  <div class="card forgot-password-card">
    <div class="card-body">
      <h2 class="card-title mb-4 text-center">Forgot Password</h2>

      {#if success}
        <!-- ForgotPasswordForm: Success message -->
        <div class="alert alert-success" role="alert">
          <i class="bi bi-check-circle me-2"></i>
          If an account exists with this email, a password reset link has been sent. Please check your email.
        </div>
        <div class="form-links">
          <a href="/auth/login">Back to Login</a>
        </div>
      {:else}
        <!-- ForgotPasswordForm: Error display -->
        {#if error}
          <div class="alert alert-danger" role="alert">
            {error}
          </div>
        {/if}

        <!-- ForgotPasswordForm: Email input form -->
        <form onsubmit={handleRequestReset} novalidate>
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
            <small class="form-text text-muted">
              Enter your email address and we'll send you a link to reset your password.
            </small>
          </div>

          <!-- Submit Button -->
          <button type="submit" class="btn btn-danger btn-lg w-100" disabled={loading || !email.trim()}>
            {#if loading}
              <span class="spinner-border spinner-border-sm me-2" role="status"></span>
              Sending...
            {:else}
              <i class="bi bi-envelope me-2"></i>
              Send Reset Link
            {/if}
          </button>
        </form>

        <!-- ForgotPasswordForm: Navigation links below form -->
        <div class="form-links">
          <a href="/auth/login">Back to Login</a>
        </div>
      {/if}
    </div>
  </div>
</div>
<!-- End ForgotPasswordForm -->
