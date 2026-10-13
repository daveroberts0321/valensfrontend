<script lang="ts">
	import { formatBlogDate } from '$lib/api/blog';

	let { data } = $props();

	const blog = $derived(data.blog);
	// Direct .mp4/.webm files play in <video>; everything else is a YouTube/Vimeo player URL
	const isVideoFile = $derived(/\.(mp4|webm)(\?|$)/i.test(blog.video_url ?? ''));
</script>

<svelte:head>
	<title>{blog.title} | SAPS Blog</title>
	{#if blog.excerpt}
		<meta name="description" content={blog.excerpt} />
		<meta property="og:description" content={blog.excerpt} />
	{/if}
	<meta property="og:title" content={blog.title} />
	<meta property="og:type" content="article" />
	{#if blog.thumbnail_url}
		<meta property="og:image" content={blog.thumbnail_url} />
	{/if}
</svelte:head>

<!-- blog detail: header -->
<section class="bg-brand-black text-white">
	<div class="site-wrap py-10 md:py-14">
		<a
			href="/blogs"
			class="font-display inline-flex items-center gap-2 text-sm font-bold tracking-[0.12em] text-stone-300 uppercase hover:text-white"
		>
			<i class="fas fa-arrow-left text-xs"></i> All Articles
		</a>
		{#if blog.published_at}
			<p class="eyebrow mt-6">
				<time datetime={blog.published_at}>{formatBlogDate(blog.published_at)}</time>
			</p>
		{/if}
		<h1 class="mt-3 max-w-5xl text-4xl leading-none font-extrabold text-white uppercase md:text-6xl">
			{blog.title}
		</h1>
	</div>
</section>

<!-- blog detail: body -->
<article class="site-wrap max-w-4xl py-8 md:py-12">
	<!-- BlogPublicDetailHandler: blog.video_url (featured video replaces the thumbnail) -->
	{#if blog.video_url && isVideoFile}
		<!-- svelte-ignore a11y_media_has_caption -->
		<video
			src={blog.video_url}
			poster={blog.thumbnail_url || undefined}
			controls
			preload="metadata"
			class="mb-8 aspect-video w-full rounded-lg bg-black shadow-[0_14px_35px_rgba(15,23,42,0.08)]"
		></video>
	{:else if blog.video_url}
		<iframe
			src={blog.video_url}
			title={blog.title}
			allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
			allowfullscreen
			class="mb-8 aspect-video w-full rounded-lg bg-black shadow-[0_14px_35px_rgba(15,23,42,0.08)]"
		></iframe>
	{:else if blog.thumbnail_url}
		<img
			src={blog.thumbnail_url}
			alt=""
			class="mb-8 aspect-[16/9] w-full rounded-lg object-cover shadow-[0_14px_35px_rgba(15,23,42,0.08)]"
		/>
	{/if}

	<!-- Content is admin-authored HTML from the backend TinyMCE editor -->
	<div
		class="prose prose-stone prose-lg prose-headings:font-display prose-headings:uppercase prose-a:text-brand-red prose-img:rounded-lg max-w-none [&_iframe]:aspect-video [&_iframe]:h-auto [&_iframe]:w-full [&_iframe]:rounded-lg [&_video]:w-full [&_video]:rounded-lg"
	>
		{@html blog.content}
	</div>

	<div class="mt-12 border-t border-slate-200 pt-6">
		<a href="/blogs" class="btn-secondary">
			<i class="fas fa-arrow-left text-xs"></i> Back to Blog
		</a>
	</div>
</article>
