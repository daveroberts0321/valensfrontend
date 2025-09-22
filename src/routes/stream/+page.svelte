<!-- StreamPage: Main streaming entry point -->
<script lang="ts">
  import { onMount } from 'svelte';
  import { goto } from '$app/navigation';
  import { page } from '$app/stores';

  // StreamPage: Component state management
  let sessionCode = '';
  let error = '';
  let loading = false;
  
  // StreamPage: Check for URL parameters on mount
  onMount(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const sessionParam = urlParams.get('session');
    const errorParam = urlParams.get('error');
    
    if (sessionParam) {
      sessionCode = sessionParam;
    }
    
    if (errorParam) {
      switch (errorParam) {
        case 'invalid_session':
          error = 'Invalid session ID. Please check your link and try again.';
          break;
        case 'session_not_found':
          error = 'Session not found. The class may have ended or the link may be incorrect.';
          break;
        case 'unauthorized':
          error = 'You are not authorized to access this session.';
          break;
        default:
          error = 'An error occurred. Please try again.';
      }
    }
  });

  // StreamPage: Handle session code submission
  function handleSubmit() {
    if (!sessionCode.trim()) {
      error = 'Please enter a session code';
      return;
    }
    
    // StreamPage: Validate session code format (basic UUID check)
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(sessionCode.trim())) {
      error = 'Invalid session code format. Please check your code and try again.';
      return;
    }
    
    loading = true;
    error = '';
    
    // StreamPage: Navigate to login page
    goto(`/stream/login?sessionId=${sessionCode.trim()}`);
  }

  // StreamPage: Handle Enter key in input
  function handleKeypress(event: KeyboardEvent) {
    if (event.key === 'Enter') {
      handleSubmit();
    }
  }

  // StreamPage: Clear error when user starts typing
  function clearError() {
    if (error) {
      error = '';
    }
  }

  // StreamPage: Go to development mode
  function goToDevMode() {
    if (!sessionCode.trim()) {
      error = 'Please enter a session code first';
      return;
    }
    
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(sessionCode.trim())) {
      error = 'Invalid session code format';
      return;
    }
    
    goto(`/stream/classroom/${sessionCode.trim()}?dev=true`);
  }
</script>

<svelte:head>
  <title>Join Class - SAPS Streaming</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">
  <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.2/font/bootstrap-icons.css" rel="stylesheet">
</svelte:head>

<!-- StreamPage: Main container -->
<div class="container mt-5">
  <div class="row justify-content-center">
    <div class="col-12 col-md-8 col-lg-6">
      <!-- StreamPage: Header -->
      <div class="text-center mb-5">
        <h1 class="display-4 mb-3">
          <i class="bi bi-camera-video text-primary"></i>
          SAPS Streaming
        </h1>
        <p class="lead text-muted">Join your live training session</p>
      </div>

      <!-- StreamPage: Session code entry card -->
      <div class="card shadow-lg">
        <div class="card-header bg-primary text-white text-center">
          <h4 class="mb-0">
            <i class="bi bi-box-arrow-in-right me-2"></i>
            Join Class
          </h4>
        </div>
        
        <div class="card-body p-4">
          <!-- StreamPage: Error display -->
          {#if error}
            <div class="alert alert-danger" role="alert">
              <i class="bi bi-exclamation-triangle me-2"></i>
              {error}
            </div>
          {/if}
          
          <!-- StreamPage: Session code form -->
          <form on:submit|preventDefault={handleSubmit}>
            <div class="mb-4">
              <label for="sessionCode" class="form-label">
                <i class="bi bi-key me-1"></i>
                Session Code
              </label>
              <input 
                type="text" 
                id="sessionCode"
                class="form-control form-control-lg" 
                bind:value={sessionCode}
                on:input={clearError}
                on:keypress={handleKeypress}
                placeholder="Enter your session code"
                required
                autocomplete="off"
                disabled={loading}
              />
              <div class="form-text">
                <i class="bi bi-info-circle me-1"></i>
                Enter the session code provided by your instructor
              </div>
            </div>
            
            <!-- StreamPage: Submit button -->
            <button 
              type="submit" 
              class="btn btn-primary btn-lg w-100 mb-3"
              disabled={loading || !sessionCode.trim()}
            >
              {#if loading}
                <span class="spinner-border spinner-border-sm me-2" role="status"></span>
                Joining...
              {:else}
                <i class="bi bi-box-arrow-in-right me-2"></i>
                Join Class
              {/if}
            </button>
          </form>
          
          <!-- StreamPage: Development mode button -->
          <div class="text-center">
            <button 
              type="button" 
              class="btn btn-outline-secondary"
              on:click={goToDevMode}
              disabled={loading || !sessionCode.trim()}
            >
              <i class="bi bi-tools me-1"></i>
              Development Mode
            </button>
          </div>
        </div>
        
        <!-- StreamPage: Footer with instructions -->
        <div class="card-footer text-center text-muted">
          <small>
            <i class="bi bi-question-circle me-1"></i>
            Need help? Contact your instructor or check your email for the session code
          </small>
        </div>
      </div>
      
      <!-- StreamPage: Features info -->
      <div class="row mt-5">
        <div class="col-12 col-md-4 text-center mb-3">
          <div class="card h-100">
            <div class="card-body">
              <i class="bi bi-camera-video text-primary" style="font-size: 2rem;"></i>
              <h5 class="mt-2">Live Video</h5>
              <p class="text-muted small">Watch your instructor in real-time</p>
            </div>
          </div>
        </div>
        
        <div class="col-12 col-md-4 text-center mb-3">
          <div class="card h-100">
            <div class="card-body">
              <i class="bi bi-file-slides text-success" style="font-size: 2rem;"></i>
              <h5 class="mt-2">Synchronized Slides</h5>
              <p class="text-muted small">Follow along with presentation slides</p>
            </div>
          </div>
        </div>
        
        <div class="col-12 col-md-4 text-center mb-3">
          <div class="card h-100">
            <div class="card-body">
              <i class="bi bi-chat-dots text-info" style="font-size: 2rem;"></i>
              <h5 class="mt-2">Interactive Chat</h5>
              <p class="text-muted small">Ask questions and participate</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

<style>
  /* StreamPage: Custom styles */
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
    font-weight: 500;
  }
  
  .btn-primary:disabled {
    opacity: 0.6;
  }
  
  .alert {
    border-radius: 8px;
    border: none;
  }
  
  /* StreamPage: Mobile optimizations */
  @media (max-width: 768px) {
    .container {
      padding: 1rem;
    }
    
    .card-body {
      padding: 1.5rem;
    }
    
    .display-4 {
      font-size: 2.5rem;
    }
  }
</style>