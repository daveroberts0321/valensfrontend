<script lang="ts">
	import type { PageData } from './$types';
	import {
		parseQuestions,
		updateOnlineProgress,
		type OnlineQuestion,
		type OnlineSlide
	} from '$lib/api/online-course';

	let { data } = $props<{ data: PageData }>();

	let slides = $state<OnlineSlide[]>(data.slides ?? []);
	const lastSlideId = data.progress?.last_slide_id;
	const lastIndex = (data.slides ?? []).findIndex((slide) => slide.id === lastSlideId);
	let currentIndex = $state(lastIndex >= 0 ? lastIndex : 0);
	let completionPercent = $state(data.progress?.completion_percent ?? 0);
	let completed = $state(data.progress?.completed ?? false);
	let completedSlideIds = $state<string[]>(data.progress?.completed_slide_ids ?? []);
	let selectedAnswers = $state<Record<string, Record<number, number[]>>>({});
	let saving = $state(false);
	let saveError = $state('');

	const activeSlide = $derived(slides[currentIndex] ?? null);
	const activeQuestions = $derived(activeSlide ? parseQuestions(activeSlide.questions_json) : []);
	const activeQuizScore = $derived(activeSlide ? getQuizScore(activeSlide, activeQuestions) : 0);
	const activePassingPercent = $derived(activeSlide?.passing_percent || 100);
	const activeSlideComplete = $derived(activeSlide ? completedSlideIds.includes(activeSlide.id) : false);
	const canCompleteActiveSlide = $derived(activeQuestions.length === 0 || activeQuizScore >= activePassingPercent);

	function selectSlide(index: number) {
		currentIndex = index;
		saveError = '';
	}

	function selectedFor(slideId: string, questionIndex: number): number[] {
		return selectedAnswers[slideId]?.[questionIndex] ?? [];
	}

	function toggleAnswer(slideId: string, questionIndex: number, answerIndex: number) {
		const slideAnswers = selectedAnswers[slideId] ?? {};
		const current = slideAnswers[questionIndex] ?? [];
		const next = current.includes(answerIndex)
			? current.filter((index) => index !== answerIndex)
			: [...current, answerIndex];

		selectedAnswers = {
			...selectedAnswers,
			[slideId]: {
				...slideAnswers,
				[questionIndex]: next
			}
		};
	}

	function questionPassed(question: OnlineQuestion, chosen: number[]): boolean {
		const correct = question.answers
			.map((answer, index) => (answer.is_correct ? index : -1))
			.filter((index) => index >= 0);

		if (correct.length === 0 || chosen.length !== correct.length) return false;
		return correct.every((index) => chosen.includes(index));
	}

	function getQuizScore(slide: OnlineSlide, questions: OnlineQuestion[]): number {
		if (questions.length === 0) return 100;
		const passed = questions.filter((question, index) =>
			questionPassed(question, selectedFor(slide.id, index))
		).length;
		return (passed / questions.length) * 100;
	}

	async function markActiveSlideComplete() {
		if (!activeSlide || !canCompleteActiveSlide || saving) return;

		saving = true;
		saveError = '';

		try {
			const result = await updateOnlineProgress(data.course.id, activeSlide.id, true);
			completionPercent = result.completion_percent;
			completed = result.completed;
			completedSlideIds = result.completed_slide_ids;

			if (currentIndex < slides.length - 1) {
				currentIndex += 1;
			}
		} catch (error) {
			saveError = error instanceof Error ? error.message : 'Progress could not be saved.';
		} finally {
			saving = false;
		}
	}
</script>

<svelte:head>
	<title>{data.title}</title>
</svelte:head>

