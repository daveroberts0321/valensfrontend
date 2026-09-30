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
			<p class="mt-3 max-w-2xl text-sm leading-6 text-black md:text-base">
				View self-paced course progress, class sessions, certification status, and operational updates from SAPS staff.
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

	<div class="grid gap-6">
		<div class="section-card">
			<div class="border-b border-slate-200 bg-white px-5 py-4">
				<p class="eyebrow">Online Only</p>
				<h2 class="mt-2 text-3xl leading-none font-extrabold">Self-Paced Courses</h2>
			</div>
			<div class="p-5">
				{#if data.onlineCourses?.length}
					<div class="grid gap-4 lg:grid-cols-2">
						{#each data.onlineCourses as course}
							<article class="overflow-hidden rounded-lg border border-brand-border bg-white shadow-sm">
								<div class="grid gap-4 p-4 sm:grid-cols-[8rem_1fr]">
									<div class="aspect-[4/3] overflow-hidden rounded-md bg-brand-black">
										{#if course.thumbnail_url}
											<img src={course.thumbnail_url} alt={course.title} class="h-full w-full object-cover" />
										{:else}
											<div class="flex h-full items-center justify-center text-white">
												<i class="fas fa-graduation-cap text-3xl"></i>
											</div>
										{/if}
									</div>
									<div>
										<div class="flex flex-wrap items-center gap-2">
											<span class="rounded-sm bg-brand-black px-2 py-1 text-xs font-bold tracking-[0.12em] text-white uppercase">
												{course.state_license}
											</span>
											<span class="rounded-sm bg-red-50 px-2 py-1 text-xs font-bold tracking-[0.12em] text-brand-red uppercase">
												{course.completed ? 'Completed' : 'In Progress'}
											</span>
										</div>
										<h3 class="mt-3 text-2xl leading-none font-extrabold">{course.title}</h3>
										<p class="mt-2 line-clamp-2 text-sm leading-6 text-black">{course.short_description}</p>
									</div>
								</div>
								<div class="border-t border-slate-200 bg-brand-sand p-4">
									<div class="flex items-center justify-between gap-4">
										<p class="font-display text-sm font-bold tracking-[0.12em] text-black uppercase">
											{Math.round(course.completion_percent)}% complete
										</p>
										<p class="text-xs font-bold tracking-[0.12em] text-slate-600 uppercase">
											{course.total_slides} slides
										</p>
									</div>
									<div class="mt-3 h-3 overflow-hidden rounded-full bg-white ring-1 ring-slate-200">
										<div class="h-full bg-brand-red" style={`width: ${Math.min(100, Math.max(0, course.completion_percent))}%`}></div>
									</div>
									<a class="btn-primary mt-4 w-full text-sm" href={`/student/courses/${course.class_id}`}>
										<i class="fas fa-play"></i>
										{course.completed ? 'Review Course' : 'Continue Course'}
									</a>
								</div>
							</article>
						{/each}
					</div>
				{:else}
					<div class="rounded-lg border border-dashed border-slate-300 bg-brand-sand p-6">
						<i class="fas fa-laptop-file text-3xl text-black"></i>
						<p class="mt-3 text-sm leading-6 text-black">Your online only courses will appear here after enrollment.</p>
						<a href="/courses" class="btn-secondary mt-5 w-full text-sm">Browse Courses</a>
					</div>
				{/if}
			</div>
		</div>

		<div class="grid gap-6 md:grid-cols-2">
		<div class="section-card">
			<div class="border-b border-slate-200 bg-white px-5 py-4">
				<p class="eyebrow">Live Training</p>
				<h2 class="mt-2 text-3xl leading-none font-extrabold">Active Sessions</h2>
			</div>
			<div class="p-5">
				<div class="rounded-lg border border-dashed border-slate-300 bg-brand-sand p-6">
					<i class="fas fa-video text-3xl text-black"></i>
					<p class="mt-3 text-sm leading-6 text-black">Your active class sessions will appear here.</p>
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
					<i class="fas fa-award text-3xl text-black"></i>
					<p class="mt-3 text-sm leading-6 text-black">Complete courses to earn certifications.</p>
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
				<p class="text-sm leading-6 text-black">
					<i class="fas fa-circle-info mr-2 text-brand-red"></i>
					Messages from SAPS staff will appear here.
				</p>
			</div>
		</div>
		</div>
	</div>
</section>
