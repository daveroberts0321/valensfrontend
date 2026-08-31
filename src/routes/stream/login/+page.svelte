<!-- StreamLoginPage: Student streaming login interface -->
<script lang="ts">
	import type { PageData } from './$types';
	import { login } from '$lib/api/auth';
	import { goto } from '$app/navigation';

	let { data } = $props<{ data: PageData }>();

	let email = $state('');
	let password = $state('');
	let sessionId = $state(data.sessionId);
	let loading = $state(false);
	let error = $state(data.error || '');

	function clearError() {
		if (error) error = '';
	}

	async function handleLogin() {
		if (!email.trim()) {
			error = 'Please enter your email address';
			return;
		}

		if (!password.trim()) {
			error = 'Please enter your password';
			return;
		}

		if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
			error = 'Please enter a valid email address';
			return;
		}

		if (!sessionId?.trim()) {
			error = 'Session ID is missing. Please access this page through a valid class link.';
			return;
		}

		loading = true;
		error = '';

		try {
			await login({
				email: email.trim(),
				password,
				auth_type: 'json'
			});

			goto(`/stream/classroom/${sessionId}`);
		} catch (err) {
			error = err instanceof Error ? err.message : 'Login failed. Please check your credentials.';
		} finally {
			loading = false;
		}
	}
</script>

<svelte:head>
	<title>{data.title}</title>
</svelte:head>

<section class="border-b border-slate-200 bg-brand-sand">
	<div class="site-wrap grid gap-6 py-10 md:py-14 lg:grid-cols-[minmax(0,1fr)_24rem] lg:items-end">
		<div>
			<p class="eyebrow">Student Access</p>
			<h1 class="section-heading mt-2">Class Login</h1>
			<p class="mt-3 max-w-2xl text-sm leading-6 text-slate-600 md:text-base">
				Log in with the student account connected to your enrollment to unlock the live stream and slides.
			</p>
		</div>
		<aside class="rounded-lg border border-black bg-brand-black p-5 text-white shadow-[0_18px_40px_rgba(17,18,20,0.16)]">
			<p class="font-display text-xs font-bold tracking-[0.16em] text-brand-red-bright uppercase">
				Session
			</p>
			<p class="mt-3 break-all font-mono text-xs leading-5 text-stone-300">{sessionId}</p>
		</aside>
	</div>
</section>

<section class="site-wrap py-8 md:py-10">
	<div class="mx-auto grid max-w-5xl gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
		<div class="section-card">
			<div class="border-b border-slate-200 bg-white px-6 py-5 md:px-8">
				<p class="eyebrow">Credentials</p>
				<h2 class="mt-2 text-4xl leading-none font-extrabold">Join Classroom</h2>
			</div>
			<div class="p-6 md:p-8">
				{#if error}
					<div class="status-panel mb-5 border-red-300 bg-red-50 text-red-800" role="alert">
						{error}
					</div>
				{/if}

				<form class="grid gap-5" onsubmit={(event) => { event.preventDefault(); handleLogin(); }}>
					<div class="grid gap-2">
						<label for="email" class="field-label">Email Address</label>
						<input
							type="email"
							id="email"
							class="field-input"
							bind:value={email}
							oninput={clearError}
							placeholder="you@example.com"
							autocomplete="email"
							disabled={loading}
							required
						/>
					</div>

					<div class="grid gap-2">
						<label for="password" class="field-label">Password</label>
						<input
							type="password"
							id="password"
							class="field-input"
							bind:value={password}
							oninput={clearError}
							onkeydown={(event) => event.key === 'Enter' && handleLogin()}
							placeholder="Enter password"
							autocomplete="current-password"
							disabled={loading}
							required
						/>
					</div>

					<button type="submit" class="btn-primary min-h-12 w-full" disabled={loading || !email.trim() || !password.trim()}>
						{#if loading}
							<span class="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" role="status"></span>
							Logging In...
						{:else}
							<i class="fas fa-right-to-bracket"></i>
							Login
						{/if}
					</button>
				</form>
			</div>
		</div>

		<aside class="section-card-light p-5 md:p-6">
			<p class="eyebrow">Access Support</p>
			<h2 class="mt-2 text-3xl leading-none font-extrabold">Enrollment Check</h2>
			<p class="mt-3 text-sm leading-6 text-slate-600">
				The classroom opens only for the student account connected to the course purchase or enrollment record.
			</p>
			<div class="mt-5 grid gap-3">
				<a href="/auth/forgot-password" class="btn-secondary w-full text-sm"><i class="fas fa-key"></i>Reset Password</a>
				<a href="/contact" class="btn-secondary w-full text-sm"><i class="fas fa-envelope"></i>Contact Support</a>
			</div>
		</aside>
	</div>
</section>
