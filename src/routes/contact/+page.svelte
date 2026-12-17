<script lang="ts">
	import PageHero from '$lib/components/site/PageHero.svelte';

	const phoneHref = 'tel:+16153008415';
	const phoneDisplay = '(615) 300-8415';
	const topics = ['Legal consultation', 'Professional training', 'Risk assessment', 'Physical security'];
</script>

<svelte:head>
	<title>Contact Valens Security | Nashville, TN</title>
	<meta
		name="description"
		content="Call Valens Security in Nashville, TN to discuss legal consultation, training, risk assessment, or physical security."
	/>
</svelte:head>

<PageHero
	eyebrow="Contact Valens"
	title="Let's discuss your next step."
	copy="Start with a conversation about the challenge in front of you."
	backgroundImage="https://saps.simplesaasllc.com/IMG_5805.JPG"
/>

<section class="py-16">
	<div class="site-wrap grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
		<div class="bg-brand-black p-7 text-white md:p-9">
			<p class="eyebrow !text-brand-gold-bright">Call Valens Security</p>
			<h2 class="mt-3 text-4xl font-bold text-white uppercase md:text-5xl">
				A focused conversation starts here.
			</h2>
			<p class="mt-4 max-w-md text-sm leading-7 text-brand-silver">
				Tell us about your situation, timing, and the kind of guidance or support you are considering.
			</p>
			<a href={phoneHref} class="btn-primary mt-7">Call {phoneDisplay} ↗</a>
			<div class="mt-9 border-t border-white/20 pt-6">
				<p class="font-display text-lg font-bold tracking-wider text-brand-gold-bright uppercase">
					Location
				</p>
				<address class="mt-2 text-base text-white not-italic">Valens Security<br />Nashville, TN</address>
			</div>
		</div>
		<div class="section-card-light p-7 md:p-9">
			<p class="eyebrow">How we can help</p>
			<h2 class="mt-3 text-4xl font-bold uppercase md:text-5xl">Bring us the challenge.</h2>
			<p class="mt-4 max-w-xl leading-7 text-brand-copy">
				Valens Risk Mitigation can help you work through security questions, prepare your team,
				assess exposure, or plan protective support. Call us to discuss the best place to begin.
			</p>
			<ul class="mt-7 grid gap-3 sm:grid-cols-2">
				{#each topics as topic}
					<li class="border-l-2 border-brand-gold bg-white px-4 py-3 font-display text-lg font-bold uppercase">
						{topic}
					</li>
				{/each}
			</ul>
			<div class="mt-8 border-t border-brand-border pt-6">
				<p class="text-sm leading-7 text-brand-copy">
					Call <a href={phoneHref} class="font-semibold text-brand-gold hover:text-brand-black">{phoneDisplay}</a>
					to speak with Valens Security.
				</p>
			</div>
		</div>
	</div>
</section>
