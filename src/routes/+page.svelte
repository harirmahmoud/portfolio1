<script lang="ts">
	import WorkSection from '../lib/components/home/sections/my-work/work.section.svelte';
	import HeroSection from '../lib/components/home/sections/hero.section.svelte';
	import SkillsSection from '../lib/components/home/sections/skills/skills.section.svelte';
	import Experience from '$lib/components/home/sections/experience/experience.section.svelte';
	import ContactMe from '$lib/components/home/sections/contact/contact-me.section.svelte';
	import Footer from '$lib/components/home/sections/footer.svelte';
	import SeoHead from '$lib/components/seo-head.svelte';
</script>

<SeoHead
	mainEntityOfPage
	title="Harir Mahmoud"
	description="
	Author: Harir Mahmoud,
	Site: https://portfolio-harir.vercel.app/,
	Context: Landing Page,
	This is the landing page of Harir Mahmoud's personal website. He is a Full Stack Developer from Oran, Algeria. It contains information about the author, his skills, his work, and his contact information.
"
/>
<main>
	<HeroSection />
	<SkillsSection />
	<WorkSection />
	<Experience />
	<ContactMe />
	<Footer />
</main>
