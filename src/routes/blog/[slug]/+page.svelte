<script lang="ts">
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	const { post, notFound } = data;
</script>

{#if notFound}
	<div class="not-found">
		<h1>Post Not Found</h1>
		<p>The blog post you're looking for doesn't exist.</p>
		<a href="/blog" class="back-link">← Back to Blog</a>
	</div>
{:else}
	<svelte:head>
		<title>{post.title} — The Logic Hub</title>
		<meta name="description" content={post.excerpt} />
	</svelte:head>

	<article class="blog-post">
		<header class="post-header">
			<a href="/blog" class="back-link">← Back to Blog</a>
			<h1>{post.title}</h1>
			<div class="post-meta">
				<time datetime={post.date}>{post.date}</time>
				<div class="tags">
					{#each post.tags as tag (tag)}
						<span class="tag">{tag}</span>
					{/each}
				</div>
			</div>
		</header>

		<div class="post-content">
			{@html post.content}
		</div>

		<footer class="post-footer">
			<a href="/blog" class="back-link">← Back to Blog</a>
		</footer>
	</article>
{/if}

<style>
	.blog-post {
		max-width: 750px;
		margin: 0 auto;
	}

	.post-header {
		margin-bottom: 2.5rem;
		padding-bottom: 1.5rem;
		border-bottom: 1px solid var(--border-color);
	}

	.back-link {
		display: inline-block;
		color: var(--primary);
		text-decoration: none;
		font-weight: 500;
		margin-bottom: 1rem;
	}

	.back-link:hover {
		text-decoration: underline;
	}

	.post-header h1 {
		font-size: 2.25rem;
		font-weight: 700;
		margin-bottom: 1rem;
		line-height: 1.3;
	}

	.post-meta {
		display: flex;
		justify-content: space-between;
		align-items: center;
		font-size: 0.9rem;
	}

	.post-meta time {
		color: var(--text-muted);
	}

	.tags {
		display: flex;
		gap: 0.4rem;
	}

	.tag {
		background: var(--primary);
		color: white;
		padding: 0.15rem 0.5rem;
		border-radius: 4px;
		font-size: 0.75rem;
	}

	.post-content {
		line-height: 1.8;
		font-size: 1.05rem;
	}

	.post-content :global(h2) {
		font-size: 1.5rem;
		font-weight: 600;
		margin: 2rem 0 1rem;
	}

	.post-content :global(h3) {
		font-size: 1.25rem;
		font-weight: 600;
		margin: 1.5rem 0 0.75rem;
	}

	.post-content :global(p) {
		margin-bottom: 1.25rem;
	}

	.post-content :global(ul),
	.post-content :global(ol) {
		margin-bottom: 1.25rem;
		padding-left: 1.5rem;
	}

	.post-content :global(li) {
		margin-bottom: 0.5rem;
	}

	.post-content :global(code) {
		background: #f1f5f9;
		padding: 0.15rem 0.4rem;
		border-radius: 4px;
		font-size: 0.9em;
	}

	.post-content :global(pre) {
		background: #1e293b;
		color: #e2e8f0;
		padding: 1rem;
		border-radius: 8px;
		overflow-x: auto;
		margin-bottom: 1.5rem;
	}

	.post-content :global(pre code) {
		background: none;
		padding: 0;
		color: inherit;
	}

	.post-content :global(blockquote) {
		border-left: 4px solid var(--primary);
		padding-left: 1rem;
		margin: 1.5rem 0;
		color: var(--text-muted);
		font-style: italic;
	}

	.post-content :global(img) {
		max-width: 100%;
		border-radius: 8px;
		margin: 1.5rem 0;
	}

	.post-footer {
		margin-top: 3rem;
		padding-top: 1.5rem;
		border-top: 1px solid var(--border-color);
	}

	.not-found {
		text-align: center;
		padding: 4rem 2rem;
	}

	.not-found h1 {
		font-size: 2rem;
		margin-bottom: 1rem;
	}

	.not-found p {
		color: var(--text-muted);
		margin-bottom: 1.5rem;
	}
</style>
