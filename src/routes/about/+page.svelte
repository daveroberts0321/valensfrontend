<script lang="ts">
	import PageHero from '$lib/components/site/PageHero.svelte';

	const values = [
		{
			title: 'Professionalism',
			copy: 'Disciplined conduct, clear reporting, and professional presentation in every environment.'
		},
		{
			title: 'Integrity',
			copy: 'Direct communication, honest assessments, and standards that do not shift under pressure.'
		},
		{
			title: 'Vigilance',
			copy: 'Threat recognition, situational awareness, and prevention before problems escalate.'
		},
		{
			title: 'Discretion',
			copy: 'Low-profile execution for principals, events, estates, and sensitive assignments.'
		},
		{
			title: 'Adaptability',
			copy: 'Coverage plans matched to the client, site, schedule, and operational risk.'
		},
		{
			title: 'Readiness',
			copy: 'Training and response posture built for real-world movement, conflict, and uncertainty.'
		}
	];

	const training = [
		'Crisis Medicine TC2 / Stop the Bleed',
		'Crowd Management & Critical Incident Response',
		'Tennessee Armed Guard License Certification',
		'Advanced Weapon Certifications',
		'In-Custody Subject Management / Protective Methodology',
		'Emergency Communication & Site Control',
		'Surveillance, Monitoring & Observation',
		'SAPS Executive Protocol & Procedure'
	];

	const teamPhotos = [
		{ label: 'Command Staff', src: 'https://saps.simplesaasllc.com/Photo%207.jpeg' },
		{ label: 'K9 Unit', src: 'https://saps.simplesaasllc.com/Photo%203.jpg' },
		{ label: 'Training Operations', src: 'https://saps.simplesaasllc.com/Doggo%20copy.jpeg' }
	];

	const credentials = [
		{
			state: 'Tennessee',
			type: 'Armed Contract Security Company',
			license: 'Tennessee License: 13702'
		},
		{
			state: 'Alabama',
			type: 'Contract Security Company',
			license: 'Alabama License: 00531'
		},
		{
			state: 'Florida',
			type: 'Class B Security Agency',
			license: 'Florida Class B License: B3600280'
		},
		{
			state: 'Florida',
			type: 'Class DS Security Agency',
			license: 'Florida Class DS License: DS3600003'
		},
		{
			state: 'Insurance',
			type: 'Fully insured operations',
			license: 'DUNS 101595748'
		}
	];
</script>

<svelte:head>
	<title>About SAPS - TNSAPS</title>
	<meta
		name="description"
		content="Learn about SAPS, our licensing footprint, mission, and the operational standards behind our security services."
	/>
</svelte:head>

<PageHero
	eyebrow="About SAPS"
	title="Operational security. Proven credentials."
	copy="SAPS provides protection, response, and training with disciplined field execution."
	backgroundImage="https://saps.simplesaasllc.com/Photo%207.jpeg"
	stats={[
		{ value: '15+', label: 'Years of leadership experience' },
		{ value: '3', label: 'State licenses and agency coverage' },
		{ value: '24/7', label: 'Response posture and support' }
	]}
/>

