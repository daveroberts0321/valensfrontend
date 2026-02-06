<!-- StudentDashboardPortal: Comprehensive student portal for streaming and information -->
<script lang="ts">
  import type { PageData } from './$types';
  import { logout } from '$lib/api/auth';
  import { goto, invalidate } from '$app/navigation';
  import { onMount, onDestroy } from 'svelte';
  import { sessionNotificationStore, hasLiveSessions, type SessionNotification } from '$lib/stores/sessionNotificationStore';

  // StudentDashboardPortal: Props from server load
  let { data } = $props<{ data: PageData }>();

  // StudentDashboardPortal: Live notification state
  let showNotificationBanner = $state(false);
  let latestNotification = $state<SessionNotification | null>(null);
  let notificationTimeout: ReturnType<typeof setTimeout> | null = null;

  // StudentDashboardPortal: Track last seen notification to prevent loops
  let lastSeenNotificationTimestamp = $state(0);

  // StudentDashboardPortal: Subscribe to session notifications
  $effect(() => {
    const notifications = $sessionNotificationStore.notifications;
    if (notifications.length > 0 && notifications[0].type === 'session_live') {
      const notification = notifications[0];
      // Only process if this is a new notification (prevent infinite loop)
      if (notification.timestamp > lastSeenNotificationTimestamp) {
        lastSeenNotificationTimestamp = notification.timestamp;
        
        // Show banner for new live session notification
        latestNotification = notification;
        showNotificationBanner = true;
        
        // Auto-hide after 30 seconds
        if (notificationTimeout) clearTimeout(notificationTimeout);
        notificationTimeout = setTimeout(() => {
          showNotificationBanner = false;
        }, 30000);

        // Invalidate page data to refresh from server (but don't call sessionNotificationStore.refresh)
        invalidate('/studentdashboard');
      }
    }
  });

  // StudentDashboardPortal: Debug panel visibility
  let showDebugPanel = $state(false);

  // StudentDashboardPortal: Connect to WebSocket on mount
  // StudentDashboardPortal: Connect to session notifications on mount
  onMount(() => {
    if (data.user?.id) {
      sessionNotificationStore.connect(data.user.id);
    }
  });

  // StudentDashboardPortal: Disconnect WebSocket on unmount
  onDestroy(() => {
    sessionNotificationStore.disconnect();
    if (notificationTimeout) clearTimeout(notificationTimeout);
  });

  // StudentDashboardPortal: Handle logout
  async function handleLogout() {
    try {
      sessionNotificationStore.disconnect();
      await logout();
      goto('/auth/login');
    } catch {
      // Logout error - redirect anyway
      goto('/auth/login');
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

  // StudentDashboardPortal: Dismiss notification banner
  function dismissNotification() {
    showNotificationBanner = false;
    if (notificationTimeout) clearTimeout(notificationTimeout);
  }

  // StudentDashboardPortal: Join from notification
  function joinFromNotification() {
    if (latestNotification?.session_id) {
      joinSession(latestNotification.session_id);
    }
  }

  // StudentDashboardPortal: Refresh dashboard data
  let refreshing = $state(false);
  async function refreshDashboard() {
    refreshing = true;
    try {
      // Reload the page data
      await invalidate('/studentdashboard');
      // Also refresh WebSocket data
      sessionNotificationStore.refresh();
    } catch {
      // Error refreshing dashboard
    } finally {
      refreshing = false;
    }
  }

  // StudentDashboardPortal: Session type for merged sessions
  interface MergedSession {
    id: string;
    title?: string;
    class_title?: string;
    class_thumbnail?: string;
    status?: string;
    start_time?: string;
    is_available?: boolean;
    playback_url?: string;
  }

  // StudentDashboardPortal: Merge server sessions with WebSocket live sessions
  let mergedSessions = $derived.by(() => {
    const serverSessions: MergedSession[] = data.activeSessions || [];
    const wsSessions = $sessionNotificationStore.liveSessions || [];
    
    // Create map of server sessions by ID
    const sessionMap = new Map<string, MergedSession>(serverSessions.map((s) => [s.id, {...s}]));
    
    // Add WebSocket live sessions that aren't in server data
    wsSessions.forEach((ws) => {
      if (ws.session_id && !sessionMap.has(ws.session_id)) {
        sessionMap.set(ws.session_id, {
          id: ws.session_id,
          title: ws.session_title,
          class_title: ws.class_title,
          class_thumbnail: ws.class_thumbnail,
          status: 'live',
          start_time: ws.start_time,
          is_available: true,
          playback_url: ws.playback_url
        });
      } else if (ws.session_id && sessionMap.has(ws.session_id)) {
        // Update existing session to live status
        const existing = sessionMap.get(ws.session_id);
        if (existing) {
          existing.status = 'live';
          existing.is_available = true;
        }
      }
    });
    
    return Array.from(sessionMap.values());
  });
</script>

<svelte:head>
  <title>{data.title}</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">
  <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.2/font/bootstrap-icons.css" rel="stylesheet">
</svelte:head>

<!-- StudentDashboardPortal: Live session notification banner -->
{#if showNotificationBanner && latestNotification}
  <div class="notification-banner alert alert-success alert-dismissible fade show m-3 shadow-lg" role="alert">
    <div class="d-flex align-items-center justify-content-between">
      <div class="d-flex align-items-center">
        <div class="live-pulse me-3">
          <i class="bi bi-broadcast fs-4"></i>
        </div>
        <div>
          <strong class="d-block">{latestNotification.message}</strong>
          <small class="text-muted">
            {latestNotification.class_title} - Click "Join Now" to enter the classroom
          </small>
        </div>
      </div>
      <div class="d-flex gap-2">
        <button class="btn btn-success btn-sm" onclick={joinFromNotification}>
          <i class="bi bi-box-arrow-in-right me-1"></i>
          Join Now
        </button>
        <button type="button" class="btn-close" onclick={dismissNotification} aria-label="Close"></button>
      </div>
    </div>
  </div>
{/if}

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
              <!-- StudentDashboardPortal: WebSocket connection status indicator -->
              {#if $sessionNotificationStore.connected}
                <span class="badge bg-success ms-2" title="Connected for live updates">
                  <i class="bi bi-wifi me-1"></i>Live
                </span>
              {:else}
                <span class="badge bg-secondary ms-2" title="Connecting...">
                  <i class="bi bi-wifi-off me-1"></i>Offline
                </span>
              {/if}
            </p>
          {/if}
        </div>
        {#if data.user}
          <!-- StudentDashboardPortal: User action buttons - visible when logged in -->
          <div class="d-flex gap-2">
            <button 
              class="btn btn-outline-primary" 
              onclick={refreshDashboard}
              disabled={refreshing}
            >
              <i class="bi bi-arrow-clockwise me-2 {refreshing ? 'spinning' : ''}"></i>
              {refreshing ? 'Refreshing...' : 'Refresh'}
            </button>
            <a href="/auth/forgot-password" class="btn btn-outline-secondary">
              <i class="bi bi-key me-2"></i>
              Change Password
            </a>
            <button class="btn btn-outline-danger" onclick={handleLogout}>
              <i class="bi bi-box-arrow-right me-2"></i>
              Logout
            </button>
            <button 
              class="btn btn-outline-dark btn-sm" 
              onclick={() => showDebugPanel = !showDebugPanel}
              title="Toggle Debug Panel"
              aria-label="Toggle Debug Panel"
            >
              <i class="bi bi-bug"></i>
            </button>
          </div>
        {/if}
      </div>

      <!-- StudentDashboardPortal: Debug Panel -->
      {#if showDebugPanel}
        <div class="card mb-4 border-warning">
          <div class="card-header bg-warning text-dark d-flex justify-content-between align-items-center">
            <h6 class="mb-0">
              <i class="bi bi-bug me-2"></i>
              WebSocket Debug Panel
            </h6>
            <div class="d-flex gap-2">
              <button class="btn btn-sm btn-outline-dark" onclick={() => sessionNotificationStore.requestDebug()}>
                Request Debug
              </button>
              <button class="btn btn-sm btn-outline-dark" onclick={() => sessionNotificationStore.refresh()}>
                Refresh
              </button>
              {#if !$sessionNotificationStore.connected && data.user?.id}
                <button class="btn btn-sm btn-success" onclick={() => sessionNotificationStore.connect(data.user.id)}>
                  Reconnect
                </button>
              {/if}
            </div>
          </div>
          <div class="card-body">
            <div class="row">
              <div class="col-md-4">
                <h6>Connection State</h6>
                <ul class="list-unstyled small">
                  <li><strong>Connected:</strong> <span class="badge bg-{$sessionNotificationStore.connected ? 'success' : 'danger'}">{$sessionNotificationStore.connected}</span></li>
                  <li><strong>Connecting:</strong> {$sessionNotificationStore.connecting}</li>
                  <li><strong>User ID:</strong> <code>{$sessionNotificationStore.lastConnectedUserId || 'N/A'}</code></li>
                  <li><strong>WS URL:</strong> <code class="text-break" style="font-size: 0.7rem;">{$sessionNotificationStore.wsUrl || 'N/A'}</code></li>
                  <li><strong>Error:</strong> <span class="text-danger">{$sessionNotificationStore.error || 'None'}</span></li>
                </ul>
              </div>
              <div class="col-md-4">
                <h6>Data State</h6>
                <ul class="list-unstyled small">
                  <li><strong>data.user?.id:</strong> <code>{data.user?.id || 'undefined'}</code></li>
                  <li><strong>data.user?.email:</strong> {data.user?.email || 'undefined'}</li>
                  <li><strong>Live Sessions:</strong> {$sessionNotificationStore.liveSessions.length}</li>
                  <li><strong>Notifications:</strong> {$sessionNotificationStore.notifications.length}</li>
                  <li><strong>Server Sessions:</strong> {data.activeSessions?.length || 0}</li>
                  <li><strong>Merged Sessions:</strong> {mergedSessions.length}</li>
                </ul>
              </div>
              <div class="col-md-4">
                <h6>Live Sessions from WS</h6>
                {#if $sessionNotificationStore.liveSessions.length > 0}
                  <ul class="list-unstyled small">
                    {#each $sessionNotificationStore.liveSessions as session}
                      <li><code>{session.session_id?.substring(0, 8)}...</code> - {session.class_title}</li>
                    {/each}
                  </ul>
                {:else}
                  <p class="text-muted small">No live sessions</p>
                {/if}
              </div>
            </div>
            <hr>
            <h6>Debug Logs (Last 20)</h6>
            <div class="bg-dark text-light p-2 rounded" style="max-height: 200px; overflow-y: auto; font-family: monospace; font-size: 0.75rem;">
              {#if $sessionNotificationStore.debugLogs.length > 0}
                {#each $sessionNotificationStore.debugLogs.slice(0, 20) as log}
                  <div class="text-{log.type === 'error' ? 'danger' : log.type === 'received' ? 'info' : log.type === 'sent' ? 'success' : 'light'}">
                    [{log.timestamp.toLocaleTimeString()}] [{log.type.toUpperCase()}] {log.message}
                  </div>
                {/each}
              {:else}
                <div class="text-muted">No logs yet</div>
              {/if}
            </div>
          </div>
        </div>
      {/if}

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
              <!-- StudentDashboardPortal: Display merged sessions from server and WebSocket -->
              {#if mergedSessions.length > 0}
                <div class="row g-3">
                  {#each mergedSessions as session}
                    <div class="col-md-6">
                      <div class="card border-0 shadow-sm h-100">
                        {#if session.class_thumbnail}
                          <img 
                            src={session.class_thumbnail} 
                            class="card-img-top" 
                            alt={session.class_title || 'Course thumbnail'}
                            style="height: 180px; object-fit: cover;"
                            onerror={(e) => {
                              const img = e.target as HTMLImageElement;
                              if (img) img.src = 'https://via.placeholder.com/400x180?text=Course+Image';
                            }}
                          />
                        {:else}
                          <div class="card-img-top bg-secondary d-flex align-items-center justify-content-center" style="height: 180px;">
                            <i class="bi bi-camera-video text-white" style="font-size: 3rem;"></i>
                          </div>
                        {/if}
                        <div class="card-body d-flex flex-column">
                          <h6 class="card-title mb-2">{session.class_title || session.title || 'Untitled Session'}</h6>
                          {#if session.title && session.title !== session.class_title}
                            <p class="text-muted small mb-2">{session.title}</p>
                          {/if}
                          <div class="mb-2">
                            {#if session.start_time}
                              <small class="text-muted d-block">
                                <i class="bi bi-calendar-event me-1"></i>
                                {formatDate(session.start_time)}
                              </small>
                            {/if}
                            {#if session.status}
                              <span class="badge bg-{session.status === 'live' ? 'success' : session.status === 'scheduled' ? 'warning' : 'secondary'} mt-1">
                                {session.status === 'live' ? 'Live Now' : session.status === 'scheduled' ? 'Upcoming' : session.status}
                              </span>
                            {/if}
                          </div>
                          <div class="mt-auto">
                            {#if session.is_available && session.id}
                              <button 
                                class="btn btn-primary w-100"
                                onclick={() => joinSession(session.id)}
                              >
                                <i class="bi bi-box-arrow-in-right me-1"></i>
                                {session.status === 'live' ? 'Join Now' : 'Join Session'}
                              </button>
                            {:else if session.id}
                              <button 
                                class="btn btn-outline-secondary w-100"
                                disabled
                              >
                                <i class="bi bi-clock me-1"></i>
                                Not Available Yet
                              </button>
                            {/if}
                          </div>
                        </div>
                      </div>
                    </div>
                  {/each}
                </div>
              {:else}
                <div class="text-center py-5">
                  <i class="bi bi-camera-video text-muted" style="font-size: 3rem;"></i>
                  <p class="text-muted mt-3 mb-0">
                    No active streaming sessions at this time.
                    {#if $sessionNotificationStore.connected}
                      <br><small class="text-success"><i class="bi bi-wifi me-1"></i>You'll be notified when a class goes live.</small>
                    {:else}
                      <br><small>Check back soon for upcoming classes.</small>
                    {/if}
                  </p>
                </div>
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
                      <div class="d-flex align-items-start">
                        {#if enrollment.class_thumbnail}
                          <img 
                            src={enrollment.class_thumbnail} 
                            alt={enrollment.class_title || 'Course'}
                            class="rounded me-2"
                            style="width: 50px; height: 50px; object-fit: cover;"
                            onerror={(e) => {
                              const img = e.target as HTMLImageElement;
                              if (img) img.src = 'https://via.placeholder.com/50?text=Course';
                            }}
                          />
                        {/if}
                        <div class="flex-grow-1">
                          <h6 class="mb-1 small">{enrollment.class_title || enrollment.class_name || 'Course'}</h6>
                          <p class="mb-0 small text-muted">
                            {#if enrollment.enrollment_status}
                              <span class="badge bg-{enrollment.enrollment_status === 'confirmed' ? 'success' : 'secondary'}">
                                {enrollment.enrollment_status}
                              </span>
                            {/if}
                            {#if enrollment.start_date}
                              <small class="d-block mt-1">
                                <i class="bi bi-calendar me-1"></i>
                                {formatDate(enrollment.start_date)}
                              </small>
                            {/if}
                          </p>
                        </div>
                      </div>
                    </div>
                  {/each}
                </div>
                {#if data.enrollments.length > 5}
                  <a href="/courses" class="btn btn-sm btn-outline-success mt-2 w-100">
                    View All ({data.enrollments.length})
                  </a>
                {/if}
              {:else}
                <div class="text-center py-3">
                  <i class="bi bi-book text-muted" style="font-size: 2rem;"></i>
                  <p class="text-muted mb-0 small mt-2">
                    You haven't enrolled in any courses yet.
                  </p>
                  <a href="/courses" class="btn btn-sm btn-success mt-3 w-100">
                    Browse Courses
                  </a>
                </div>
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

  .spinning {
    animation: spin 1s linear infinite;
  }

  @keyframes spin {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }

  /* StudentDashboardPortal: Live notification banner styles */
  .notification-banner {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 1050;
    border-radius: 0;
    border: none;
    border-bottom: 3px solid #198754;
    animation: slideDown 0.3s ease-out;
  }

  @keyframes slideDown {
    from {
      transform: translateY(-100%);
      opacity: 0;
    }
    to {
      transform: translateY(0);
      opacity: 1;
    }
  }

  /* StudentDashboardPortal: Live pulse animation */
  .live-pulse {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    background-color: rgba(25, 135, 84, 0.2);
    border-radius: 50%;
    animation: pulse 2s infinite;
  }

  .live-pulse i {
    color: #198754;
  }

  @keyframes pulse {
    0% {
      box-shadow: 0 0 0 0 rgba(25, 135, 84, 0.4);
    }
    70% {
      box-shadow: 0 0 0 15px rgba(25, 135, 84, 0);
    }
    100% {
      box-shadow: 0 0 0 0 rgba(25, 135, 84, 0);
    }
  }

  /* StudentDashboardPortal: Add padding to main content when banner is shown */
  :global(body:has(.notification-banner)) .container-fluid {
    padding-top: 80px;
  }
</style>
