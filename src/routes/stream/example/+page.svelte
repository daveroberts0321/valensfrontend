<!-- ExampleClassroom: Simulated student classroom demo -->
<script lang="ts">
	import { onMount } from 'svelte';

	let sessionCode = 'DEMO123';
	let currentSlide = 2;
	let totalSlides = 15;
	let chatMessagesEl: HTMLDivElement;
	let videoEl: HTMLVideoElement;
	let chatMessage = '';
	let chatMessages = [
		{ id: '1', user: 'Instructor', message: "Welcome to today's Security Guard training session.", timestamp: new Date(Date.now() - 300000) },
		{ id: '2', user: 'J.Example', message: 'Good morning everyone', timestamp: new Date(Date.now() - 240000) },
		{ id: '3', user: 'S.Jones', message: 'Ready to learn.', timestamp: new Date(Date.now() - 180000) },
		{ id: '4', user: 'Instructor', message: "Today we'll cover emergency procedures and incident reporting.", timestamp: new Date(Date.now() - 120000) }
	];
	let slideImageUrl = 'https://via.placeholder.com/800x600/111214/ffffff?text=Slide+3%3A+Emergency+Response+Procedures';
	let currentQuiz = {
		title: 'Emergency Response Quiz',
		questions: [
			{
				id: 'q1',
				text: 'What is the first step in an emergency situation?',
				type: 'multiple-choice',
				options: ['Call 911 immediately', 'Assess the situation for safety', 'Start evacuating people', 'Document the incident']
			},
			{
				id: 'q2',
				text: 'When should you approach an unknown person on property?',
				type: 'multiple-choice',
				options: ['Always approach directly', 'Never approach alone', 'Only during daylight hours', 'After calling backup first']
			}
		]
	};
	let quizAnswers: Record<string, string> = {};
	let showQuizResults = false;

	function sendChatMessage() {
		if (!chatMessage.trim()) return;
		chatMessages = [
			...chatMessages,
			{ id: Math.random().toString(36), user: 'You', message: chatMessage.trim(), timestamp: new Date() }
		];
		chatMessage = '';
		setTimeout(() => {
			if (chatMessagesEl) chatMessagesEl.scrollTop = chatMessagesEl.scrollHeight;
		}, 100);
	}

	function submitQuizAnswer(questionId: string, answer: string) {
		quizAnswers[questionId] = answer;
		quizAnswers = { ...quizAnswers };
	}

	function submitQuiz() {
		showQuizResults = true;
	}

	function handleChatKeypress(event: KeyboardEvent) {
		if (event.key === 'Enter') sendChatMessage();
	}

	function nextSlide() {
		if (currentSlide < totalSlides - 1) {
			currentSlide++;
			updateSlideImage();
		}
	}

	function prevSlide() {
		if (currentSlide > 0) {
			currentSlide--;
			updateSlideImage();
		}
	}

	function updateSlideImage() {
		const slideTopics = [
			'Introduction+to+Security',
			'Legal+Responsibilities',
			'Emergency+Response+Procedures',
			'Incident+Documentation',
			'Communication+Protocols',
			'Physical+Security+Measures',
			'Access+Control+Systems',
			'Surveillance+Techniques',
			'Report+Writing',
			'Customer+Service',
			'De-escalation+Techniques',
			'Safety+Procedures',
			'Equipment+Usage',
			'Patrol+Methods',
			'Final+Assessment'
		];
		const topic = slideTopics[currentSlide] || `Slide+${currentSlide + 1}`;
		slideImageUrl = `https://via.placeholder.com/800x600/111214/ffffff?text=Slide+${currentSlide + 1}%3A+${topic}`;
	}

	onMount(() => {
		if (!videoEl) return;
		const canvas = document.createElement('canvas');
		canvas.width = 640;
		canvas.height = 480;
		const ctx = canvas.getContext('2d');

		function drawVideoFrame() {
			if (ctx) {
				ctx.fillStyle = '#111214';
				ctx.fillRect(0, 0, canvas.width, canvas.height);
				ctx.fillStyle = '#c70705';
				ctx.fillRect(0, 0, canvas.width, 64);
				ctx.fillStyle = 'white';
				ctx.font = 'bold 26px Arial';
				ctx.textAlign = 'center';
				ctx.fillText('Instructor Video Feed', canvas.width / 2, canvas.height / 2 - 12);
				ctx.font = '16px Arial';
				ctx.fillText('Demo classroom preview', canvas.width / 2, canvas.height / 2 + 24);
				ctx.font = '12px Arial';
				ctx.textAlign = 'right';
				ctx.fillText(new Date().toLocaleTimeString(), canvas.width - 16, 38);
			}
			requestAnimationFrame(drawVideoFrame);
		}

		videoEl.srcObject = canvas.captureStream(30);
		drawVideoFrame();
	});