<section class="bg-white py-14 md:py-16">
	<div class="site-wrap grid gap-6 xl:grid-cols-[minmax(0,1.15fr)_minmax(280px,0.85fr)]">
		<article class="section-card-light p-7 md:p-10">
			<p class="eyebrow">Who We Are</p>
			<h2
				class="mt-3 text-5xl leading-none font-bold tracking-[0.04em] text-stone-900 uppercase md:text-6xl"
			>
				Protection, planning, and response
			</h2>
			<div class="mt-6 space-y-4 text-base leading-8 text-black">
				<p>
					SAPS is the primary provider of one-source security management and advanced response. We
					support organizations, estates, events, and principals that need more than basic guard
					coverage.
				</p>
				<p>
					We match personnel, planning, and response posture to the assignment — drawing on
					expertise in protection, K9 services, special operations, EOD, law enforcement, and
					intelligence operations.
				</p>
			</div>
			<div class="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
				{#each teamPhotos as photo}
					<div
						class="group relative flex aspect-[4/3] items-end overflow-hidden rounded-lg border border-stone-200 bg-stone-100"
					>
						<img
							src={photo.src}
							alt={photo.label}
							class="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
							loading="lazy"
						/>
						<div
							class="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent"
						></div>
						<p
							class="font-display relative p-4 text-xl font-bold tracking-[0.04em] text-white uppercase"
						>
							{photo.label}
						</p>
					</div>
				{/each}
			</div>
		</article>

		<aside
			class="bg-brand-black overflow-hidden rounded-lg border border-black/20 p-7 shadow-[0_18px_45px_rgba(15,23,42,0.16)] md:p-8"
		>
			<p class="eyebrow">Licenses and Credentials</p>
			<div class="mt-6 grid gap-4">
				{#each credentials as credential}
					<div class="border-brand-red border-l-4 bg-white px-5 py-4">
						<p
							class="font-display text-2xl leading-none font-bold tracking-[0.05em] text-slate-950 uppercase"
						>
							{credential.state}
						</p>
						<p class="mt-2 text-sm leading-6 text-black">{credential.type}</p>
						<p class="text-brand-red mt-1 text-xs font-semibold tracking-[0.14em] uppercase">
							{credential.license}
						</p>
					</div>
				{/each}
			</div>
		</aside>
	</div>
</section>

<section class="bg-brand-black py-14 md:py-16">
	<div class="site-wrap">
		<div class="mb-8 max-w-3xl">
			<p class="eyebrow">Core Values</p>
			<h2
				class="mt-3 text-5xl leading-none font-bold tracking-[0.04em] text-white uppercase md:text-6xl"
			>
				Standards that shape every assignment
			</h2>
		</div>

		<div class="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
			{#each values as value}
				<article class="border-brand-border rounded-lg border bg-white p-6">
					<h3 class="text-4xl leading-none font-bold tracking-[0.04em] text-slate-950 uppercase">
						{value.title}
					</h3>
					<p class="text-brand-copy mt-4 text-sm leading-7">{value.copy}</p>
				</article>
			{/each}
		</div>
	</div>
</section>

<section class="bg-white py-14 md:py-16">
	<div class="site-wrap grid gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(320px,0.9fr)]">
		<div class="section-card-light p-7 md:p-8">
			<p class="eyebrow">Training Profile</p>
			<h2
				class="mt-3 text-5xl leading-none font-bold tracking-[0.04em] text-slate-950 uppercase md:text-6xl"
			>
				A stronger training baseline
			</h2>
			<ul class="mt-6 grid gap-3">
				{#each training as item}
					<li
						class="flex items-start gap-3 rounded-lg border border-slate-200 bg-white p-4 text-sm leading-7 text-black"
					>
						<i class="fas fa-check-circle text-brand-red-bright mt-1"></i>
						<span>{item}</span>
					</li>
				{/each}
			</ul>
		</div>

		<div
			class="bg-brand-black overflow-hidden rounded-lg border border-black/20 p-7 text-white shadow-[0_18px_45px_rgba(15,23,42,0.16)] md:p-10"
		>
			<p class="eyebrow">Mission</p>
			<h3 class="mt-3 text-5xl leading-none font-bold tracking-[0.04em] text-white uppercase">
				We help make the world a safer place
			</h3>
			<p class="mt-5 text-base leading-8 text-stone-300">
				By combining specialized guarding services with world-class technology, SAPS delivers
				professional, adaptable security at a higher operational standard.
			</p>
			<div class="mt-8 flex flex-wrap gap-3">
				<a href="/contact" class="btn-primary">Contact SAPS</a>
				<a href="/services" class="btn-secondary border-white/20 bg-white text-slate-950"
					>View Services</a
				>
			</div>
		</div>
	</div>
</section>
