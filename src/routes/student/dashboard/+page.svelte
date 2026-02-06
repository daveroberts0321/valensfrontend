<!-- StudentDashboard: Student dashboard page showing active sessions, certifications, and messages -->
<script lang="ts">
  import type { PageData } from './$types';
  import { logout } from '$lib/api/auth';
  import { goto } from '$app/navigation';

  // StudentDashboard: Props from server load
  let { data } = $props<{ data: PageData }>();

  // StudentDashboard: Handle logout
  async function handleLogout() {
    try {
      await logout();
      goto('/auth/login');
    } catch {
      // Logout error - redirect anyway
      goto('/auth/login');
    }
  }
</script>

<svelte:head>
  <title>{data.title}</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">
  <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.2/font/bootstrap-icons.css" rel="stylesheet">
</svelte:head>

<!-- StudentDashboard: Main dashboard container -->
<div class="container mt-4">
  <div class="row">
    <div class="col-12">
      <!-- StudentDashboard: Dashboard header -->
      <div class="d-flex justify-content-between align-items-center mb-4">
        <h1 class="h3 mb-0">
          <i class="bi bi-speedometer2 me-2"></i>
          Student Dashboard
        </h1>
        <button class="btn btn-outline-danger" onclick={handleLogout}>
          <i class="bi bi-box-arrow-right me-2"></i>
          Logout
        </button>
      </div>

      <!-- StudentDashboard: Welcome message -->
      {#if data.user}
        <div class="alert alert-info" role="alert">
          <i class="bi bi-person-circle me-2"></i>
          Welcome, <strong>{data.user.email}</strong>!
        </div>
      {/if}

      <div class="row">
        <!-- StudentDashboard: Active Sessions Card -->
        <div class="col-md-6 mb-4">
          <div class="card h-100">
            <div class="card-header bg-primary text-white">
              <h5 class="mb-0">
                <i class="bi bi-camera-video me-2"></i>
                Active Sessions
              </h5>
            </div>
            <div class="card-body">
              <p class="text-muted">Your active class sessions will appear here.</p>
              <p class="small text-muted mb-0">
                <i class="bi bi-info-circle me-1"></i>
                Check back soon for upcoming sessions.
              </p>
            </div>
          </div>
        </div>

        <!-- StudentDashboard: Certifications Card -->
        <div class="col-md-6 mb-4">
          <div class="card h-100">
            <div class="card-header bg-success text-white">
              <h5 class="mb-0">
                <i class="bi bi-award me-2"></i>
                Certifications
              </h5>
            </div>
            <div class="card-body">
              <p class="text-muted">Your certifications will appear here.</p>
              <p class="small text-muted mb-0">
                <i class="bi bi-info-circle me-1"></i>
                Complete courses to earn certifications.
              </p>
            </div>
          </div>
        </div>

        <!-- StudentDashboard: Messages Card -->
        <div class="col-12 mb-4">
          <div class="card">
            <div class="card-header bg-warning text-dark">
              <h5 class="mb-0">
                <i class="bi bi-envelope me-2"></i>
                Messages from Staff
              </h5>
            </div>
            <div class="card-body">
              <p class="text-muted">Messages from SAPS staff will appear here.</p>
              <p class="small text-muted mb-0">
                <i class="bi bi-info-circle me-1"></i>
                Check back regularly for important updates.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

<style>
  /* StudentDashboard: Custom styles */
  .card {
    border: none;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  }

  .card-header {
    border-radius: 8px 8px 0 0 !important;
    border: none;
  }
</style>
