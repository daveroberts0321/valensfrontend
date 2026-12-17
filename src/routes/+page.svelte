<script lang="ts">
	const cards = [
		{ number: '01', title: 'Legal Consultation', copy: 'Security focused consultation for counsel, organizations, and teams navigating sensitive matters.', href: '/services#legal-consultation', image: 'https://saps.simplesaasllc.com/Photo%207.jpeg' },
		{ number: '02', title: 'Training', copy: 'Practical instruction that helps people recognize risk, respond with confidence, and work to a higher standard.', href: '/services#training', image: 'https://saps.simplesaasllc.com/Doggo%20copy.jpeg' },
		{ number: '03', title: 'Risk Assessment', copy: 'A clear look at vulnerabilities, operating procedures, and the decisions that reduce exposure.', href: '/services#risk-assessment', image: 'https://saps.simplesaasllc.com/Photo%205.jpeg' },
		{ number: '04', title: 'Physical Security', copy: 'Experienced protective services when a plan calls for personnel on the ground.', href: '/services#physical-security', image: 'https://saps.simplesaasllc.com/IMG_9695.JPG' }
	];
	const steps = [
		{ number: '01', title: 'Understand the situation', copy: 'We start with your people, environment, objectives, and immediate concerns.' },
		{ number: '02', title: 'Build a practical plan', copy: 'We connect consultation, training, and operational support to the risks that matter.' },
		{ number: '03', title: 'Prepare to act', copy: 'Your team gets clear next steps and the support needed to carry them out.' }
	];
</script>

<svelte:head>
	<title>Valens Security | Consultation, Training & Risk Mitigation</title>
	<meta name="description" content="Valens Security provides legal consultation, security training, risk assessment, and physical security support." />
</svelte:head>

<section class="relative overflow-hidden bg-brand-black text-white">
	<video class="absolute inset-0 h-full w-full object-cover opacity-40" src="https://saps.simplesaasllc.com/SAPS%20Reel.mp4" autoplay muted loop playsinline preload="metadata" aria-hidden="true"></video>
	<div class="absolute inset-0 bg-[linear-gradient(90deg,rgba(9,10,12,.96)_0%,rgba(9,10,12,.79)_52%,rgba(9,10,12,.3)_100%)]"></div>
	<div class="site-wrap relative grid min-h-[36rem] gap-10 py-16 lg:grid-cols-[1fr_21rem] lg:items-end lg:py-24">
		<div class="max-w-3xl">
			<p class="eyebrow !text-brand-gold-bright">Valens Security <span class="mx-2 text-brand-silver">/</span> Risk Mitigation</p>
			<h1 class="mt-5 text-[clamp(3.7rem,8vw,7.7rem)] leading-[.88] font-extrabold text-white uppercase">Clarity before<br /><span class="text-brand-gold-bright">the critical moment.</span></h1>
			<p class="mt-7 max-w-xl text-lg leading-8 text-gray-200">Legal consultation, professional training, and risk mitigation designed to help you make informed decisions and prepare for what comes next.</p>
			<div class="mt-8 flex flex-wrap gap-3"><a href="/services" class="btn-primary">Explore Services <span aria-hidden="true">↗</span></a><a href="/contact" class="inline-flex min-h-11 items-center border border-brand-silver px-5 font-display font-bold tracking-wider text-white uppercase hover:bg-white/10">Start a Conversation</a></div>
		</div>
		<aside class="border-t-4 border-brand-gold bg-[#17191c]/95 p-6 shadow-2xl">
			<p class="font-display text-sm font-bold tracking-[.18em] text-brand-gold-bright uppercase">How we help</p>
			<h2 class="mt-3 text-3xl font-bold text-white uppercase">Guidance. Readiness. Protection.</h2>
			<p class="mt-3 text-sm leading-6 text-brand-silver">A thoughtful approach to security starts with understanding the risk, then preparing the people and systems around it.</p>
			<a href="/contact" class="mt-6 inline-flex items-center gap-2 font-display text-lg font-bold tracking-wider text-brand-gold-bright uppercase hover:text-white">Discuss your needs <span aria-hidden="true">→</span></a>
		</aside>
	</div>
	<div class="relative border-t border-white/15 bg-black/65"><div class="site-wrap flex flex-wrap gap-x-8 gap-y-2 py-4 text-xs font-semibold tracking-[.16em] text-brand-silver uppercase"><span>Legal consultation</span><span>Professional training</span><span>Risk assessment</span><span>Physical security</span></div></div>
