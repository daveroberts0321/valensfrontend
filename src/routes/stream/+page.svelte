<!-- StreamPage: Main streaming entry point -->
<script lang="ts">
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import { dev } from '$app/environment';

	let sessionCode = '';
	let error = '';
	let loading = false;

	onMount(() => {
		const urlParams = new URLSearchParams(window.location.search);
		const sessionParam = urlParams.get('session');
		const errorParam = urlParams.get('error');

		if (sessionParam) sessionCode = sessionParam;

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

	function validSessionCode(value: string) {
		return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
			value.trim()
		);
	}

	function handleSubmit() {
		if (!sessionCode.trim()) {
			error = 'Please enter a session code';
			return;
		}

		if (!validSessionCode(sessionCode)) {
			error = 'Invalid session code format. Please check your code and try again.';
			return;
		}

		loading = true;
		error = '';
		goto(`/stream/login?sessionId=${sessionCode.trim()}`);
	}

	function handleKeypress(event: KeyboardEvent) {
		if (event.key === 'Enter') handleSubmit();
	}

	function clearError() {
		if (error) error = '';
	}

	function goToDevMode() {
		if (!sessionCode.trim()) {
			error = 'Please enter a session code first';
			return;
		}

		if (!validSessionCode(sessionCode)) {
			error = 'Invalid session code format';
			return;
		}

		goto(`/stream/classroom/${sessionCode.trim()}?dev=true`);
	}
</script>

<svelte:head>
	<title>Join Class - SAPS Streaming</title>
</svelte:head>

<section class="border-b border-slate-200 bg-brand-sand">
	<div class="site-wrap grid gap-6 py-10 md:py-14 lg:grid-cols-[minmax(0,1fr)_24rem] lg:items-end">
		<div>
			<p class="eyebrow">Class Access</p>
			<h1 class="section-heading mt-2">Join Training Stream</h1>
			<p class="mt-3 max-w-2xl text-sm leading-6 text-slate-600 md:text-base">
				Enter the session code from your instructor to access the live video classroom and synchronized slides.
			</p>
		</div>
		<aside class="rounded-lg border border-black bg-brand-black p-5 text-white shadow-[0_18px_40px_rgba(17,18,20,0.16)]">
			<p class="font-display text-xs font-bold tracking-[0.16em] text-brand-red-bright uppercase">
				Streaming Includes
			</p>
			<div class="mt-4 grid gap-3 text-sm text-stone-300">
				<p><i class="fas fa-video mr-2 text-brand-red-bright"></i>Amazon-hosted instructor video</p>
				<p><i class="fas fa-file-powerpoint mr-2 text-brand-red-bright"></i>Synchronized class slides</p>
				<p><i class="fas fa-shield-halved mr-2 text-brand-red-bright"></i>Enrolled student access only</p>
			</div>
		</aside>
	</div>
</section>

<section class="site-wrap py-8 md:py-10">
	<div class="grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
		<div class="section-card">
			<div class="border-b border-slate-200 bg-white px-6 py-5 md:px-8">
				<p class="eyebrow">Session Code</p>
				<h2 class="mt-2 text-4xl leading-none font-extrabold">Enter Classroom</h2>
			</div>
			<div class="p-6 md:p-8">
				{#if error}
					<div class="status-panel mb-5 border-red-300 bg-red-50 text-red-800" role="alert">
						{error}
					</div>
				{/if}

				<form class="grid gap-5" onsubmit={(event) => { event.preventDefault(); handleSubmit(); }}>
					<div class="grid gap-2">
						<label for="sessionCode" class="field-label">Session Code</label>
						<input
							type="text"
							id="sessionCode"
							class="field-input"
							bind:value={sessionCode}
							oninput={clearError}
							onkeypress={handleKeypress}
							placeholder="00000000-0000-0000-0000-000000000000"
							required
							autocomplete="off"
							disabled={loading}
						/>
					</div>

					<button type="submit" class="btn-primary min-h-12 w-full" disabled={loading || !sessionCode.trim()}>
						{#if loading}
							<span class="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" role="status"></span>
							Joining...
						{:else}
							<i class="fas fa-right-to-bracket"></i>
							Join Class
						{/if}
					</button>
				</form>

				<!-- StreamPage (goToDevMode): only shown in local development; backend needs ENABLE_DEV_STREAMING=true -->
				{#if dev}
					<div class="mt-5 border-t border-slate-200 pt-5">
						<button type="button" class="btn-secondary w-full text-sm" onclick={goToDevMode} disabled={loading || !sessionCode.trim()}>
							<i class="fas fa-screwdriver-wrench"></i>
							Development Mode
						</button>
					</div>
				{/if}
			</div>
		</div>

		<aside class="section-card-light p-5 md:p-6">
			<p class="eyebrow">Need Help?</p>
			<h2 class="mt-2 text-3xl leading-none font-extrabold">Classroom Support</h2>
			<p class="mt-3 text-sm leading-6 text-slate-600">
				If your code does not work, confirm the class is live and that you are using the student account tied to your enrollment.
			</p>
			<div class="mt-5 grid gap-3">
				<a href="tel:+16155606631" class="btn-secondary w-full text-sm"><i class="fas fa-phone"></i>Call Support</a>
				<a href="mailto:Contact@TNSAPS.com" class="btn-secondary w-full text-sm"><i class="fas fa-envelope"></i>Email Support</a>
			</div>
		</aside>
	</div>
</section>
