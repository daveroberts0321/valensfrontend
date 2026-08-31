<!-- StudentDashboard: Secondary student dashboard route -->
<script lang="ts">
	import type { PageData } from './$types';
	import { logout } from '$lib/api/auth';
	import { goto } from '$app/navigation';

	let { data } = $props<{ data: PageData }>();

	async function handleLogout() {
		try {
			await logout();
			goto('/auth/login');
		} catch {
			goto('/auth/login');
		}
	}
</script>

<svelte:head>
	<title>{data.title}</title>
</svelte:head>

<section class="border-b border-slate-200 bg-brand-sand">
	<div class="site-wrap grid gap-6 py-10 md:py-14 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-end">
		<div>
			<p class="eyebrow">Student Access</p>
			<h1 class="section-heading mt-2">Student Dashboard</h1>
			<p class="mt-3 max-w-2xl text-sm leading-6 text-slate-600 md:text-base">
				View class sessions, certification status, and operational updates from SAPS staff.
			</p>
		</div>
		<aside class="rounded-lg border border-black bg-brand-black p-5 text-white shadow-[0_18px_40px_rgba(17,18,20,0.16)]">
			<p class="font-display text-xs font-bold tracking-[0.16em] text-brand-red-bright uppercase">
				Signed In
			</p>
			<p class="mt-3 break-all text-sm font-semibold">{data.user?.email}</p>
			<button class="btn-primary mt-5 w-full text-sm" onclick={handleLogout}>
				<i class="fas fa-right-from-bracket"></i>
				Logout
			</button>
		</aside>
	</div>
</section>

<section class="site-wrap py-8 md:py-10">
	{#if data.user}
		<div class="status-panel mb-6 border-sky-200 bg-sky-50 text-sky-900" role="status">
			Welcome, <strong>{data.user.email}</strong>.
		</div>
	{/if}

	<div class="grid gap-6 md:grid-cols-2">
		<div class="section-card">
			<div class="border-b border-slate-200 bg-white px-5 py-4">
				<p class="eyebrow">Live Training</p>
				<h2 class="mt-2 text-3xl leading-none font-extrabold">Active Sessions</h2>
			</div>
			<div class="p-5">
				<div class="rounded-lg border border-dashed border-slate-300 bg-brand-sand p-6">
					<i class="fas fa-video text-3xl text-slate-400"></i>
					<p class="mt-3 text-sm leading-6 text-slate-600">Your active class sessions will appear here.</p>
					<a href="/stream" class="btn-primary mt-5 w-full text-sm">Join With Code</a>
				</div>
			</div>
		</div>

		<div class="section-card">
			<div class="border-b border-slate-200 bg-white px-5 py-4">
				<p class="eyebrow">Records</p>
				<h2 class="mt-2 text-3xl leading-none font-extrabold">Certifications</h2>
			</div>
			<div class="p-5">
				<div class="rounded-lg border border-dashed border-slate-300 bg-brand-sand p-6">
					<i class="fas fa-award text-3xl text-slate-400"></i>
					<p class="mt-3 text-sm leading-6 text-slate-600">Complete courses to earn certifications.</p>
					<a href="/courses" class="btn-secondary mt-5 w-full text-sm">Browse Courses</a>
				</div>
			</div>
		</div>

		<div class="section-card md:col-span-2">
			<div class="border-b border-slate-200 bg-white px-5 py-4">
				<p class="eyebrow">Operations</p>
				<h2 class="mt-2 text-3xl leading-none font-extrabold">Messages From Staff</h2>
			</div>
			<div class="p-5">
				<p class="text-sm leading-6 text-slate-600">
					<i class="fas fa-circle-info mr-2 text-brand-red"></i>
					Messages from SAPS staff will appear here.
				</p>
			</div>
		</div>
	</div>
</section>