</script>

<svelte:head>
	<title>SAPS Student Classroom - Demo</title>
</svelte:head>

<div class="site-wrap py-4 md:py-6">
	<div class="mb-4 rounded-lg border border-black bg-brand-black p-4 text-white shadow-[0_18px_40px_rgba(17,18,20,0.16)] md:p-5">
		<p class="font-display text-xs font-bold tracking-[0.16em] text-brand-red-bright uppercase">Demo Classroom</p>
		<h1 class="mt-2 text-3xl leading-none font-extrabold text-white md:text-5xl">Security Guard Basic Training</h1>
		<p class="mt-2 text-sm text-stone-300">Session code: <strong>{sessionCode}</strong></p>
	</div>

	<div class="fixed top-3 right-3 z-50 rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-extrabold tracking-[0.08em] text-emerald-800 uppercase">
		Connected
	</div>

	<div class="grid gap-4 lg:grid-cols-2">
		<section class="section-card">
			<div class="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3">
				<h2 class="text-2xl leading-none font-extrabold"><i class="fas fa-video mr-2 text-brand-red"></i>Instructor Video</h2>
				<span class="rounded-sm bg-brand-red px-2 py-1 text-xs font-bold tracking-[0.1em] text-white uppercase">Live</span>
			</div>
			<div class="aspect-video overflow-hidden bg-black">
				<video bind:this={videoEl} autoplay playsinline muted class="h-full w-full object-cover"></video>
			</div>
		</section>

		<section class="section-card">
			<div class="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3">
				<h2 class="text-2xl leading-none font-extrabold"><i class="fas fa-file-powerpoint mr-2 text-brand-red"></i>Training Slides</h2>
				<span class="rounded-sm bg-brand-sand px-2 py-1 text-xs font-bold tracking-[0.1em] text-slate-700 uppercase">Synced</span>
			</div>
			<div class="relative flex min-h-64 items-center justify-center bg-brand-sand">
				<img src={slideImageUrl} alt="Training Slide {currentSlide + 1}" class="max-h-full max-w-full object-contain" />
				<div class="absolute right-3 bottom-3 rounded-sm bg-black/75 px-2 py-1 text-xs text-white">{currentSlide + 1} / {totalSlides}</div>
				<div class="absolute inset-x-3 bottom-3 flex items-center justify-between">
					<button class="btn-dark min-h-9 px-3 text-xs" onclick={prevSlide} disabled={currentSlide === 0} aria-label="Previous slide">
						<i class="fas fa-chevron-left"></i>
					</button>
					<button class="btn-dark min-h-9 px-3 text-xs" onclick={nextSlide} disabled={currentSlide === totalSlides - 1} aria-label="Next slide">
						<i class="fas fa-chevron-right"></i>
					</button>
				</div>
			</div>
		</section>
	</div>

	<div class="mt-4 grid gap-4 lg:grid-cols-2">
		<section class="section-card">
			<div class="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3">
				<h2 class="text-2xl leading-none font-extrabold"><i class="fas fa-comments mr-2 text-brand-red"></i>Class Chat</h2>
				<span class="rounded-sm bg-brand-sand px-2 py-1 text-xs font-bold tracking-[0.1em] text-slate-700 uppercase">{chatMessages.length} Messages</span>
			</div>
			<div class="flex h-80 flex-col">
				<div class="flex-1 overflow-y-auto bg-brand-sand p-4" bind:this={chatMessagesEl}>
					{#each chatMessages as message (message.id)}
						<div class="mb-3 rounded-md border border-slate-200 bg-white p-3 text-sm">
							<strong>{message.user}:</strong> {message.message}
							<small class="mt-1 block text-xs text-slate-500">{message.timestamp.toLocaleTimeString()}</small>
						</div>
					{/each}
				</div>
				<div class="border-t border-slate-200 p-3">
					<div class="flex gap-2">
						<input type="text" class="field-input min-h-11 flex-1 py-2" placeholder="Type a message..." bind:value={chatMessage} onkeypress={handleChatKeypress} maxlength="500" />
						<button class="btn-primary min-h-11 px-4" type="button" onclick={sendChatMessage} disabled={!chatMessage.trim()} aria-label="Send chat message">
							<i class="fas fa-paper-plane"></i>
						</button>
					</div>
				</div>
			</div>
		</section>

		<section class="section-card">
			<div class="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3">
				<h2 class="text-2xl leading-none font-extrabold"><i class="fas fa-clipboard-check mr-2 text-brand-red"></i>Quiz & Activities</h2>
				<span class="rounded-sm bg-brand-red px-2 py-1 text-xs font-bold tracking-[0.1em] text-white uppercase">Active</span>
			</div>
			<div class="h-80 overflow-y-auto p-4">
				{#if currentQuiz && !showQuizResults}
					<h3 class="text-2xl leading-none font-extrabold">{currentQuiz.title}</h3>
					{#each currentQuiz.questions as question, index}
						<div class="mt-4">
							<p class="text-sm font-semibold text-slate-800">{index + 1}. {question.text}</p>
							{#each question.options as option, optIndex}
								<div class="mt-2 flex items-center gap-2">
									<input class="h-4 w-4 border-slate-300 text-brand-red focus:ring-brand-red/20" type="radio" name="question_{question.id}" id="option_{question.id}_{optIndex}" value={option} onchange={() => submitQuizAnswer(question.id, option)} />
									<label class="text-sm text-slate-700" for="option_{question.id}_{optIndex}">{option}</label>
								</div>
							{/each}
						</div>
					{/each}
					<button class="btn-primary mt-5 w-full" onclick={submitQuiz} disabled={Object.keys(quizAnswers).length < currentQuiz.questions.length}>
						<i class="fas fa-circle-check"></i>
						Submit Quiz
					</button>
				{:else}
					<div class="rounded-lg border border-emerald-200 bg-emerald-50 p-5 text-center text-emerald-800">
						<i class="fas fa-circle-check text-3xl"></i>
						<h3 class="mt-3 text-2xl leading-none font-extrabold">Quiz Submitted</h3>
						<p class="mt-2 text-sm">Answers: {Object.keys(quizAnswers).length}/{currentQuiz.questions.length}</p>
						<button class="btn-secondary mt-4 text-sm" onclick={() => { showQuizResults = false; quizAnswers = {}; }}>
							Reset Demo Quiz
						</button>
					</div>
				{/if}
			</div>
		</section>
	</div>

	<div class="section-card-light mt-4 p-5">
		<p class="eyebrow">Demo Features</p>
		<div class="mt-3 grid gap-2 text-sm leading-6 text-slate-600 sm:grid-cols-2 lg:grid-cols-5">
			<p>Simulated video feed</p>
			<p>Slide navigation</p>
			<p>Local chat demo</p>
			<p>Quiz submission state</p>
			<p>Mobile-first layout</p>
		</div>
	</div>
</div>
