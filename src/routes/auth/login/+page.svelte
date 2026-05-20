<!-- LoginForm: User login form for SAPS website (Email/Password or Magic Link) -->
<script lang="ts">
	import type { PageData } from './$types';
	import { login } from '$lib/api/auth';

	// Props for page data
	let { data } = $props<{ data: PageData }>();

	// Form state variables
	let email = $state('');
	let password = $state('');
	let loading = $state(false);
	let error = $state('');

	// Clear error when user starts typing
	function clearError() {
		if (error) {
			error = '';
		}
	}

	// LoginForm: Handle email/password login
	async function handlePasswordLogin(e: Event) {
		e.preventDefault();

		if (!email.trim()) {
			error = 'Please enter your email address';
			return;
		}

		if (!password.trim()) {
			error = 'Please enter your password';
			return;
		}

		// Validate email format
		const emailRegex = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
		if (!emailRegex.test(email)) {
			error = 'Please enter a valid email address';
			return;
		}

		loading = true;
		error = '';

		try {
			const result = await login({
				email: email.toLowerCase().trim(),
				password: password,
				auth_type: 'json'
			});

			// LoginForm: Small delay to ensure cookie is set before redirect
			// This gives the browser time to process the Set-Cookie header
			await new Promise((resolve) => setTimeout(resolve, 100));

			// LoginForm: Redirect student to student dashboard on successful login
			// Use window.location.replace for immediate redirect with full page reload to ensure cookie is sent
			// replace() prevents adding to browser history
			loading = false;
			window.location.replace('/studentdashboard');
		} catch (err: any) {
			loading = false;
			error = err.message || 'Login failed. Please check your credentials.';
		}
	}
</script>

<!-- LoginForm: Login page content -->
<svelte:head>
	<title>Student Login — SAPS Security Training</title>
	<meta name="description" content="Log in to your SAPS student account." />
</svelte:head>

<section class="bg-brand-sand border-b border-slate-200">
	<div
		class="site-wrap grid gap-6 py-10 md:py-14 lg:grid-cols-[minmax(0,1fr)_24rem] lg:items-stretch"
	>
		<div class="section-card overflow-hidden">
			<div class="bg-brand-black px-6 py-5 text-white md:px-8">
				<p class="eyebrow">Student Access</p>
				<h1 class="mt-2 text-5xl leading-none font-extrabold text-white md:text-6xl">Login</h1>
				<p class="mt-3 max-w-xl text-sm leading-6 text-stone-300">
					Access course materials, enrollment details, and live training sessions from your student
					dashboard.
				</p>
			</div>

			<div class="bg-white p-6 md:p-8">
				{#if data.registered}
					<div
						class="status-panel mb-5 border-emerald-300 bg-emerald-50 text-emerald-800"
						role="alert"
					>
						Registration successful. Log in with your email and password.
					</div>
				{/if}

				<!-- LoginForm: Error display -->
				{#if error}
					<div class="status-panel mb-5 border-red-300 bg-red-50 text-red-800" role="alert">
						{error}
					</div>
				{/if}

				<!-- LoginForm: Email/Password Login Form -->
				<form class="grid gap-5" onsubmit={handlePasswordLogin} novalidate>
					<!-- Email -->
					<div class="grid gap-2">
						<label for="email" class="field-label">Email Address</label>
						<input
							id="email"
							name="email"
							class="field-input"
							type="email"
							bind:value={email}
							oninput={clearError}
							placeholder="you@example.com"
							autocomplete="email"
							disabled={loading}
							required
						/>
					</div>

					<!-- Password -->
					<div class="grid gap-2">
						<div class="flex items-center justify-between gap-3">
							<label for="password" class="field-label">Password</label>
							<a
								href="/auth/forgot-password"
								class="text-brand-red hover:text-brand-red-bright text-xs font-bold tracking-[0.1em] uppercase"
							>
								Forgot?
							</a>
						</div>
						<input
							id="password"
							name="password"
							class="field-input"
							type="password"
							bind:value={password}
							oninput={clearError}
							onkeydown={(e) => e.key === 'Enter' && handlePasswordLogin(e)}
							placeholder="Enter password"
							autocomplete="current-password"
							disabled={loading}
							required
						/>
					</div>

					<!-- Submit Button -->
					<button
						type="submit"
						class="btn-primary min-h-12 w-full"
						disabled={loading || !email.trim() || !password.trim()}
					>
						{#if loading}
							<span
								class="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"
								role="status"
							></span>
							Logging in...
						{:else}
							<i class="fas fa-right-to-bracket"></i>
							Login
						{/if}
					</button>
				</form>

				<!-- LoginForm: Navigation links below form -->
				<div
					class="mt-6 flex flex-col gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:items-center sm:justify-between"
				>
					<p class="text-sm font-medium text-slate-600">New student?</p>
					<a href="/auth/registration" class="btn-secondary min-h-10 px-4 text-sm">Create Account</a
					>
				</div>
			</div>
		</div>

		<aside
			class="bg-brand-black flex flex-col justify-between rounded-lg border border-black p-6 text-white shadow-[0_18px_40px_rgba(17,18,20,0.18)]"
		>
			<div>
				<p class="eyebrow">Account Support</p>
				<h2 class="mt-3 text-4xl leading-none font-extrabold text-white">Training Operations</h2>
				<p class="mt-4 text-sm leading-6 text-stone-300">
					Need enrollment help or classroom access support? Contact operations and include your
					course name.
				</p>
			</div>
			<div class="mt-8 grid gap-3 text-sm">
				<a
					href="tel:+16155606631"
					class="flex items-center gap-3 rounded-md border border-white/10 bg-white/5 px-4 py-3 font-semibold text-white hover:bg-white/10"
				>
					<i class="fas fa-phone text-brand-red-bright"></i>
					+1 (615) 560-6631
				</a>
				<a
					href="mailto:Contact@TNSAPS.com"
					class="flex items-center gap-3 rounded-md border border-white/10 bg-white/5 px-4 py-3 font-semibold text-white hover:bg-white/10"
				>
					<i class="fas fa-envelope text-brand-red-bright"></i>
					Contact@TNSAPS.com
				</a>
				<a href="/courses" class="btn-primary mt-2 w-full">Browse Training</a>
			</div>
		</aside>
	</div>
</section>
<!-- End LoginForm -->
