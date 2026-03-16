<script>
	import { base } from '$app/paths';
	import { fly } from 'svelte/transition';

	const posts = [
		{
			href: '/blog/posts/post1',
			title: 'Welcome to the AxelBase Converter',
			tag: 'Introduction',
			description: 'A quick introduction to this real-time, client-side converter that handles length, mass, temperature, and more.'
		},
		{
			href: '/blog/posts/post2',
			title: 'How Live Bidirectional Conversion Works',
			tag: 'Tech',
			description: 'Understand why you can type in either field and see instant updates without any server involvement.'
		},
		{
			href: '/blog/posts/post3',
			title: 'Precision Rules: Extra Decimals',
			tag: 'Accuracy',
			description: 'Learn how the converter automatically decides the number of decimal places for high-precision tasks.'
		},
		{
			href: '/blog/posts/post4',
			title: 'Temperature Conversions Explained',
			tag: 'Formulas',
			description: 'Detailed look at the exact formulas used for Celsius ↔ Fahrenheit ↔ Kelvin and what to expect.'
		},
		{
			href: '/blog/posts/post5',
			title: 'Choosing Units for Common Tasks',
			tag: 'Guide',
			description: 'Practical guide to picking the best units for everyday scenarios: cooking, travel, and science.'
		},
		{
			href: '/blog/posts/post6',
			title: 'Speed, Area, and Derived Units',
			tag: 'Science',
			description: 'How speed (m/s, km/h, mph) and area (m², acres) conversions are handled accurately in real time.'
		},
		{
			href: '/blog/posts/post7',
			title: 'Tips for Maximum Accuracy',
			tag: 'Pro Tips',
			description: 'Best practices when working with very small or large numbers and avoiding floating-point surprises.'
		}
	];
</script>

<svelte:head>
	<title>Blog | AxelBase Insights</title>
	<meta name="description" content="Learn how to get the most accurate conversions using AxelBase." />
</svelte:head>

<div class="container py-5">
	<header class="text-center mb-5 pb-4">
		<h1 class="display-4 fw-bold mb-3" style="color: var(--brand-green);">
			Converter Insights
		</h1>
		<p class="lead text-muted mx-auto" style="max-width: 700px;">
			Explore our latest guides on precision, unit types, and how to get the most out of AxelBase.
		</p>
	</header>

	<div class="posts-grid">
		{#each posts as post, i}
			<div in:fly={{ y: 20, duration: 400, delay: i * 100 }}>
				<a href="{base}{post.href}" class="card post-card h-100 text-decoration-none p-2">
					<div class="card-body d-flex flex-column">
						<div class="mb-3">
							<span class="badge-tag">{post.tag}</span>
						</div>
						<h2 class="post-title h5 mb-3">{post.title}</h2>
						<p class="post-description text-muted small flex-grow-1 mb-4">
							{post.description}
						</p>
						<div class="mt-auto d-flex align-items-center justify-content-between">
							<span class="read-more fw-bold">Read Article</span>
							<div class="arrow-circle">
								<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 16 16">
									<path fill-rule="evenodd" d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8z"/>
								</svg>
							</div>
						</div>
					</div>
				</a>
			</div>
		{/each}
	</div>
</div>

<style>
	.posts-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
		gap: 2rem;
	}

	.post-card {
		border: 1px solid rgba(52, 59, 41, 0.08);
		background: white;
		border-radius: 24px; /* Very bubbly */
		transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
	}

	.post-card:hover {
		transform: translateY(-8px) scale(1.02);
		box-shadow: 0 20px 40px rgba(52, 59, 41, 0.12) !important;
		border-color: var(--brand-green);
	}

	.badge-tag {
		background: var(--brand-light-green);
		color: var(--brand-green);
		padding: 6px 14px;
		border-radius: 50px;
		font-size: 0.75rem;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.5px;
	}

	.post-title {
		color: var(--brand-green);
		font-weight: 700;
		line-height: 1.4;
	}

	.read-more {
		color: var(--brand-green);
		font-size: 0.9rem;
	}

	.arrow-circle {
		width: 32px;
		height: 32px;
		background: var(--brand-green);
		color: white;
		border-radius: 50%;
		display: flex;
		align-items: center;
		justify-content: center;
		transition: transform 0.3s ease;
	}

	.post-card:hover .arrow-circle {
		transform: translateX(5px);
	}

	@media (max-width: 768px) {
		.posts-grid {
			grid-template-columns: 1fr;
		}
	}
</style>