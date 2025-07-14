<!-- LoginForm: User login form for SAPS website -->
<script lang="ts">
  // LoginForm: Handles form data from server actions
  import { enhance } from '$app/forms';
  import type { ActionData, PageData } from './$types';

  // Props for server action data and page data
  let { form, data } = $props<{ form?: ActionData; data: PageData }>();

  // Form state variables (pre-filled from server errors)
  let email = form?.email || '';
  let password = form?.password || '';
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
    margin: 0 0.5rem;
  }
  .form-links a:hover {
    text-decoration: underline;
  }
</style>

<!-- LoginForm: Login page content -->
<div class="login-container">
  <div class="card login-card">
    <div class="card-body">
      <h2 class="card-title mb-4 text-center">Login</h2>
      {#if data.registered}
        <div class="alert alert-success" role="alert">
          Registration successful! Please log in with your credentials.
        </div>
      {/if}
      {#if form?.error}
        <div class="alert alert-danger" role="alert">
          {form.error}
        </div>
      {/if}
      <form method="POST" use:enhance novalidate>
        <!-- Email -->
        <div class="mb-3">
          <label for="email" class="form-label">Email</label>
          <input id="email" name="email" class="form-control" type="email" bind:value={email} placeholder="Enter your email" required />
        </div>
        <!-- Password -->
        <div class="mb-3">
          <label for="password" class="form-label">Password</label>
          <input id="password" name="password" class="form-control" type="password" bind:value={password} placeholder="Enter your password" required />
        </div>
        <!-- Submit Button -->
        <button type="submit" class="btn btn-danger w-100">Login</button>
      </form>
      
      <!-- LoginForm: Navigation links below form -->
      <div class="form-links">
        <a href="/auth/registration">Create Account</a>
        <span>|</span>
        <a href="/auth/reset-password">Forgot Password?</a>
      </div>
    </div>
  </div>
</div>
<!-- End LoginForm --> 