<section class="border-b border-slate-200 bg-brand-black text-white">
	<div class="site-wrap grid gap-6 py-8 md:py-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-end">
		<div>
			<a href="/student/dashboard" class="inline-flex items-center gap-2 text-sm font-bold tracking-[0.12em] text-stone-300 uppercase hover:text-white">
				<i class="fas fa-arrow-left"></i>
				Dashboard
			</a>
			<p class="eyebrow mt-5">Online Only Course</p>
			<h1 class="mt-2 max-w-4xl text-5xl leading-none font-extrabold text-white md:text-7xl">
				{data.course.title}
			</h1>
			<p class="mt-4 max-w-3xl text-sm leading-7 text-stone-300 md:text-base">
				{data.course.short_description}
			</p>
		</div>
		<aside class="rounded-lg border border-white/10 bg-white p-5 text-black shadow-[0_18px_40px_rgba(0,0,0,0.25)]">
			<div class="flex items-center justify-between gap-4">
				<div>
					<p class="font-display text-xs font-bold tracking-[0.16em] text-brand-red uppercase">
						Course Progress
					</p>
					<p class="mt-2 font-display text-5xl leading-none font-extrabold">
						{Math.round(completionPercent)}%
					</p>
				</div>
				<div class="flex h-16 w-16 items-center justify-center rounded-full bg-brand-black text-white">
					<i class={completed ? 'fas fa-check text-2xl' : 'fas fa-play text-2xl'}></i>
				</div>
			</div>
			<div class="mt-4 h-3 overflow-hidden rounded-full bg-slate-100 ring-1 ring-slate-200">
				<div class="h-full bg-brand-red" style={`width: ${Math.min(100, Math.max(0, completionPercent))}%`}></div>
			</div>
			<p class="mt-3 text-xs font-bold tracking-[0.12em] text-slate-600 uppercase">
				{completedSlideIds.length} of {slides.length} slides complete
			</p>
		</aside>
	</div>
</section>

