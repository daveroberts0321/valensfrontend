<!-- ResetPasswordForm: User password reset form with token -->
<script lang="ts">
  import { resetPassword } from '$lib/api/auth';
  import { goto } from '$app/navigation';
  import { page } from '$app/stores';

  // ResetPasswordForm: Get token from URL query parameter
  const token = $page.url.searchParams.get('token') || '';

  // Form state variables
  let password = $state('');
  let confirmPassword = $state('');
  let loading = $state(false);
  let error = $state('');
  let success = $state(false);

  // ResetPasswordForm: Clear error when user starts typing
  function clearError() {
    if (error) {
      error = '';
    }
  }

  // ResetPasswordForm: Handle password reset
  async function handleResetPassword(e: Event) {
    e.preventDefault();

    if (!token) {
      error = 'Invalid reset link. Please request a new password reset.';
      return;
    }

    if (!password.trim()) {
      error = 'Please enter a new password';
      return;
    }

    if (password.length < 8) {
      error = 'Password must be at least 8 characters';
      return;
    }

    if (password !== confirmPassword) {
      error = 'Passwords do not match';
      return;
    }

    loading = true;
    error = '';
    success = false;

    try {
      await resetPassword({
        token: token,
        password: password
      });

      success = true;
      loading = false;

      // ResetPasswordForm: Redirect to login after 2 seconds
      setTimeout(() => {
        goto('/auth/login');
      }, 2000);
    } catch (err: any) {
      loading = false;
      error = err.message || 'Failed to reset password. The link may have expired.';
    }
  }
</script>

<style>
  /* ResetPasswordForm: Center form and style card */
  .reset-password-container {
    min-height: 60vh;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--light-color, #f8f9fa);
    padding: 2rem 0;
  }
  .reset-password-card {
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

<!-- ResetPasswordForm: Reset password page content -->
<div class="reset-password-container">
  <div class="card reset-password-card">
    <div class="card-body">
      <h2 class="card-title mb-4 text-center">Reset Password</h2>

      {#if !token}
        <!-- ResetPasswordForm: No token error -->
        <div class="alert alert-danger" role="alert">
          Invalid reset link. Please request a new password reset.
        </div>
        <div class="form-links">
          <a href="/auth/forgot-password">Request New Reset Link</a>
          <span class="mx-2">|</span>
          <a href="/auth/login">Back to Login</a>
        </div>
      {:else if success}
        <!-- ResetPasswordForm: Success message -->
        <div class="alert alert-success" role="alert">
          <i class="bi bi-check-circle me-2"></i>
          Password has been reset successfully! Redirecting to login...
        </div>
      {:else}
        <!-- ResetPasswordForm: Error display -->
        {#if error}
          <div class="alert alert-danger" role="alert">
            {error}
          </div>
        {/if}

        <!-- ResetPasswordForm: Password reset form -->
        <form onsubmit={handleResetPassword} novalidate>
          <!-- New Password -->
          <div class="mb-3">
            <label for="password" class="form-label">New Password</label>
            <input
              id="password"
              name="password"
              class="form-control form-control-lg"
              type="password"
              bind:value={password}
              oninput={clearError}
              placeholder="Enter new password"
              autocomplete="new-password"
              disabled={loading}
              required
            />
            <small class="form-text text-muted">
              Password must be at least 8 characters.
            </small>
          </div>

          <!-- Confirm Password -->
          <div class="mb-4">
            <label for="confirmPassword" class="form-label">Confirm Password</label>
            <input
              id="confirmPassword"
              name="confirmPassword"
              class="form-control form-control-lg"
              type="password"
              bind:value={confirmPassword}
              oninput={clearError}
              placeholder="Confirm new password"
              autocomplete="new-password"
              disabled={loading}
              required
            />
          </div>

          <!-- Submit Button -->
          <button type="submit" class="btn btn-danger btn-lg w-100" disabled={loading || !password.trim() || !confirmPassword.trim()}>
            {#if loading}
              <span class="spinner-border spinner-border-sm me-2" role="status"></span>
              Resetting...
            {:else}
              <i class="bi bi-key me-2"></i>
              Reset Password
            {/if}
          </button>
        </form>

        <!-- ResetPasswordForm: Navigation links below form -->
        <div class="form-links">
          <a href="/auth/login">Back to Login</a>
        </div>
      {/if}
    </div>
  </div>
</div>
<!-- End ResetPasswordForm -->
