<!-- MagicLinkPage: Magic link validation and redirect -->
<script lang="ts">
  import { onMount } from 'svelte';
  import type { PageData } from './$types';
  
  // MagicLinkPage: Props from server load
  export let data: PageData;
  
  // MagicLinkPage: Component state
  let loading = true;
  let error = data.error || '';
</script>

<svelte:head>
  <title>Validating Magic Link - SAPS Streaming</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">
  <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.2/font/bootstrap-icons.css" rel="stylesheet">
</svelte:head>

<!-- MagicLinkPage: Main container -->
<div class="container mt-5">
  <div class="row justify-content-center">
    <div class="col-12 col-md-6 col-lg-4">
      <div class="card shadow">
        <div class="card-body text-center p-5">
          {#if error}
            <!-- MagicLinkPage: Error display -->
            <div class="mb-4">
              <i class="bi bi-x-circle text-danger" style="font-size: 3rem;"></i>
            </div>
            <h4 class="mb-3">Magic Link Invalid</h4>
            <p class="text-muted mb-4">{error}</p>
            <a href="/stream" class="btn btn-primary">
              <i class="bi bi-arrow-left me-2"></i>
              Back to Login
            </a>
          {:else}
            <!-- MagicLinkPage: Loading state -->
            <div class="mb-4">
              <div class="spinner-border text-primary" role="status" style="width: 3rem; height: 3rem;">
                <span class="visually-hidden">Loading...</span>
              </div>
            </div>
            <h4 class="mb-3">Validating Magic Link...</h4>
            <p class="text-muted">Please wait while we verify your access.</p>
          {/if}
        </div>
      </div>
    </div>
  </div>
</div>

<style>
  /* MagicLinkPage: Custom styles */
  .card {
    border: none;
    border-radius: 12px;
  }
  
  .spinner-border {
    border-width: 0.3rem;
  }
</style>