</section>

<section class="py-16">
	<div class="site-wrap">
		<div class="flex flex-wrap items-end justify-between gap-5"><div><p class="eyebrow">Our focus</p><h2 class="section-heading mt-2">Security starts with a plan.</h2></div><a href="/services" class="font-display text-xl font-bold tracking-wider text-brand-gold uppercase hover:text-brand-black">All services ↗</a></div>
		<p class="mt-4 max-w-2xl leading-7 text-brand-copy">Valens brings consultation and training to the front of the conversation. When a situation requires on-site protection, we can support that need too.</p>
		<div class="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
			{#each cards as card}<a href={card.href} class="group section-card flex flex-col"><div class="relative h-48 overflow-hidden bg-brand-black"><img src={card.image} alt="" class="h-full w-full object-cover opacity-75 transition duration-500 group-hover:scale-105" loading="lazy" /><div class="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent"></div><span class="absolute bottom-4 left-5 font-display text-2xl font-bold text-brand-gold-bright">{card.number}</span></div><div class="flex flex-1 flex-col p-5"><h3 class="text-3xl leading-none font-bold uppercase">{card.title}</h3><p class="mt-3 flex-1 text-sm leading-6 text-brand-copy">{card.copy}</p><span class="mt-5 font-display text-lg font-bold tracking-wider text-brand-gold uppercase">Learn more →</span></div></a>{/each}
		</div>
	</div>
</section>

<section class="bg-brand-black py-16 text-white"><div class="site-wrap grid gap-10 lg:grid-cols-[.85fr_1.15fr]"><div><p class="eyebrow !text-brand-gold-bright">The Valens approach</p><h2 class="mt-3 text-5xl leading-none font-bold text-white uppercase md:text-6xl">Prepared people.<br />Better decisions.</h2><p class="mt-5 max-w-md leading-7 text-brand-silver">Our work connects strategic guidance with the training and support people need in the field.</p><a href="/about" class="btn-primary mt-7">About Valens</a></div><div class="grid gap-3">{#each steps as step}<div class="grid gap-3 border border-white/15 bg-white/5 p-5 sm:grid-cols-[3rem_1fr]"><span class="font-display text-2xl font-bold text-brand-gold-bright">{step.number}</span><div><h3 class="text-2xl font-bold text-white uppercase">{step.title}</h3><p class="mt-1 text-sm leading-6 text-brand-silver">{step.copy}</p></div></div>{/each}</div></div></section>

<section class="py-16"><div class="site-wrap grid items-center gap-8 lg:grid-cols-2"><div class="relative min-h-80 overflow-hidden bg-brand-black"><img src="https://saps.simplesaasllc.com/IMG_5805.JPG" alt="Security operations" class="absolute inset-0 h-full w-full object-cover" loading="lazy" /></div><div><p class="eyebrow">When presence matters</p><h2 class="mt-3 text-5xl leading-none font-bold uppercase md:text-6xl">Protection remains part of the plan.</h2><p class="mt-5 leading-7 text-brand-copy">Valens can also support physical security needs, including protective operations and site coverage. We match the response to the assignment rather than leading with a fixed package.</p><a href="/services#physical-security" class="btn-dark mt-7">Physical Security Services →</a></div></div></section>

<section class="bg-brand-sand py-14"><div class="site-wrap flex flex-wrap items-center justify-between gap-6"><div><p class="eyebrow">Let's talk</p><h2 class="mt-2 text-4xl font-bold uppercase md:text-5xl">Start with the challenge in front of you.</h2></div><a href="/contact" class="btn-primary">Contact Valens ↗</a></div></section>
