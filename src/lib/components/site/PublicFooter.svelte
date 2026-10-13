<script lang="ts">
	import { signupForMarketingEmail } from '$lib/api/marketing-email';

	let email = '';
	let name = '';
	let status: 'idle' | 'submitting' | 'success' | 'error' = 'idle';
	let message = '';

	async function handleSignup(event: SubmitEvent) {
		event.preventDefault();
		status = 'submitting';
		message = '';

		try {
			const result = await signupForMarketingEmail(email, name);
			status = 'success';
			message = result.message;
			email = '';
			name = '';
		} catch (error) {
			status = 'error';
			message = error instanceof Error ? error.message : 'Unable to sign up for email updates.';
		}
	}
</script>

<footer class="bg-brand-black mt-16 text-white">
	<div class="border-b border-white/10">
		<div class="site-wrap grid gap-4 py-8 lg:grid-cols-[1.4fr_1fr_auto] lg:items-center">
			<div>
				<p class="font-display text-3xl leading-none font-bold uppercase md:text-4xl">
					Your trusted partner in security solutions and professional training.
				</p>
				<p class="mt-3 max-w-3xl text-sm leading-7 text-stone-300">
					Comprehensive security management and advanced response from one operational partner.
				</p>
			</div>
			<div class="grid gap-1 text-sm tracking-[0.12em] text-stone-300 uppercase">
				<p>Tennessee License: 13702</p>
				<p>Alabama License: 00531</p>
				<p>Florida Class B License: B3600280</p>
				<p>Florida Class DS License: DS3600003</p>
			</div>
			<a href="/contact" class="btn-primary">Request Consultation</a>
		</div>
	</div>

	<div class="site-wrap grid gap-8 py-12 md:grid-cols-2 xl:grid-cols-[1.2fr_0.8fr_0.9fr_1fr]">
		<div>
			<img src="/inverted.png" alt="SAPS logo" class="w-64" />
			<p class="font-display mt-4 text-3xl font-bold uppercase">About S.A.P.S.</p>
			<p class="mt-4 max-w-md text-sm leading-7 text-stone-400">
				Primary provider of one-source security management and advanced response.
			</p>
		</div>

		<div class="grid gap-3">
			<p class="font-display text-2xl font-bold uppercase">Company</p>
			<a href="/" class="text-stone-400 hover:text-white">Home</a>
			<a href="/about" class="text-stone-400 hover:text-white">About</a>
			<a href="/services" class="text-stone-400 hover:text-white">Services</a>
			<a href="/contact" class="text-stone-400 hover:text-white">Contact</a>
		</div>

		<div class="grid gap-3">
			<p class="font-display text-2xl font-bold uppercase">Programs</p>
			<a href="/courses" class="text-stone-400 hover:text-white">Course Catalog</a>
			<a href="/services#executive-protection" class="text-stone-400 hover:text-white"
				>Executive Protection</a
			>
			<a href="/services#event-security" class="text-stone-400 hover:text-white">Event Security</a>
			<a href="/services#business-intelligence" class="text-stone-400 hover:text-white"
				>Business Intelligence</a
			>
		</div>

		<div class="grid gap-3">
			<p class="font-display text-2xl font-bold uppercase">Support</p>
			<a href="tel:+16153008415" class="text-stone-400 hover:text-white">(615) 300-8415</a>
			<a href="mailto:Contact@TNSAPS.com" class="text-stone-400 hover:text-white"
				>Contact@TNSAPS.com</a
			>
			<p class="text-stone-400">Nashville, Tennessee</p>
			<p class="text-sm text-stone-500">Support hours: 7am - 7pm Mon-Fri, 8am - 5pm Sat</p>
		</div>
	</div>

	<div class="border-t border-white/10">
		<div class="site-wrap grid gap-5 py-8 lg:grid-cols-[0.9fr_1.3fr] lg:items-center">
			<div>
				<p class="font-display text-2xl leading-none font-bold uppercase md:text-3xl">
					Training Updates
				</p>
				<p class="mt-2 max-w-xl text-sm leading-6 text-stone-400">
					Get course openings, field notes, and SAPS training announcements by email.
				</p>
			</div>

			<form class="grid gap-3 md:grid-cols-[1fr_1.2fr_auto]" onsubmit={handleSignup}>
				<input
					bind:value={name}
					class="focus:border-brand-red focus:ring-brand-red/30 min-h-11 rounded-md border border-white/15 bg-white/5 px-4 text-sm font-medium text-white transition outline-none placeholder:text-stone-500 focus:ring-2"
					name="name"
					placeholder="Name"
					autocomplete="name"
				/>
				<input
					bind:value={email}
					class="focus:border-brand-red focus:ring-brand-red/30 min-h-11 rounded-md border border-white/15 bg-white/5 px-4 text-sm font-medium text-white transition outline-none placeholder:text-stone-500 focus:ring-2"
					name="email"
					type="email"
					placeholder="Email address"
					autocomplete="email"
					required
				/>
				<button
					class="btn-primary min-h-11 whitespace-nowrap"
					type="submit"
					disabled={status === 'submitting'}
				>
					{status === 'submitting' ? 'Signing Up' : 'Sign Up'}
				</button>
			</form>

			{#if message}
				<p
					class="text-sm font-medium {status === 'success'
						? 'text-green-400'
						: 'text-red-300'} lg:col-start-2"
				>
					{message}
				</p>
			{/if}
		</div>
	</div>

	<div class="border-t border-white/10">
		<div
			class="site-wrap flex flex-col gap-3 py-5 text-sm text-stone-500 md:flex-row md:items-center md:justify-between"
		>
			<p>© 2026 SAPS Squadron Augmented Protection Services, LLC. All rights reserved.</p>
			<div class="flex flex-wrap gap-4">
				<a href="/privacy-policy" class="hover:text-white">Privacy Policy</a>
				<a href="/terms-of-service" class="hover:text-white">Terms of Service</a>
			</div>
		</div>
	</div>
</footer>
