<script lang="ts">

	import items from '../components/home/sections/my-work/items';
    interface Props {
        title?: string;
        description?: string;
        mainEntityOfPage?: boolean;
    }

    let { title = '', description = '', mainEntityOfPage = false }: Props = $props();
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="alternate" hreflang="en" href="https://portfolio-harir.vercel.app/" />
	<link rel="canonical" href="https://portfolio-harir.vercel.app/" />
	{#if mainEntityOfPage}
		{#each items as item (item.id)}
			{@html `
      <script type="application/ld+json">
        {
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          "name": "${item.title}",
          "description": "${item.description}",
          "featureList": "${item.tags.join(', ')}",
          "operatingSystem": "All, Windows, Linux, Mac OS, Android, iOS",
          "url": "${item.link ?? 'https://portfolio-harir.vercel.app'}",
          "applicationCategory": "https://schema.org/WebApplication"
        }
        </script>`}
		{/each}
		<script type="application/ld+json">
    {
      "@context" : "https://schema.org",
      "@type" : "WebSite",
      "name" : "Harir Mahmoud - Full Stack Developer",
      "url" : "https://portfolio-harir.vercel.app"
    }
		</script>
		<script type="application/ld+json">
			{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://portfolio-harir.vercel.app/"
          }
        ]
      }
		</script>
	{/if}
</svelte:head>
