<script>
	import { base } from '$app/paths';
	import { categories, getUnits, convert, getPrecision } from '$lib/conversions.js';

	let selectedCategory = $state('Length');
	let fromUnit = $state('');
	let toUnit = $state('');
	let fromValue = $state('');
	let toValue = $state('');

	$effect(() => {
		const unitsList = getUnits(selectedCategory);
		if (unitsList.length > 0) {
			fromUnit = unitsList[0];
			toUnit = unitsList.length > 1 ? unitsList[1] : unitsList[0];
			fromValue = '';
			toValue = '';
		}
	});

	function handleFromInput(e) {
		fromValue = e.currentTarget.value;
		if (!fromValue.trim()) { toValue = ''; return; }
		const num = parseFloat(fromValue);
		if (isNaN(num)) { toValue = ''; return; }
		if (fromUnit === toUnit) { toValue = fromValue; return; }
		const result = convert(num, fromUnit, toUnit, selectedCategory);
		const dec = getPrecision(fromUnit, toUnit, selectedCategory);
		toValue = result.toFixed(dec);
	}

	function handleToInput(e) {
		toValue = e.currentTarget.value;
		if (!toValue.trim()) { fromValue = ''; return; }
		const num = parseFloat(toValue);
		if (isNaN(num)) { fromValue = ''; return; }
		if (fromUnit === toUnit) { fromValue = toValue; return; }
		const result = convert(num, toUnit, fromUnit, selectedCategory);
		const dec = getPrecision(toUnit, fromUnit, selectedCategory);
		fromValue = result.toFixed(dec);
	}

	function swapUnits() {
		[fromUnit, toUnit] = [toUnit, fromUnit];
		[fromValue, toValue] = [toValue, fromValue];
	}
</script>

<svelte:head>
	<title>All-Purpose Unit Converter – Real-Time, High-Precision Conversions</title>
	<meta name="description" content="Free client-side unit converter with live bidirectional updates. Convert length, mass, temperature, volume, area, speed and more with automatic precision (1 extra decimal + min 6 for small factors). Works offline after first load." />
	<meta name="keywords" content="unit converter, length converter, weight converter, temperature converter, volume converter, area converter, speed converter, real-time converter, high precision converter, client-side converter" />
	
	<meta property="og:title" content="All-Purpose Unit Converter – Accurate & Instant Conversions" />
	<meta property="og:description" content="Convert any unit instantly in your browser. Bidirectional live typing, adaptive decimal precision, offline capable. Free, no ads, no tracking." />
	<meta property="og:url" content="{base}/" />
	<meta property="og:type" content="website" />
	<meta property="og:image" content="{base}/AxelLab-Logo1.jpg" /> <!-- add a real 1200×630 image if you have one -->
	
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="All-Purpose Unit Converter – Real-Time, High-Precision" />
	<meta name="twitter:description" content="Instant, accurate conversions across multiple categories – all in your browser, no data leaves your device." />
</svelte:head>

