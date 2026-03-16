<script lang="ts">
	import "../app.css";
	import { base } from '$app/paths';
	import { fly, fade } from 'svelte/transition';
	
	const currentYear = new Date().getFullYear();
	let isDropdownOpen = false;
	
	function toggleDropdown() { isDropdownOpen = !isDropdownOpen; }
	function closeDropdown() { isDropdownOpen = false; }
	
	function clickOutside(node: HTMLElement) {
		const handleClick = (event: MouseEvent) => {
			if (node && !node.contains(event.target as Node)) {
				node.dispatchEvent(new CustomEvent('click_outside'));
			}
		};
		document.addEventListener('click', handleClick, true);
		return {
			destroy() { document.removeEventListener('click', handleClick, true); }
		};
	}
</script>

<header class="custom-navbar sticky-top shadow-sm">
	<nav class="container d-flex justify-content-between align-items-center py-2">
		<div class="d-flex align-items-center gap-3">
			<a href="{base}/" class="d-flex align-items-center text-decoration-none">
				<img src="{base}/AxelLab-Logo.ico" alt="Logo" style="height: 42px;" class="me-2" />
				<span class="fw-bold fs-4" style="color: var(--brand-green);">AxelBase</span>
			</a>

			<div class="position-relative ms-2" use:clickOutside on:click_outside={closeDropdown}>
				<button 
					class="btn-bubbly d-flex align-items-center gap-2"
					on:click={toggleDropdown}
				>
					<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
						<path d="M2,21V19H20V21H2M20,8V5H4V8H20M20,10H4V13C4,14.38 4.5,15.63 5.31,16.58L11.64,19H12.36L18.69,16.58C19.5,15.63 20,14.38 20,13V10M16,2H8V4H16V2Z" />
					</svg>
					<span class="d-none d-md-inline">Coffee</span>
				</button>

				{#if isDropdownOpen}
					<div class="bmac-dropdown mt-2" transition:fly={{ y: -10, duration: 300 }}>
						<a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener">
							<span class="amount">$3</span> <span>One Coffee</span>
						</a>
						<a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener">
							<span class="amount">$5</span> <span>Two Coffees</span>
						</a>
						<a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener">
							<span class="amount">$10</span> <span>Mega Coffee</span>
						</a>
						<a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" class="custom-link">
							Own Amount
						</a>
						<a href="bitcoin:bc1q3p0e6vt492m4w4fpz5m2cl4zcfuqqkgaj6myc9" class="custom-link crypto">
							Bitcoin Support
						</a>
					</div>
				{/if}
			</div>
		</div>

		<ul class="nav-links d-none d-lg-flex align-items-center gap-4 m-0 list-unstyled">
			<li><a href="{base}/">Home</a></li>
			<li><a href="{base}/#about">About</a></li>
			<li><a href="{base}/#how-to-use">How to use</a></li>
			<li><a href="{base}/#faq">FAQ</a></li>
			<li><a href="{base}/blog" class="blog-btn">Blog</a></li>
		</ul>
	</nav>
</header>

<main class="min-vh-100 pb-5">
	<slot />
</main>

<footer class="releative border-top py-3">
	<div class="container d-flex flex-column flex-md-row justify-content-between align-items-center small text-muted">
		<p class="m-0">© {currentYear} AxelBase All-Purpose Unit Converter</p>
		<div class="d-flex gap-3">
			<a href="{base}/privacy" class="text-decoration-none footer-link">Privacy</a>
			<a href="{base}/terms" class="text-decoration-none footer-link">Terms</a>
		</div>
	</div>
</footer>

<style>
	.nav-links a {
		text-decoration: none;
		color: #555;
		font-weight: 600;
		font-size: 0.95rem;
		transition: color 0.3s;
	}
	.nav-links a:hover { color: var(--brand-green); }
	
	.blog-btn {
		background: var(--brand-light-green);
		padding: 6px 16px;
		border-radius: 12px;
		color: var(--brand-green) !important;
	}

	.bmac-dropdown {
		position: absolute;
		top: 100%;
		left: 0;
		width: 220px;
		background: white;
		border-radius: 18px;
		box-shadow: 0 15px 35px rgba(0,0,0,0.1);
		padding: 10px;
		z-index: 1100;
		border: 1px solid #eee;
	}

	.bmac-dropdown a {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 10px 15px;
		color: #444;
		text-decoration: none;
		font-size: 0.9rem;
		border-radius: 10px;
		transition: background 0.2s;
	}

	.bmac-dropdown a:hover { background: var(--brand-light-green); }
	
	.amount { font-weight: 700; color: var(--brand-green); }
	
	.custom-link { 
		justify-content: center !important; 
		font-weight: 600; 
		border-top: 1px solid #f0f0f0;
		margin-top: 5px;
	}

	.footer-link:hover { color: var(--brand-green); }
</style>