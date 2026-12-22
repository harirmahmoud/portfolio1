<script>
	import { cookieStatus } from '$lib/store/cookie-store';
	import { env } from '$env/dynamic/public';
</script>

<svelte:head>
	{#if $cookieStatus === 'accepted'}
		<script
			async
			src={`https://www.google.com/recaptcha/api.js?render=${env.PUBLIC_RECAPTCHA_SITE_KEY ?? ''}`}
		></script>
		<script async src="https://www.googletagmanager.com/gtag/js?id=G-MV7DLMT34P"></script>
		<script>
			window.dataLayer = window.dataLayer || [];
			function gtag() {
				dataLayer.push(arguments);
			}
			gtag('js', new Date());
			gtag('config', 'G-MV7DLMT34P');
		</script>
	{/if}
</svelte:head>
