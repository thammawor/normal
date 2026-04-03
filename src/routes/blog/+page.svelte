<script lang="ts">
	import { onMount } from 'svelte';

	type BlogPost = {
		slug: string;
		title: string;
		date: string;
		tags: string[];
		excerpt: string;
		published: boolean;
	};

	const posts: BlogPost[] = [
		{
			slug: 'core-truth-logic',
			title: 'Core Truth: The Logic of Dissolution',
			date: '2026-04-01',
			tags: ['Philosophy', 'Logic Hub'],
			excerpt:
				"Synthesizing knowledge isn't about accumulation — it's about dissolving the boundaries between systems to reveal the underlying pattern.",
			published: true
		},
		{
			slug: 'human-blueprint-intro',
			title: 'Understanding the Human Blueprint',
			date: '2026-03-28',
			tags: ['MBTI', 'Enneagram', 'Bazi'],
			excerpt:
				"MBTI, Enneagram, and Bazi aren't separate systems — they're different lenses on the same core structure.",
			published: true
		},
		{
			slug: 'ten-gods-deep-dive',
			title: 'Ten Gods (十神) — A Practical Guide',
			date: '2026-03-20',
			tags: ['Bazi', 'Ten Gods'],
			excerpt:
				"The Ten Gods aren't mystical entities — they're a framework for understanding how elemental forces interact within a person's chart.",
			published: true
		}
	];

	let searchQuery = $state('');

	let filteredPosts = $derived.by(() => {
		if (!searchQuery.trim()) return posts;
		const q = searchQuery.toLowerCase();
		return posts.filter(
			(p) =>
				p.title.toLowerCase().includes(q) ||
				p.tags.some((t) => t.toLowerCase().includes(q)) ||
				p.excerpt.toLowerCase().includes(q)
		);
	});
</script>

<svelte:head>
	<title>Blog — The Logic Hub</title>
	<meta name="description" content="Synthesized insights and core truths." />
</svelte:head>

<div class="blog-page">
	<header class="blog-header">
		<h1>Blog</h1>
		<p class="subtitle">Synthesized insights & core truths</p>
		<input
			type="text"
			placeholder="Search posts or tags..."
			bind:value={searchQuery}
			class="search-input"
		/>
	</header>

	<div class="posts-grid">
		{#each filteredPosts as post (post.slug)}
			<a href="/blog/{post.slug}" class="card post-card">
				<div class="post-meta">
					<time datetime={post.date}>{post.date}</time>
					<div class="tags">
						{#each post.tags as tag (tag)}
							<span class="tag">{tag}</span>
						{/each}
					</div>
				</div>
				<h2 class="post-title">{post.title}</h2>
				<p class="post-excerpt">{post.excerpt}</p>
				<span class="read-more">Read more →</span>
			</a>
		{:else}
			<p class="no-results">No posts found matching "{searchQuery}".</p>
		{/each}
	</div>
</div>

<style>
	.blog-page {
		max-width: 900px;
		margin: 0 auto;
	}

	.blog-header {
		margin-bottom: 2.5rem;
		text-align: center;
	}

	.blog-header h1 {
		font-size: 2.25rem;
		font-weight: 700;
		margin-bottom: 0.5rem;
	}

	.subtitle {
		color: var(--text-muted);
		font-size: 1.1rem;
		margin-bottom: 1.5rem;
	}

	.search-input {
		width: 100%;
		max-width: 400px;
		padding: 0.6rem 1rem;
		border: 1px solid var(--border-color);
		border-radius: 8px;
		outline: none;
		font-size: 0.95rem;
		transition: border-color 0.2s;
	}

	.search-input:focus {
		border-color: var(--primary);
	}

	.posts-grid {
		display: grid;
		gap: 1.5rem;
	}

	.post-card {
		display: block;
		text-decoration: none;
		color: inherit;
	}

	.post-meta {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 0.75rem;
		font-size: 0.85rem;
	}

	.post-meta time {
		color: var(--text-muted);
	}

	.tags {
		display: flex;
		gap: 0.4rem;
		flex-wrap: wrap;
		justify-content: flex-end;
	}

	.tag {
		background: var(--primary);
		color: white;
		padding: 0.15rem 0.5rem;
		border-radius: 4px;
		font-size: 0.75rem;
	}

	.post-title {
		font-size: 1.35rem;
		font-weight: 600;
		margin-bottom: 0.5rem;
	}

	.post-excerpt {
		color: var(--text-muted);
		line-height: 1.6;
		margin-bottom: 0.75rem;
	}

	.read-more {
		color: var(--primary);
		font-weight: 500;
		font-size: 0.9rem;
	}

	.no-results {
		text-align: center;
		color: var(--text-muted);
		padding: 2rem;
	}
</style>
