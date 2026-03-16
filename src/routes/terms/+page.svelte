<script lang="ts">
	import { base } from '$app/paths';
</script>

<svelte:head>
	<title>Terms and Conditions | All-Purpose Unit Converter</title>
	<meta name="description" content="Terms of use for the free, client-side All-Purpose Unit Converter – no warranties, intended for informational purposes." />
	<meta property="og:title" content="Terms and Conditions | All-Purpose Unit Converter" />
	<meta property="og:description" content="Terms of use for the free, client-side All-Purpose Unit Converter – no warranties, intended for informational purposes." />
	<meta property="og:url" content="{base}/terms" />
	<meta property="og:type" content="website" />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout">
	<div class="breadcrumbs">
		<a href="{base}/">Home</a>
		<span>/</span>
		<p>Terms and Conditions</p>
	</div>

	<article class="prose">
		<h1>Terms and Conditions</h1>

		<p class="post-meta">Effective Date: March 16, 2026</p>

		<h2>1. Acceptance of Terms</h2>
		<p>By accessing or using the <strong>All-Purpose Unit Converter</strong> (the “Service”), you agree to be bound by these Terms and Conditions (“Terms”). If you do not agree, you must not use the Service. The Service is provided free of charge as a static, client-side web utility.</p>

		<h2>2. Description of Service</h2>
		<p>The Service is a browser-based tool that performs real-time unit conversions between categories such as length, mass, temperature, volume, area, and speed. All calculations occur locally using hard-coded factors and formulas. <strong>No account, login, or data submission is required or possible</strong>.</p>

		<h2>3. No Warranties – As-Is Basis</h2>
		<p>The Service is provided “as is” and “as available” without any warranties of any kind, express or implied, including but not limited to accuracy, reliability, fitness for a particular purpose, or non-infringement. Conversion results depend on the precision of the embedded factors and browser arithmetic; <strong>we do not guarantee results are error-free or suitable for critical applications</strong> (engineering, medical, legal, financial, safety-related, etc.). Always verify important measurements independently.</p>

		<h2>4. Limitation of Liability</h2>
		<p>To the fullest extent permitted by law, we shall not be liable for any direct, indirect, incidental, consequential, special, or punitive damages arising from your use of — or inability to use — the Service, even if advised of the possibility of such damages. This includes any loss of data, profits, or business interruption, even though no data is collected or stored by us.</p>

		<h2>5. Prohibited Uses</h2>
		<p>You may not use the Service:</p>
		<ul>
			<li>To violate any applicable law or regulation</li>
			<li>To infringe intellectual property rights of others</li>
			<li>In any way that could damage, disable, overburden, or impair the static hosting infrastructure (e.g., excessive automated requests)</li>
			<li>To attempt to reverse-engineer or extract the conversion constants for commercial redistribution without permission</li>
		</ul>

		<h2>6. Intellectual Property</h2>
		<p>The design, layout, JavaScript logic, and conversion data are © 2026 the creator. You may use the Service for personal, non-commercial purposes. Forking or adapting the open-source code (if made available) must follow the repository license. The name “All-Purpose Unit Converter” and associated branding may not be used commercially without written consent.</p>

		<h2>7. Modifications to the Service</h2>
		<p>We reserve the right to modify, suspend, or discontinue the Service at any time without notice or liability.</p>

		<h2>8. Governing Law</h2>
		<p>These Terms are governed by the laws of the jurisdiction where the site maintainer resides, without regard to conflict-of-law principles.</p>

		<h2>9. Changes to Terms</h2>
		<p>We may update these Terms periodically. Continued use after changes constitutes acceptance of the revised Terms.</p>

		<p class="italic-note">The All-Purpose Unit Converter exists to provide a simple, accurate, privacy-respecting conversion experience. Thank you for using it responsibly.</p>
	</article>
</div>

<style>
	/* Identical style block as Privacy page and blog posts */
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