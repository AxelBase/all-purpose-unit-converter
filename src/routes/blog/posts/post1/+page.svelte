<script>
	import { base } from '$app/paths';
</script>

<svelte:head>
	<title>Welcome to the All-Purpose Unit Converter | Unit Converter Blog</title>
	<meta name="description" content="Discover how this real-time, high-precision unit converter simplifies everyday and technical conversions across multiple categories with automatic decimal handling." />
	<meta property="og:title" content="Welcome to the All-Purpose Unit Converter | Unit Converter Blog" />
	<meta property="og:description" content="Discover how this real-time, high-precision unit converter simplifies everyday and technical conversions across multiple categories with automatic decimal handling." />
	<meta property="og:url" content="{base}/blog/posts/post1" />
	<meta property="og:type" content="article" />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout">
	<div class="breadcrumbs">
		<a href="{base}/blog">Blog</a>
		<span>/</span>
		<p>Welcome to the All-Purpose Unit Converter</p>
	</div>

	<article class="prose">
		<h1>Welcome to the All-Purpose Unit Converter</h1>

		<p class="post-meta">Published: March 10, 2026</p>

		<p>This tool is a fast, completely client-side unit converter that lets you switch between units in length, mass, temperature, volume, area, speed and several other categories instantly. As soon as you type a number in one field the matching value appears in the second field, and you can edit either side at any time. No buttons to press, no page reloads, no data leaves your browser.</p>

		<h2>What makes this converter different</h2>

		<p>Most online converters show fixed decimal places that are either too few for scientific work or unnecessarily long for daily use. This tool follows a smarter rule: it always displays one extra decimal place beyond what the actual conversion factor requires, but never fewer than six decimals when dealing with very small factors. That means you get clean, trustworthy numbers whether you are converting kilometers to miles or milligrams to ounces.</p>

		<p>The interface is simple. First pick a category from the dropdown. Two unit selectors appear automatically. Choose the from unit and the to unit, type your value in either box, and watch the result update live. There is also a swap button that flips both units and values in one click so you can compare directions quickly.</p>

		<h2>Everyday and technical use cases</h2>

		<p>At home you might convert cups to milliliters while following a recipe, or kilograms to pounds when tracking body weight. On the road you can change kilometers per hour to miles per hour without mental math. In technical fields the extra precision becomes valuable when you move between meters and inches in engineering drawings or when you need accurate speed values in knots versus meters per second for navigation or meteorology.</p>

		<p>Temperature works differently because it uses exact linear formulas instead of simple multiplication. The tool handles Celsius, Fahrenheit and Kelvin conversions with the correct offsets so the results stay reliable even near absolute zero or boiling points.</p>

		<h2>Getting started</h2>

		<ul>
			<li>Open the main page and select any category</li>
			<li>Pick your starting unit and target unit</li>
			<li>Type a number in the first or second field</li>
			<li>Watch the opposite field update instantly</li>
			<li>Use the swap button whenever you want to reverse the direction</li>
		</ul>

		<p>This converter runs entirely in your browser and works offline after the first visit. It was built to be accurate, fast and easy no matter which units you need most often.</p>

		<p class="italic-note">More detailed guides on specific categories and precision behavior coming soon.</p>
	</article>
</div>

<style>
	.post-layout {
		max-width: 800px;
		padding-top: 2rem;
		padding-bottom: 4rem;
	}

	.breadcrumbs {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		margin-bottom: 1.5rem;
		font-size: 0.9rem;
		color: var(--text-secondary);
	}

	.breadcrumbs a {
		color: var(--accent-secondary);
	}

	.breadcrumbs a:hover {
		text-decoration: underline;
	}

	.breadcrumbs p {
		margin: 0;
	}

	.prose {
		line-height: 1.8;
	}

	.prose .post-meta {
		color: var(--text-secondary);
		font-size: 0.9rem;
		margin-bottom: 2rem;
		border-bottom: 1px solid var(--border-color);
		padding-bottom: 1rem;
	}

	.prose h1, .prose h2{
		color: var(--accent-secondary);
	}

	.prose h1 {
		font-size: 2.5rem;
		margin-bottom: 0.5rem;
	}

	.prose h2 {
		margin-top: 2.5rem;
		border-bottom: 1px solid var(--secondary-bg);
		padding-bottom: 0.5rem;
	}

	.prose p {
		color: var(--text-primary);
	}

	.prose ul {
		list-style-type: '→ ';
		padding-left: 1.5rem;
		color: var(--text-primary);
	}

	.prose ul li::marker {
		color: var(--accent-primary);
	}

	.prose ul li {
		padding-left: 0.5rem;
		margin-bottom: 0.5rem;
	}

	.prose .italic-note {
		font-style: italic;
		color: var(--text-secondary);
		text-align: center;
		margin-top: 3rem;
	}
</style>