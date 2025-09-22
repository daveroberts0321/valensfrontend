<!-- StreamLoginPage: Student streaming login interface -->
<script lang="ts">
  import { enhance } from '$app/forms';
  import type { PageData } from './$types';
  
  // StreamLoginPage: Props from server load
  export let data: PageData;
  export let form;
  
  // StreamLoginPage: Form state
  let email = '';
  let studentPw = '';
  let sessionId = data.sessionId;
  let error = data.error || '';
  let loading = false;
  
  // StreamLoginPage: Handle form submission
  function handleSubmit() {
    loading = true;
    error = '';
  }
  
  // StreamLoginPage: Handle form errors
  $: if (form?.error) {
    error = form.error;
    loading = false;
  }
  
  // StreamLoginPage: Clear error when user starts typing
  function clearError() {
    if (error) {
      error = '';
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
          <p class="mb-0 mt-2">Enter your credentials to join the class</p>
        </div>
        
        <div class="card-body p-4">
          <!-- StreamLoginPage: Error display -->
          {#if error}
            <div class="alert alert-danger" role="alert">
              <i class="bi bi-exclamation-triangle me-2"></i>
              {error}
            </div>
          {/if}
          
          <!-- StreamLoginPage: Login form -->
          <form method="POST" use:enhance={handleSubmit}>
            <!-- StreamLoginPage: Session ID (hidden) -->
            <input type="hidden" name="session_id" value={sessionId} />
            
            <!-- StreamLoginPage: Email input -->
            <div class="mb-3">
              <label for="email" class="form-label">
                <i class="bi bi-envelope me-1"></i>
                Email Address
              </label>
              <input 
                type="email" 
                id="email"
                name="email"
                class="form-control" 
                bind:value={email}
                on:input={clearError}
                placeholder="Enter your email address"
                required
                autocomplete="email"
              />
            </div>
            
            <!-- StreamLoginPage: Student password input -->
            <div class="mb-4">
              <label for="student_pw" class="form-label">
                <i class="bi bi-key me-1"></i>
                Student Password
              </label>
              <input 
                type="password" 
                id="student_pw"
                name="student_pw"
                class="form-control" 
                bind:value={studentPw}
                on:input={clearError}
                placeholder="Enter your student password"
                required
                autocomplete="current-password"
              />
              <div class="form-text">
                <i class="bi bi-info-circle me-1"></i>
                Use the password provided by your instructor
              </div>
            </div>
            
            <!-- StreamLoginPage: Submit button -->
            <button 
              type="submit" 
              class="btn btn-primary w-100"
              disabled={loading || !email.trim() || !studentPw.trim()}
            >
              {#if loading}
                <span class="spinner-border spinner-border-sm me-2" role="status"></span>
                Signing In...
              {:else}
                <i class="bi bi-box-arrow-in-right me-2"></i>
                Join Class
              {/if}
            </button>
          </form>
        </div>
        
        <!-- StreamLoginPage: Footer with help -->
        <div class="card-footer text-center text-muted">
          <small>
            <i class="bi bi-question-circle me-1"></i>
            Need help? Contact your instructor or administrator
          </small>
        </div>
      </div>
      
      <!-- StreamLoginPage: Development mode notice -->
      <div class="mt-3 text-center">
        <a href="/stream/classroom/{sessionId}?dev=true" class="btn btn-outline-secondary btn-sm">
          <i class="bi bi-tools me-1"></i>
          Development Mode (No Auth)
        </a>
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
  
  .btn-primary {
    border-radius: 8px;
    padding: 0.75rem;
    font-weight: 500;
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