<div class="container py-5">
	<div class="row justify-content-center mb-5">
		<div class="col-lg-8">
			<div class="card p-4 p-md-5">
				<div class="text-center mb-4">
					<h1 class="fw-bold" style="color: var(--brand-green);">Unit Converter</h1>
					<p class="text-muted">Swift, bubbly, and precise conversions.</p>
				</div>

				<!-- svelte-ignore event_directive_deprecated -->
				<div class="mb-4">
					<!-- svelte-ignore a11y_label_has_associated_control -->
					<label class="form-label fw-600 small text-uppercase">Category</label>
					<select class="form-select form-select-lg" value={selectedCategory} on:input={(e) => selectedCategory = e.currentTarget.value}>
						{#each categories as cat}
							<option value={cat}>{cat}</option>
						{/each}
					</select>
				</div>

				<div class="row g-4 align-items-end">
					<!-- svelte-ignore event_directive_deprecated -->
					<div class="col-md-5">
						<!-- svelte-ignore a11y_label_has_associated_control -->
						<label class="form-label small text-uppercase">From ({fromUnit})</label>
						<select class="form-select mb-2" value={fromUnit} on:input={(e) => { fromUnit = e.currentTarget.value; if (fromValue) handleFromInput({currentTarget: {value: fromValue}}); }}>
							{#each getUnits(selectedCategory) as unit}
								<option value={unit}>{unit}</option>
							{/each}
						</select>
						<input type="text" class="form-control form-control-lg" value={fromValue} on:input={handleFromInput} placeholder="0.00" />
					</div>

					<div class="col-md-2 text-center">
						<!-- svelte-ignore event_directive_deprecated -->
						<button class="btn btn-bubbly w-100" on:click={swapUnits} style="height: 52px;">
							↔
						</button>
					</div>

					<div class="col-md-5">
						<!-- svelte-ignore a11y_label_has_associated_control -->
						<label class="form-label small text-uppercase">To ({toUnit})</label>
						<!-- svelte-ignore event_directive_deprecated -->
						<select class="form-select mb-2" value={toUnit} on:input={(e) => { toUnit = e.currentTarget.value; if (toValue) handleToInput({currentTarget: {value: toValue}}); }}>
							{#each getUnits(selectedCategory) as unit}
								<option value={unit}>{unit}</option>
							{/each}
						</select>
						<!-- svelte-ignore event_directive_deprecated -->
						<input type="text" class="form-control form-control-lg" value={toValue} on:input={handleToInput} placeholder="0.00" />
					</div>
				</div>
			</div>
		</div>
	</div>

<!-- About Section -->
<section id="about" class="text-center py-5">
	<h2 class="fw-bold mb-4" style="color: var(--brand-green);">About This Unit Converter</h2>
	<div class="mx-auto" style="max-width: 800px; line-height: 1.7;">
		<p>This is a completely client-side, real-time All-Purpose Unit Converter built for anyone who values speed, accuracy, and privacy. Whether you're cooking, traveling, studying physics, engineering, or just comparing everyday measurements, the tool delivers instant bidirectional conversions without ever sending your data anywhere.</p>

		<p>Unlike many online converters that lock you into fixed decimal places or force one direction of input, this utility lets you type in <strong>either</strong> field at any time — the opposite updates immediately. Swap units with one click, and the values follow. All math happens in your browser using precise, hard-coded conversion factors and formulas. No servers, no tracking, no login, no ads.</p>

		<p>Precision is a core focus. For multiplicative conversions (length, mass, volume, area, speed, etc.), the tool automatically calculates the number of decimal places based on the conversion factor itself — always showing <strong>one extra decimal</strong> beyond what's needed for clean representation, with a strict <strong>minimum of 6 decimal places</strong> when factors are very small (e.g., micrograms to pounds or square kilometers to square millimeters). This prevents loss of meaningful detail without cluttering everyday results.</p>

		<p>Temperature is handled with exact linear formulas (Celsius ↔ Fahrenheit ↔ Kelvin) rather than simple ratios, ensuring correct offsets and reliable behavior near freezing, boiling, or absolute zero. Categories currently include Length, Mass, Temperature, Volume, Area, and Speed — covering the most common needs from kitchen scales to highway signs to scientific notation.</p>

		<p>The interface is intentionally minimal: one category dropdown, two unit selectors, two editable input fields, and a swap button. Everything updates live on every keystroke. Once loaded, the site works offline thanks to static hosting and browser caching. It was designed for reliability across devices — mobile, tablet, desktop — with touch-friendly controls and high-contrast dark mode.</p>

		<p>This converter exists because accurate, private, and frictionless unit conversion should not require an account, internet connection after first visit, or compromise on precision. Use it for recipes (cups ↔ milliliters), fitness (kg ↔ lb), travel (km/h ↔ mph), DIY projects (m² ↔ ft²), or technical work where small differences matter. Enjoy the clarity that comes from smart defaults and zero distractions.</p>

		<p class="text-muted mt-4"><em>Built for precision. Used anywhere. No compromises.</em></p>
	</div>
</section>

<!-- How to Use Section -->
<section id="how-to-use" class="bg-dark-subtle rounded-5 shadow-sm p-5 my-5">
	<h2 class="fw-bold text-center mb-5" style="color: var(--brand-green);">How to Use the Converter</h2>
	<div class="row g-5 text-center justify-content-center">
		<div class="col-md-4">
			<div class="fs-1 fw-bold mb-3 text-primary">1</div>
			<h5 class="mb-3">Choose Your Category</h5>
			<p class="text-muted">Start by selecting the type of conversion from the top dropdown: Length, Mass, Temperature, Volume, Area, or Speed. The two unit dropdowns below instantly update to show only the relevant options (e.g., Meter, Inch, Kilogram, Pound, Celsius, Fahrenheit, Liter, Gallon, Square Meter, Hectare, km/h, mph).</p>
		</div>
		<div class="col-md-4">
			<div class="fs-1 fw-bold mb-3 text-primary">2</div>
			<h5 class="mb-3">Enter a Value – Either Side</h5>
			<p class="text-muted">Type your number into the left (“From”) or right (“To”) input field — it does not matter which one. As you type, the opposite field updates instantly with the converted value. You can keep editing either box to fine-tune; the converter recalculates in real time, always in the correct direction. If the units are the same, it simply mirrors your input.</p>
		</div>
		<div class="col-md-4">
			<div class="fs-1 fw-bold mb-3 text-primary">3</div>
			<h5 class="mb-3">Swap, Compare, Copy</h5>
			<p class="text-muted">Click the ↔ Swap button to instantly exchange both units and values — perfect for quick comparisons. Results use adaptive precision: one extra decimal place beyond the conversion factor, or at least six decimals for very small/large factors. Copy the result manually or use browser selection. Everything stays local — no data is sent anywhere.</p>
		</div>
	</div>
	<div class="text-center mt-5">
		<p class="text-muted fst-italic">Pro tip: For temperature, remember the scales have offsets (not just ratios), so small changes in one unit can appear larger in another. Experiment freely — the tool follows your input instantly.</p>
	</div>
</section>

<!-- FAQ Section -->
<section id="faq" class="py-5">
	<h2 class="fw-bold text-center mb-5" style="color: var(--brand-green);">Frequently Asked Questions</h2>
	<div class="accordion" id="faqAccordion" style="max-width: 900px; margin: 0 auto;">
		
		<div class="accordion-item border-0 mb-3 shadow-sm rounded-4 overflow-hidden">
			<h2 class="accordion-header">
				<button class="accordion-button collapsed fw-semibold" type="button" data-bs-toggle="collapse" data-bs-target="#q1">
					Why does it show so many decimal places sometimes?
				</button>
			</h2>
			<div id="q1" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
				<div class="accordion-body text-muted">
					We follow a smart precision rule: the result always displays one more decimal place than the underlying conversion factor requires for clean representation, with a hard minimum of 6 decimals when factors are very small (e.g., mg to lb, km² to mm²). This prevents loss of significant figures in technical use while keeping casual results readable. Temperature uses fixed 6 decimals for consistency.
				</div>
			</div>
		</div>

		<div class="accordion-item border-0 mb-3 shadow-sm rounded-4 overflow-hidden">
			<h2 class="accordion-header">
				<button class="accordion-button collapsed fw-semibold" type="button" data-bs-toggle="collapse" data-bs-target="#q2">
					Does it work offline?
				</button>
			</h2>
			<div id="q2" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
				<div class="accordion-body text-muted">
					Yes — after the first load, the entire site (including all conversion factors and logic) is cached by your browser. You can use it fully offline on planes, remote areas, or when data is restricted. No internet is needed after initial visit.
				</div>
			</div>
		</div>

		<div class="accordion-item border-0 mb-3 shadow-sm rounded-4 overflow-hidden">
			<h2 class="accordion-header">
				<button class="accordion-button collapsed fw-semibold" type="button" data-bs-toggle="collapse" data-bs-target="#q3">
					Is my input data private / sent anywhere?
				</button>
			</h2>
			<div id="q3" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
				<div class="accordion-body text-muted">
					No data is collected or transmitted. All calculations happen locally in JavaScript. Your entered values never leave your device. We do not use analytics, cookies for tracking, or any server-side processing. See the full <a href="{base}/privacy" class="text-primary">Privacy Policy</a> for details.
				</div>
			</div>
		</div>

		<div class="accordion-item border-0 mb-3 shadow-sm rounded-4 overflow-hidden">
			<h2 class="accordion-header">
				<button class="accordion-button collapsed fw-semibold" type="button" data-bs-toggle="collapse" data-bs-target="#q4">
					Can I use it for scientific or professional work?
				</button>
			</h2>
			<div id="q4" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
				<div class="accordion-body text-muted">
					Yes — the adaptive precision and exact temperature formulas make it suitable for many technical contexts. However, it is provided as-is with no formal accuracy certification. For critical applications (engineering tolerances, medical dosing, legal measurements), always cross-check with certified tools or standards.
				</div>
			</div>
		</div>

		<div class="accordion-item border-0 mb-3 shadow-sm rounded-4 overflow-hidden">
			<h2 class="accordion-header">
				<button class="accordion-button collapsed fw-semibold" type="button" data-bs-toggle="collapse" data-bs-target="#q5">
					Why bidirectional input instead of one source field?
				</button>
			</h2>
			<div id="q5" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
				<div class="accordion-body text-muted">
					Bidirectional editing removes friction. You can start with the number you know (e.g., recipe in cups), see grams, then adjust grams directly to match your scale — without resetting or re-selecting. It feels natural and supports fast iteration.
				</div>
			</div>
		</div>

		<div class="accordion-item border-0 shadow-sm rounded-4 overflow-hidden">
			<h2 class="accordion-header">
				<button class="accordion-button collapsed fw-semibold" type="button" data-bs-toggle="collapse" data-bs-target="#q6">
					Is there a mobile app or downloadable version?
				</button>
			</h2>
			<div id="q6" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
				<div class="accordion-body text-muted">
					Not needed — add the site to your home screen (via browser menu) for app-like behavior. It works offline, uses minimal data, and stays lightweight. Future updates may improve PWA features, but the current version is already fully usable on phones and tablets.
				</div>
			</div>
		</div>
	</div>
</section>
</div>

<style>
	.fw-600 { font-weight: 600; }
</style>