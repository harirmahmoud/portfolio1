<script>
	import SeoHead from '$lib/components/seo-head.svelte';
</script>

<SeoHead
	title="Imprint"
	description="
Author: Harir Mahmoud,
Site: https://portfolio-harir.vercel.app/imprint,
Context: Imprint,
This is the imprint of Harir Mahmoud's personal website. It contains information about the author and the website.
"
/>
<section>
	<h1>Imprint</h1>
	<div>
		<h2>Name</h2>
		<p>Harir Mahmoud</p>
	</div>
	<div>
		<h2>Location</h2>
		<p>Oran</p>
		<p>Algeria</p>
	</div>
	<div>
		<h2>Contact Information:</h2>
		<p>Email: harirmahmoud88@gmail.com</p>
		<p>Phone: +213 0549996093</p>
	</div>
</section>

<style lang="scss">
	@use '../../sass/main';
	:global(body, html) {
		height: 100%;
		background-color: var(--color-bg-dark);
		overflow-x: hidden;
		scroll-behavior: smooth;
	}
	section {
		padding: var(--spacing-page-inset) var(--spacing-page-inset);
		background-color: var(--color-bg-dark);
		display: flex;
		flex-direction: column;
		gap: var(--spacing-l);
	}

	h1 {
		font-size: var(--font-size-b2);
	}
	h2 {
		font-size: var(--font-size-b1);
	}
</style>
