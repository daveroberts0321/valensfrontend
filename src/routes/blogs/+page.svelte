<script lang="ts">
	import { formatBlogDate } from '$lib/api/blog';

	let { data } = $props();

	const blogs = $derived(data.blogs);
</script>

<svelte:head>
	<title>Blog | SAPS Security Training</title>
	<meta
		name="description"
		content="Security insights, training updates, and field lessons from Southern Asset Protection Services."
	/>
</svelte:head>

<!-- blogs: page header -->
<section class="bg-brand-black text-white">
	<div class="site-wrap py-10 md:py-14">
		<p class="eyebrow">SAPS Articles</p>
		<h1 class="mt-3 max-w-4xl text-5xl leading-none font-extrabold text-white uppercase md:text-7xl">
			Blog
		</h1>
		<p class="mt-5 max-w-3xl text-base leading-7 text-stone-300 md:text-lg">
			Security insights, training updates, and lessons from the field.
		</p>
	</div>
</section>

<!-- blogs: list of posts with thumbnails -->
<section class="site-wrap py-8 md:py-12">
	{#if blogs.length === 0}
		<div class="section-card-light p-10 text-center">
			<p class="font-display text-4xl leading-none font-bold text-stone-900 uppercase">
				No Posts Yet
			</p>
			<p class="mt-3 text-sm leading-7 text-black">Check back soon for new articles.</p>
		</div>
	{:else}
		<ul class="grid gap-5">
			{#each blogs as blog (blog.id)}
				<li>
					<article
						class="section-card-light group grid overflow-hidden transition hover:-translate-y-0.5 hover:shadow-[0_18px_40px_rgba(15,23,42,0.1)] sm:grid-cols-[16rem_minmax(0,1fr)] md:grid-cols-[20rem_minmax(0,1fr)]"
					>
						<a
							href={`/blogs/${blog.slug}`}
							class="relative block aspect-[16/10] overflow-hidden bg-[linear-gradient(135deg,rgba(199,7,5,0.8),rgba(16,16,16,0.95))] sm:aspect-auto sm:min-h-44"
							tabindex="-1"
							aria-hidden="true"
						>
							{#if blog.thumbnail_url}
								<img
									src={blog.thumbnail_url}
									alt=""
									loading="lazy"
									class="absolute inset-0 h-full w-full object-cover object-center transition duration-300 group-hover:scale-105"
								/>
							{:else}
								<div class="absolute inset-0 flex items-center justify-center">
									<i class="fas fa-newspaper text-5xl text-white"></i>
								</div>
							{/if}
						</a>

						<div class="flex flex-col gap-3 p-6">
							{#if blog.published_at}
								<time
									datetime={blog.published_at}
									class="text-xs font-semibold tracking-[0.12em] text-brand-red uppercase"
								>
									{formatBlogDate(blog.published_at)}
								</time>
							{/if}
							<a href={`/blogs/${blog.slug}`} class="block">
								<h2
									class="font-display group-hover:text-brand-red text-3xl leading-none font-bold tracking-[0.04em] text-stone-900 uppercase md:text-4xl"
								>
									{blog.title}
								</h2>
							</a>
							{#if blog.excerpt}
								<p class="line-clamp-3 text-sm leading-6 text-black">{blog.excerpt}</p>
							{/if}
							<a
								href={`/blogs/${blog.slug}`}
								class="font-display mt-auto inline-flex items-center gap-2 text-sm font-bold tracking-[0.12em] text-stone-900 uppercase hover:text-brand-red"
							>
								Read Article <i class="fas fa-arrow-right text-xs"></i>
							</a>
						</div>
					</article>
				</li>
			{/each}
		</ul>
	{/if}
</section>
