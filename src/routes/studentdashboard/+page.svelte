<!-- StudentDashboardPortal: Comprehensive student portal for streaming and information -->
<script lang="ts">
  import type { PageData } from './$types';
  import { logout } from '$lib/api/auth';
  import { goto } from '$app/navigation';

  // StudentDashboardPortal: Props from server load
  let { data } = $props<{ data: PageData }>();

  // StudentDashboardPortal: Handle logout
  async function handleLogout() {
    try {
      await logout();
      goto('/auth/login');
    } catch (err) {
      console.error('Logout error:', err);
    }
  }

  // StudentDashboardPortal: Format date for display
  function formatDate(dateString: string): string {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit'
    });
  }

  // StudentDashboardPortal: Join streaming session
  function joinSession(sessionId: string) {
    goto(`/stream/login?sessionId=${sessionId}`);
  }
</script>

<svelte:head>
  <title>{data.title}</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">
  <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.2/font/bootstrap-icons.css" rel="stylesheet">
</svelte:head>

<!-- StudentDashboardPortal: Main dashboard container -->
<div class="container-fluid mt-4">
  <div class="row">
    <div class="col-12">
      <!-- StudentDashboardPortal: Dashboard header -->
      <div class="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 class="h3 mb-0">
            <i class="bi bi-speedometer2 me-2"></i>
            Student Portal
          </h1>
          {#if data.user}
            <p class="text-muted mb-0">
              Welcome, <strong>{data.user.email}</strong>
            </p>
          {/if}
        </div>
        <button class="btn btn-outline-danger" onclick={handleLogout}>
          <i class="bi bi-box-arrow-right me-2"></i>
          Logout
        </button>
      </div>

      <div class="row">
        <!-- StudentDashboardPortal: Active Streaming Sessions -->
        <div class="col-lg-8 mb-4">
          <div class="card h-100">
            <div class="card-header bg-primary text-white">
              <h5 class="mb-0">
                <i class="bi bi-camera-video me-2"></i>
                Active Streaming Sessions
              </h5>
            </div>
            <div class="card-body">
              {#if data.activeSessions && data.activeSessions.length > 0}
                <div class="list-group">
                  {#each data.activeSessions as session}
                    <div class="list-group-item">
                      <div class="d-flex justify-content-between align-items-start">
                        <div class="flex-grow-1">
                          <h6 class="mb-1">{session.title || session.class_title || 'Untitled Session'}</h6>
                          <p class="mb-1 text-muted small">
                            {#if session.start_time}
                              Starts: {formatDate(session.start_time)}
                            {/if}
                            {#if session.status}
                              <span class="badge bg-{session.status === 'live' ? 'success' : 'warning'} ms-2">
                                {session.status}
                              </span>
                            {/if}
                          </p>
                        </div>
                        {#if session.id}
                          <button 
                            class="btn btn-sm btn-primary"
                            onclick={() => joinSession(session.id)}
                          >
                            <i class="bi bi-box-arrow-in-right me-1"></i>
                            Join
                          </button>
                        {/if}
                      </div>
                    </div>
                  {/each}
                </div>
              {:else}
                <p class="text-muted mb-0">
                  <i class="bi bi-info-circle me-1"></i>
                  No active streaming sessions at this time. Check back soon for upcoming classes.
                </p>
              {/if}
            </div>
          </div>
        </div>

        <!-- StudentDashboardPortal: Student Information Sidebar -->
        <div class="col-lg-4 mb-4">
          <!-- StudentDashboardPortal: Enrollments Card -->
          <div class="card mb-4">
            <div class="card-header bg-success text-white">
              <h5 class="mb-0">
                <i class="bi bi-book me-2"></i>
                My Enrollments
              </h5>
            </div>
            <div class="card-body">
              {#if data.enrollments && data.enrollments.length > 0}
                <div class="list-group list-group-flush">
                  {#each data.enrollments.slice(0, 5) as enrollment}
                    <div class="list-group-item px-0">
                      <h6 class="mb-1">{enrollment.class_title || enrollment.class_name || 'Course'}</h6>
                      <p class="mb-0 small text-muted">
                        {#if enrollment.enrollment_status}
                          Status: <span class="badge bg-secondary">{enrollment.enrollment_status}</span>
                        {/if}
                      </p>
                    </div>
                  {/each}
                </div>
                {#if data.enrollments.length > 5}
                  <a href="/courses" class="btn btn-sm btn-outline-success mt-2 w-100">
                    View All ({data.enrollments.length})
                  </a>
                {/if}
              {:else}
                <p class="text-muted mb-0 small">
                  <i class="bi bi-info-circle me-1"></i>
                  You haven't enrolled in any courses yet.
                </p>
                <a href="/courses" class="btn btn-sm btn-success mt-2 w-100">
                  Browse Courses
                </a>
              {/if}
            </div>
          </div>

          <!-- StudentDashboardPortal: Certifications Card -->
          <div class="card mb-4">
            <div class="card-header bg-warning text-dark">
              <h5 class="mb-0">
                <i class="bi bi-award me-2"></i>
                Certifications
              </h5>
            </div>
            <div class="card-body">
              {#if data.certifications && data.certifications.length > 0}
                <div class="list-group list-group-flush">
                  {#each data.certifications as cert}
                    <div class="list-group-item px-0">
                      <h6 class="mb-1">{cert.name || cert.title || 'Certification'}</h6>
                      <p class="mb-0 small text-muted">
                        {#if cert.issued_date}
                          Issued: {formatDate(cert.issued_date)}
                        {/if}
                      </p>
                    </div>
                  {/each}
                </div>
              {:else}
                <p class="text-muted mb-0 small">
                  <i class="bi bi-info-circle me-1"></i>
                  Complete courses to earn certifications.
                </p>
              {/if}
            </div>
          </div>
        </div>

        <!-- StudentDashboardPortal: Quick Actions -->
        <div class="col-12 mb-4">
          <div class="card">
            <div class="card-header bg-info text-white">
              <h5 class="mb-0">
                <i class="bi bi-lightning-charge me-2"></i>
                Quick Actions
              </h5>
            </div>
            <div class="card-body">
              <div class="row">
                <div class="col-md-3 mb-2">
                  <a href="/courses" class="btn btn-outline-primary w-100">
                    <i class="bi bi-book me-2"></i>
                    Browse Courses
                  </a>
                </div>
                <div class="col-md-3 mb-2">
                  <a href="/cart" class="btn btn-outline-primary w-100">
                    <i class="bi bi-cart me-2"></i>
                    View Cart
                  </a>
                </div>
                <div class="col-md-3 mb-2">
                  <a href="/contact" class="btn btn-outline-primary w-100">
                    <i class="bi bi-envelope me-2"></i>
                    Contact Support
                  </a>
                </div>
                <div class="col-md-3 mb-2">
                  <button class="btn btn-outline-primary w-100" onclick={handleLogout}>
                    <i class="bi bi-box-arrow-right me-2"></i>
                    Logout
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

<style>
  /* StudentDashboardPortal: Custom styles */
  .card {
    border: none;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  }

  .card-header {
    border-radius: 8px 8px 0 0 !important;
    border: none;
  }

  .list-group-item {
    border-left: none;
    border-right: none;
  }

  .list-group-item:first-child {
    border-top: none;
  }

  .list-group-item:last-child {
    border-bottom: none;
  }
</style>
