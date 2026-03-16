<script lang="ts">
	import { base } from '$app/paths';
</script>

<svelte:head>
	<title>Privacy Policy | All-Purpose Unit Converter</title>
	<meta name="description" content="Read how this fully client-side unit converter protects your privacy with zero data collection and no server interaction." />
	<meta property="og:title" content="Privacy Policy | All-Purpose Unit Converter" />
	<meta property="og:description" content="Read how this fully client-side unit converter protects your privacy with zero data collection and no server interaction." />
	<meta property="og:url" content="{base}/privacy" />
	<meta property="og:type" content="website" />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout">
	<div class="breadcrumbs">
		<a href="{base}/">Home</a>
		<span>/</span>
		<p>Privacy Policy</p>
	</div>

	<article class="prose">
		<h1>Privacy Policy</h1>

		<p class="post-meta">Effective Date: March 16, 2026</p>

		<h2>1. Introduction</h2>
		<p>Welcome to the <strong>All-Purpose Unit Converter</strong>, a free, open, client-side web utility hosted statically on GitHub Pages. This Privacy Policy explains our practices regarding any information related to your use of the converter. Because the tool runs <strong>entirely in your web browser</strong> and never communicates with any server after the initial page load, <strong>we collect, store, or process zero personal data or user content</strong>. Our commitment is to maximum privacy by design.</p>

		<h2>2. Information We Do Not Collect</h2>
		<p>We do not collect any of the following:</p>
		<ul>
			<li><strong>Personal Identifiable Information</strong> — names, email addresses, IP addresses, or any identifiers</li>
			<li><strong>Usage Analytics</strong> — page views, session duration, conversion events, or interaction patterns</li>
			<li><strong>Input Data</strong> — the numbers or units you enter are processed locally and never transmitted</li>
			<li><strong>Device or Browser Fingerprint</strong> — screen resolution, user-agent strings, or geolocation</li>
			<li><strong>Cookies or Local Identifiers</strong> — no tracking cookies, localStorage keys, or session tokens are set by us</li>
		</ul>
		<p>All conversion logic, precision calculations, and bidirectional updates happen <strong>exclusively on your device</strong> using JavaScript. After the static files are cached, the tool functions offline with no network activity.</p>

		<h2>3. How the Converter Operates</h2>
		<p>When you select a category, choose units, and enter values:</p>
		<ul>
			<li>Everything is computed in-memory using pre-defined constants and formulas</li>
			<li>No data is sent to us, to GitHub, or to any third-party API</li>
			<li>Browser features like clipboard copy (if implemented later) are triggered locally</li>
			<li>Any temporary values exist only during your current tab session and vanish on refresh or close</li>
		</ul>
		<p>This architecture guarantees <strong>complete data isolation</strong> — your conversions never leave your computer or phone.</p>

		<h2>4. Third-Party Services & Hosting</h2>
		<p>The site is hosted statically via GitHub Pages, which may log standard HTTP access requests (IP, timestamp, requested path) for server operation and abuse prevention. These logs are controlled by GitHub and not accessible to us. We do not use analytics providers, ad networks, CDNs with tracking, or any embedded scripts that phone home.</p>

		<h2>5. Security Considerations</h2>
		<p>While we collect nothing, we recommend:</p>
		<ul>
			<li>Using an up-to-date, secure browser</li>
			<li>Avoiding public or shared devices for sensitive conversions</li>
			<li>Clearing browser cache periodically if concerned about local artifacts</li>
		</ul>

		<h2>6. Children’s Privacy</h2>
		<p>The converter is not directed at children under 13. We do not knowingly target or collect data from minors.</p>

		<h2>7. Changes to This Policy</h2>
		<p>We may revise this Privacy Policy occasionally. Updates will appear here with a new effective date. Because no data is collected, core privacy promises remain unchanged.</p>

		<p class="italic-note">By using the All-Purpose Unit Converter you acknowledge and accept this <strong>zero-collection</strong> privacy model. Your trust matters — thank you for choosing a privacy-respecting tool.</p>
	</article>
</div>

<style>
	/* Reuse the same styles from blog posts */
	.post-layout { max-width: 800px; padding-top: 2rem; padding-bottom: 4rem; }
	.breadcrumbs { display: flex; align-items: center; gap: 0.5rem; margin-bottom: 1.5rem; font-size: 0.9rem; color: var(--text-secondary); }
	.breadcrumbs a { color: var(--accent-secondary); }
	.breadcrumbs a:hover { text-decoration: underline; }
	.breadcrumbs p { margin: 0; }
	.prose { line-height: 1.8; }
	.prose .post-meta { color: var(--text-secondary); font-size: 0.9rem; margin-bottom: 2rem; border-bottom: 1px solid var(--border-color); padding-bottom: 1rem; }
	.prose h1, .prose h2 { color: var(--accent-secondary); }
	.prose h1 { font-size: 2.5rem; margin-bottom: 0.5rem; }
	.prose h2 { margin-top: 2.5rem; border-bottom: 1px solid var(--secondary-bg); padding-bottom: 0.5rem; }
	.prose p { color: var(--text-primary); }
	.prose ul { list-style-type: '→ '; padding-left: 1.5rem; color: var(--text-primary); }
	.prose ul li::marker { color: var(--accent-primary); }
	.prose ul li { padding-left: 0.5rem; margin-bottom: 0.5rem; }
	.prose .italic-note { font-style: italic; color: var(--text-secondary); text-align: center; margin-top: 3rem; }
</style>