<section class="site-wrap grid gap-6 py-6 lg:grid-cols-[18rem_minmax(0,1fr)]">
	<aside class="section-card h-fit lg:sticky lg:top-4">
		<div class="border-b border-slate-200 bg-white px-4 py-3">
			<p class="eyebrow">Course Slides</p>
		</div>
		<div class="grid gap-2 p-3">
			{#each slides as slide, index}
				<button
					type="button"
					class={`rounded-md border p-3 text-left transition ${
						index === currentIndex
							? 'border-brand-red bg-red-50'
							: 'border-brand-border bg-white hover:border-slate-400'
					}`}
					onclick={() => selectSlide(index)}
				>
					<div class="flex items-center justify-between gap-3">
						<span class="font-display text-lg leading-none font-bold tracking-[0.04em] uppercase">
							Slide {slide.slide_number}
						</span>
						{#if completedSlideIds.includes(slide.id)}
							<i class="fas fa-check-circle text-brand-red"></i>
						{/if}
					</div>
					<p class="mt-2 text-xs font-bold tracking-[0.12em] text-slate-600 uppercase">
						{parseQuestions(slide.questions_json).length ? 'Assessment' : slide.video_url ? 'Video' : slide.reading_html ? 'Reading' : 'Content'}
					</p>
				</button>
			{:else}
				<p class="p-3 text-sm text-black">No slides are available for this course yet.</p>
			{/each}
		</div>
	</aside>

	{#if activeSlide}
		<article class="section-card overflow-hidden">
			<div class="border-b border-slate-200 bg-white px-5 py-4">
				<p class="eyebrow">Slide {activeSlide.slide_number}</p>
				<h2 class="mt-2 text-3xl leading-none font-extrabold">{data.course.title}</h2>
			</div>

			<div class="grid gap-6 bg-brand-sand p-5 md:p-6">
				{#if activeSlide.image_url}
					<div class="overflow-hidden rounded-lg border border-brand-border bg-brand-black">
						<img src={activeSlide.image_url} alt={`Slide ${activeSlide.slide_number}`} class="max-h-[34rem] w-full object-contain" />
					</div>
				{/if}

				{#if activeSlide.video_url}
					<video src={activeSlide.video_url} controls playsinline class="w-full rounded-lg border border-brand-border bg-black"></video>
				{/if}

				{#if activeSlide.notes || activeSlide.reading_html}
					<div class="section-card bg-white p-5 md:p-6">
						<p class="eyebrow">Reading</p>
						<div class="prose prose-stone mt-4 max-w-none prose-headings:font-display prose-headings:uppercase prose-p:leading-7">
							{@html activeSlide.notes}
							{@html activeSlide.reading_html}
						</div>
					</div>
				{/if}

				{#if activeQuestions.length}
					<div class="section-card bg-white p-5 md:p-6">
						<div class="flex flex-wrap items-start justify-between gap-4">
							<div>
								<p class="eyebrow">Assessment</p>
								<h3 class="mt-2 text-3xl leading-none font-extrabold">Check Your Understanding</h3>
							</div>
							<div class="rounded-md bg-brand-black px-4 py-3 text-right text-white">
								<p class="text-xs font-bold tracking-[0.12em] uppercase">Score</p>
								<p class="font-display text-3xl leading-none font-extrabold">
									{Math.round(activeQuizScore)}%
								</p>
							</div>
						</div>
						<p class="mt-3 text-sm leading-6 text-black">
							Passing score for this slide is {Math.round(activePassingPercent)}%.
						</p>

						<div class="mt-5 grid gap-5">
							{#each activeQuestions as question, questionIndex}
								<div class="rounded-lg border border-brand-border bg-brand-sand p-4">
									<p class="font-display text-xl leading-none font-bold tracking-[0.04em] text-black uppercase">
										{questionIndex + 1}. {question.prompt}
									</p>
									<div class="mt-4 grid gap-2">
										{#each question.answers as answer, answerIndex}
											<label class="flex cursor-pointer items-start gap-3 rounded-md border border-slate-200 bg-white p-3 text-sm leading-5 text-black transition hover:border-slate-400">
												<input
													type="checkbox"
													class="mt-1 rounded border-slate-300 text-brand-red focus:ring-brand-red"
													checked={selectedFor(activeSlide.id, questionIndex).includes(answerIndex)}
													onchange={() => toggleAnswer(activeSlide.id, questionIndex, answerIndex)}
												/>
												<span>{answer.text}</span>
											</label>
										{/each}
									</div>
								</div>
							{/each}
						</div>

						{#if !canCompleteActiveSlide}
							<div class="status-panel mt-5 border-amber-200 bg-amber-50 text-amber-900">
								Score at least {Math.round(activePassingPercent)}% to complete this slide.
							</div>
						{/if}
					</div>
				{/if}

				{#if saveError}
					<div class="status-panel border-red-200 bg-red-50 text-red-900">{saveError}</div>
				{/if}

				<div class="flex flex-col gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:items-center sm:justify-between">
					<div class="flex gap-2">
						<button class="btn-secondary text-sm" type="button" onclick={() => selectSlide(Math.max(0, currentIndex - 1))} disabled={currentIndex === 0}>
							Previous
						</button>
						<button class="btn-secondary text-sm" type="button" onclick={() => selectSlide(Math.min(slides.length - 1, currentIndex + 1))} disabled={currentIndex >= slides.length - 1}>
							Next
						</button>
					</div>
					<button
						class="btn-primary text-sm"
						type="button"
						onclick={markActiveSlideComplete}
						disabled={activeSlideComplete || !canCompleteActiveSlide || saving}
					>
						{#if activeSlideComplete}
							<i class="fas fa-check"></i>
							Slide Complete
						{:else}
							<i class="fas fa-check-circle"></i>
							{saving ? 'Saving...' : 'Complete Slide'}
						{/if}
					</button>
				</div>
			</div>
		</article>
	{:else}
		<div class="section-card bg-white p-8">
			<p class="eyebrow">No Content</p>
			<h2 class="mt-2 text-3xl leading-none font-extrabold">This online course has no slides yet.</h2>
			<a href="/student/dashboard" class="btn-secondary mt-6 text-sm">Back to Dashboard</a>
		</div>
	{/if}
</section>
