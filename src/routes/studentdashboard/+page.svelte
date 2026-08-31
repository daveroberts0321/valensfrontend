<!-- StudentDashboardPortal: Student portal for streaming and class information -->
<script lang="ts">
	import type { PageData } from './$types';
	import { logout } from '$lib/api/auth';
	import { goto, invalidate } from '$app/navigation';
	import { onMount, onDestroy } from 'svelte';
	import {
		sessionNotificationStore,
		type SessionNotification
	} from '$lib/stores/sessionNotificationStore';

	let { data } = $props<{ data: PageData }>();

	let showNotificationBanner = $state(false);
	let latestNotification = $state<SessionNotification | null>(null);
	let notificationTimeout: ReturnType<typeof setTimeout> | null = null;
	let lastSeenNotificationTimestamp = $state(0);
	let showDebugPanel = $state(false);
	let refreshing = $state(false);

	$effect(() => {
		const notifications = $sessionNotificationStore.notifications;
		if (notifications.length > 0 && notifications[0].type === 'session_live') {
			const notification = notifications[0];
			if (notification.timestamp > lastSeenNotificationTimestamp) {
				lastSeenNotificationTimestamp = notification.timestamp;
				latestNotification = notification;
				showNotificationBanner = true;

				if (notificationTimeout) clearTimeout(notificationTimeout);
				notificationTimeout = setTimeout(() => {
					showNotificationBanner = false;
				}, 30000);

				invalidate('/studentdashboard');
			}
		}
	});

	onMount(() => {
		if (data.user?.id) {
			sessionNotificationStore.connect(data.user.id);
		}
	});

	onDestroy(() => {
		sessionNotificationStore.disconnect();
		if (notificationTimeout) clearTimeout(notificationTimeout);
	});

	async function handleLogout() {
		try {
			sessionNotificationStore.disconnect();
			await logout();
			goto('/auth/login');
		} catch {
			goto('/auth/login');
		}
	}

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

	function joinSession(sessionId: string) {
		goto(`/stream/login?sessionId=${sessionId}`);
	}

	function dismissNotification() {
		showNotificationBanner = false;
		if (notificationTimeout) clearTimeout(notificationTimeout);
	}

	function joinFromNotification() {
		if (latestNotification?.session_id) {
			joinSession(latestNotification.session_id);
		}
	}

	function receiptDownloadUrl(enrollment: any) {
		return `/studentdashboard/enrollments/${enrollment.id}/receipt`;
	}

	function certificateDownloadUrl(cert: any) {
		if (cert.download_url) {
			const url = new URL(cert.download_url, 'http://local');
			return `/studentdashboard/certifications/${cert.id}/download${url.search}`;
		}
		if (cert.source === 'enrollment' && cert.enrollment_id) {
			return `/studentdashboard/certifications/${cert.enrollment_id}/download?source=enrollment`;
		}
		return `/studentdashboard/certifications/${cert.id}/download`;
	}

	async function refreshDashboard() {
		refreshing = true;
		try {
			await invalidate('/studentdashboard');
			sessionNotificationStore.refresh();
		} finally {
			refreshing = false;
		}
	}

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

	let mergedSessions = $derived.by(() => {
		const serverSessions: MergedSession[] = data.activeSessions || [];
		const wsSessions = $sessionNotificationStore.liveSessions || [];
		const sessionMap = new Map<string, MergedSession>(serverSessions.map((s) => [s.id, { ...s }]));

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
</svelte:head>

{#if showNotificationBanner && latestNotification}
	<div class="fixed inset-x-0 top-0 z-[60] border-b-4 border-brand-red bg-white shadow-[0_18px_40px_rgba(15,23,42,0.16)]">
		<div class="site-wrap flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
			<div class="flex items-start gap-3">
				<span class="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-brand-red text-white">
					<i class="fas fa-broadcast-tower"></i>
				</span>
				<div>
					<p class="font-display text-xl leading-none font-extrabold tracking-[0.04em] text-slate-950 uppercase">
						{latestNotification.message || 'Class Session Is Live'}
					</p>
					<p class="mt-1 text-sm text-slate-600">{latestNotification.class_title}</p>
				</div>
			</div>
			<div class="flex gap-2">
				<button class="btn-primary min-h-10 px-4 text-sm" onclick={joinFromNotification}>
					<i class="fas fa-right-to-bracket"></i>
					Join Now
				</button>
				<button type="button" class="btn-secondary min-h-10 px-4 text-sm" onclick={dismissNotification}>
					Dismiss
				</button>
			</div>
		</div>
	</div>
{/if}

<section class="border-b border-slate-200 bg-brand-sand">
	<div class="site-wrap grid gap-6 py-10 md:py-14 lg:grid-cols-[minmax(0,1fr)_24rem] lg:items-end">
		<div>
			<p class="eyebrow">Student Operations</p>
			<h1 class="section-heading mt-2">Student Portal</h1>
			<p class="mt-3 max-w-2xl text-sm leading-6 text-slate-600 md:text-base">
				Track class access, join active streaming sessions, and review enrollment status from one dashboard.
			</p>
		</div>
		<aside class="rounded-lg border border-black bg-brand-black p-5 text-white shadow-[0_18px_40px_rgba(17,18,20,0.16)]">
			<p class="font-display text-xs font-bold tracking-[0.16em] text-brand-red-bright uppercase">
				Account Status
			</p>
			<p class="mt-3 break-all text-sm font-semibold text-white">{data.user?.email}</p>
			<div class="mt-4 flex flex-wrap gap-2">
				<span class="rounded-md border border-white/10 bg-white/10 px-3 py-2 text-xs font-bold tracking-[0.1em] uppercase">
					{$sessionNotificationStore.connected ? 'Live Connected' : 'Offline'}
				</span>
				<span class="rounded-md border border-white/10 bg-white/10 px-3 py-2 text-xs font-bold tracking-[0.1em] uppercase">
					{mergedSessions.length} Sessions
				</span>
			</div>
		</aside>
	</div>
</section>

<section class="site-wrap py-8 md:py-10">
	<div class="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
		<div class="flex flex-wrap gap-2">
			<button class="btn-secondary min-h-10 px-4 text-sm" onclick={refreshDashboard} disabled={refreshing}>
				<i class="fas fa-rotate {refreshing ? 'spinning' : ''}"></i>
				{refreshing ? 'Refreshing' : 'Refresh'}
			</button>
			<a href="/auth/forgot-password" class="btn-secondary min-h-10 px-4 text-sm">
				<i class="fas fa-key"></i>
				Change Password
			</a>
			<button class="btn-secondary min-h-10 px-4 text-sm" onclick={() => (showDebugPanel = !showDebugPanel)}>
				<i class="fas fa-bug"></i>
				Debug
			</button>
		</div>
		<button class="btn-dark min-h-10 px-4 text-sm" onclick={handleLogout}>
			<i class="fas fa-right-from-bracket"></i>
			Logout
		</button>
	</div>

	{#if showDebugPanel}
		<div class="section-card mb-6">
			<div class="border-b border-slate-200 bg-brand-black px-5 py-4 text-white">
				<div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
					<h2 class="text-2xl leading-none font-extrabold text-white">WebSocket Debug</h2>
					<div class="flex flex-wrap gap-2">
						<button class="btn-secondary min-h-9 px-3 text-xs" onclick={() => sessionNotificationStore.requestDebug()}>
							Request Debug
						</button>
						<button class="btn-secondary min-h-9 px-3 text-xs" onclick={() => sessionNotificationStore.refresh()}>
							Refresh
						</button>
						{#if !$sessionNotificationStore.connected && data.user?.id}
							<button class="btn-primary min-h-9 px-3 text-xs" onclick={() => sessionNotificationStore.connect(data.user.id)}>
								Reconnect
							</button>
						{/if}
					</div>
				</div>
			</div>
			<div class="grid gap-5 p-5 md:grid-cols-3">
				<div class="text-sm leading-6 text-slate-600">
					<p class="field-label">Connection</p>
					<p class="mt-2">Connected: {$sessionNotificationStore.connected ? 'true' : 'false'}</p>
					<p>Connecting: {$sessionNotificationStore.connecting ? 'true' : 'false'}</p>
					<p class="break-all">User ID: {$sessionNotificationStore.lastConnectedUserId || 'N/A'}</p>
					<p class="break-all">WS URL: {$sessionNotificationStore.wsUrl || 'N/A'}</p>
					<p class="text-brand-red">{$sessionNotificationStore.error || 'No errors'}</p>
				</div>
				<div class="text-sm leading-6 text-slate-600">
					<p class="field-label">Data</p>
					<p class="mt-2">Live Sessions: {$sessionNotificationStore.liveSessions.length}</p>
					<p>Notifications: {$sessionNotificationStore.notifications.length}</p>
					<p>Server Sessions: {data.activeSessions?.length || 0}</p>
					<p>Merged Sessions: {mergedSessions.length}</p>
				</div>
				<div class="text-sm leading-6 text-slate-600">
					<p class="field-label">Live From WS</p>
					{#if $sessionNotificationStore.liveSessions.length > 0}
						{#each $sessionNotificationStore.liveSessions as session}
							<p class="mt-2 break-all">{session.session_id?.substring(0, 8)}... - {session.class_title}</p>
						{/each}
					{:else}
						<p class="mt-2">No live sessions</p>
					{/if}
				</div>
			</div>
			<div class="border-t border-slate-200 bg-brand-black p-4 font-mono text-xs leading-5 text-stone-200">
				{#if $sessionNotificationStore.debugLogs.length > 0}
					{#each $sessionNotificationStore.debugLogs.slice(0, 20) as log}
						<p>[{log.timestamp.toLocaleTimeString()}] [{log.type.toUpperCase()}] {log.message}</p>
					{/each}
				{:else}
					<p>No logs yet</p>
				{/if}
			</div>
		</div>
	{/if}

	<div class="grid gap-6 lg:grid-cols-[minmax(0,1fr)_24rem]">
		<div class="section-card">
			<div class="border-b border-slate-200 bg-white px-5 py-4 md:px-6">
				<p class="eyebrow">Live Training</p>
				<h2 class="mt-2 text-4xl leading-none font-extrabold">Active Streaming Sessions</h2>
			</div>
			<div class="p-5 md:p-6">
				{#if mergedSessions.length > 0}
					<div class="grid gap-4 md:grid-cols-2">
						{#each mergedSessions as session}
							<article class="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-[0_10px_28px_rgba(15,23,42,0.06)]">
								{#if session.class_thumbnail}
									<img src={session.class_thumbnail} class="h-44 w-full object-cover" alt={session.class_title || 'Course thumbnail'} />
								{:else}
									<div class="flex h-44 items-center justify-center bg-brand-black text-white">
										<i class="fas fa-video text-4xl text-brand-red-bright"></i>
									</div>
								{/if}
								<div class="flex min-h-56 flex-col p-5">
									<div class="flex items-start justify-between gap-3">
										<h3 class="text-2xl leading-none font-extrabold">{session.class_title || session.title || 'Untitled Session'}</h3>
										{#if session.status}
											<span class="shrink-0 rounded-md border border-slate-200 bg-brand-sand px-2 py-1 text-xs font-bold tracking-[0.1em] uppercase text-slate-700">
												{session.status === 'live' ? 'Live Now' : session.status === 'scheduled' ? 'Upcoming' : session.status}
											</span>
										{/if}
									</div>
									{#if session.title && session.title !== session.class_title}
										<p class="mt-2 text-sm text-slate-600">{session.title}</p>
									{/if}
									{#if session.start_time}
										<p class="mt-4 text-sm font-semibold text-slate-600">
											<i class="fas fa-calendar-days mr-2 text-brand-red"></i>{formatDate(session.start_time)}
										</p>
									{/if}
									<div class="mt-auto pt-5">
										{#if session.is_available && session.id}
											<button class="btn-primary w-full" onclick={() => joinSession(session.id)}>
												<i class="fas fa-right-to-bracket"></i>
												{session.status === 'live' ? 'Join Now' : 'Join Session'}
											</button>
										{:else if session.id}
											<button class="btn-secondary w-full opacity-70" disabled>
												<i class="fas fa-clock"></i>
												Not Available Yet
											</button>
										{/if}
									</div>
								</div>
							</article>
						{/each}
					</div>
				{:else}
					<div class="rounded-lg border border-dashed border-slate-300 bg-brand-sand p-10 text-center">
						<i class="fas fa-video text-4xl text-slate-400"></i>
						<h3 class="mt-4 text-3xl leading-none font-extrabold">No Active Sessions</h3>
						<p class="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600">
							{$sessionNotificationStore.connected
								? "You will be notified when an enrolled class goes live."
								: 'Check back soon for upcoming classes.'}
						</p>
					</div>
				{/if}
			</div>
		</div>

		<aside class="space-y-6">
			<div class="section-card">
				<div class="border-b border-slate-200 bg-white px-5 py-4">
					<p class="eyebrow">Courses</p>
					<h2 class="mt-2 text-3xl leading-none font-extrabold">My Enrollments</h2>
				</div>
				<div class="p-5">
					{#if data.enrollments && data.enrollments.length > 0}
						<div class="divide-y divide-slate-200">
							{#each data.enrollments.slice(0, 5) as enrollment}
								<div class="flex gap-3 py-4 first:pt-0 last:pb-0">
									{#if enrollment.class_thumbnail}
										<img src={enrollment.class_thumbnail} alt={enrollment.class_title || 'Course'} class="h-14 w-14 rounded-md object-cover" />
									{/if}
									<div class="min-w-0 flex-1">
										<h3 class="text-xl leading-none font-extrabold">{enrollment.class_title || enrollment.class_name || 'Course'}</h3>
										{#if enrollment.enrollment_status}
											<p class="mt-2 text-xs font-bold tracking-[0.1em] text-brand-red uppercase">{enrollment.enrollment_status}</p>
										{/if}
										{#if enrollment.start_date}
											<p class="mt-1 text-xs text-slate-500">{formatDate(enrollment.start_date)}</p>
										{/if}
										{#if enrollment.id && enrollment.payment_status === 'completed'}
											<a href={receiptDownloadUrl(enrollment)} class="mt-3 inline-flex min-h-9 items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-3 font-display text-xs font-bold tracking-[0.08em] text-slate-950 uppercase hover:border-slate-400 hover:bg-slate-50">
												<i class="fas fa-receipt text-brand-red"></i>
												Receipt
											</a>
										{/if}
									</div>
								</div>
							{/each}
						</div>
						{#if data.enrollments.length > 5}
							<a href="/courses" class="btn-secondary mt-4 w-full text-sm">View All ({data.enrollments.length})</a>
						{/if}
					{:else}
						<div class="rounded-lg border border-dashed border-slate-300 bg-brand-sand p-5 text-center">
							<i class="fas fa-book-open text-3xl text-slate-400"></i>
							<p class="mt-3 text-sm leading-6 text-slate-600">You have not enrolled in any courses yet.</p>
							<a href="/courses" class="btn-primary mt-4 w-full text-sm">Browse Courses</a>
						</div>
					{/if}
				</div>
			</div>

			<div class="section-card">
				<div class="border-b border-slate-200 bg-white px-5 py-4">
					<p class="eyebrow">Records</p>
					<h2 class="mt-2 text-3xl leading-none font-extrabold">Certifications</h2>
				</div>
				<div class="p-5">
					{#if data.certifications && data.certifications.length > 0}
						<div class="divide-y divide-slate-200">
							{#each data.certifications as cert}
								<div class="py-3 first:pt-0 last:pb-0">
									<h3 class="text-xl leading-none font-extrabold">{cert.name || cert.title || 'Certification'}</h3>
									{#if cert.issued_date}
										<p class="mt-2 text-sm text-slate-600">Issued: {formatDate(cert.issued_date)}</p>
									{/if}
									<a href={certificateDownloadUrl(cert)} class="mt-3 inline-flex min-h-9 items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-3 font-display text-xs font-bold tracking-[0.08em] text-slate-950 uppercase hover:border-slate-400 hover:bg-slate-50">
										<i class="fas fa-download text-brand-red"></i>
										Download
									</a>
								</div>
							{/each}
						</div>
					{:else}
						<p class="text-sm leading-6 text-slate-600">
							<i class="fas fa-circle-info mr-2 text-brand-red"></i>
							Complete courses to earn certifications.
						</p>
					{/if}
				</div>
			</div>

			<div class="section-card">
				<div class="border-b border-slate-200 bg-white px-5 py-4">
					<p class="eyebrow">Messages</p>
					<h2 class="mt-2 text-3xl leading-none font-extrabold">Staff Notes</h2>
				</div>
				<div class="p-5">
					{#if data.messages && data.messages.length > 0}
						<div class="divide-y divide-slate-200">
							{#each data.messages.slice(0, 5) as message}
								<article class="py-4 first:pt-0 last:pb-0">
									<div class="flex items-start justify-between gap-3">
										<h3 class="text-xl leading-none font-extrabold">{message.subject}</h3>
										{#if !message.read_at}
											<span class="shrink-0 rounded-sm bg-brand-red px-2 py-1 text-[10px] font-bold tracking-[0.1em] text-white uppercase">New</span>
										{/if}
									</div>
									<p class="mt-2 whitespace-pre-line text-sm leading-6 text-slate-600">{message.body}</p>
									<p class="mt-3 text-xs font-semibold tracking-[0.08em] text-slate-500 uppercase">
										{formatDate(message.created_at)}
									</p>
								</article>
							{/each}
						</div>
					{:else}
						<div class="rounded-lg border border-dashed border-slate-300 bg-brand-sand p-5 text-center">
							<i class="fas fa-envelope-open-text text-3xl text-slate-400"></i>
							<p class="mt-3 text-sm leading-6 text-slate-600">Messages from SAPS staff will appear here.</p>
						</div>
					{/if}
				</div>
			</div>
		</aside>
	</div>

	<div class="section-card mt-6">
		<div class="border-b border-slate-200 bg-white px-5 py-4 md:px-6">
			<p class="eyebrow">Actions</p>
			<h2 class="mt-2 text-3xl leading-none font-extrabold">Quick Actions</h2>
		</div>
		<div class="grid gap-3 p-5 sm:grid-cols-2 lg:grid-cols-4">
			<a href="/courses" class="btn-secondary w-full text-sm"><i class="fas fa-book-open"></i>Browse Courses</a>
			<a href="/cart" class="btn-secondary w-full text-sm"><i class="fas fa-cart-shopping"></i>View Cart</a>
			<a href="/contact" class="btn-secondary w-full text-sm"><i class="fas fa-envelope"></i>Contact Support</a>
			<button class="btn-dark w-full text-sm" onclick={handleLogout}><i class="fas fa-right-from-bracket"></i>Logout</button>
		</div>
	</div>
</section>

<style>
	.spinning {
		animation: spin 1s linear infinite;
	}

	@keyframes spin {
		to {
			transform: rotate(360deg);
		}
	}
</style>
