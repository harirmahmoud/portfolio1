<script lang="ts">
	import gsap from 'gsap';
	import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
	import { onMount } from 'svelte';

	onMount(() => {
		gsap.registerPlugin(ScrollTrigger);
		const ballPulses = gsap
			.timeline({
				defaults: {
					scale: 1.2,
					visibility: 'visible',
					transformOrigin: 'center',
					ease: 'elastic(10, 1)'
				}
			})
			.to('.ball-1', {}, 0.6)
			.to('.ball-2', {}, 1.8)
			.to('.ball-3', {}, 2.65)
			.to('.ball-4', {}, 4.7)
			.to('.ball-5', {}, 5.85);
		const mainTimeline = gsap.timeline({
			scrollTrigger: {
				trigger: '.timeline-svg',
				start: 'top 20%',
				end: 'bottom 80%',
				scrub: 1
			}
		});
		mainTimeline
			.to(
				'.timeline-path',
				{
					strokeDasharray: 3350,
					strokeDashoffset: 0,
					ease: 'linear',
					duration: 6.2
				},
				0
			)
			.to('.p-1', { opacity: 1 }, 0.6)
			.to('.p-2', { opacity: 1 }, 1.8)
			.to('.p-3', { opacity: 1 }, 2.65)
			.to('.p-4', { opacity: 1 }, 4.7)
			.to('.p-5', { opacity: 1 }, 5.85)
			.add(ballPulses, 0);
	});
</script>

<section id="experience">
	<div>
		<svg
			class="timeline-svg"
			width="820"
			height="2200"
			viewBox="0 0 820 2200"
			fill="none"
			xmlns="http://www.w3.org/2000/svg"
		>
			<g>
				<path
					class="timeline-path"
					d="M231.753 0C231.753 125.31 404.656 272.006 350.933 392.982C295.012 518.908 64.0926 532.208 64.0926 681.86C64.0926 929.325 450 725.424 450 1023.92C450 1363.24 9 1434 1.92773 1267.1C9.5 1164.5 130.763 1149.83 184.641 1246.89C267.841 1396.78 195.5 1654.48 195.5 1822.5C195.5 1905 195.5 1995 195.5 2200"
					stroke="black"
					stroke-width="3"
					stroke-linecap="round"
				/>

				<!-- Milestone 1: Education (ENPO Oran) -->
				<g class="ball-1">
					<circle cx="359.335" cy="345.662" r="22.083" fill="white" />
					<circle cx="359.335" cy="345.662" r="18.477" fill="#1A1E40" />
				</g>
				<text
					class="p-1 text"
					x="310"
					y="356"
					text-anchor="end"
					font-family="Inter, sans-serif"
					font-size="36"
				>
					ENPO
				</text>
				<path class="p-1" d="M381.5 345.5H790" stroke="black" />
				<!-- ENPO Logo -->
				<image
					class="p-1"
					x="460"
					y="245"
					width="180"
					height="80"
					href="/enpo.png"
					preserveAspectRatio="xMinYMid meet"
				/>
				<text class="p-1" x="460" y="372" font-family="Inter, sans-serif" font-size="17" fill="black">
					<tspan x="460" dy="0">Oran, Algeria (5th Year)</tspan>
					<tspan x="460" dy="25" font-weight="700">State Engineer in Information</tspan>
					<tspan x="460" dy="23" font-weight="700">Systems Engineering &amp; Mgmt</tspan>
				</text>

				<!-- Milestone 2: 2025 Freelance Developer -->
				<g class="ball-2">
					<circle cx="246.083" cy="834.083" r="22.083" fill="white" />
					<circle cx="246.083" cy="834.083" r="18.477" fill="#1A1E40" />
				</g>
				<text
					class="p-2 text"
					x="215"
					y="782"
					text-anchor="end"
					font-family="Inter, sans-serif"
					font-size="40"
				>
					2025
				</text>
				<path class="p-2" d="M268.5 834.5H790" stroke="black" />
				<text
					class="p-2"
					x="460"
					y="795"
					font-family="Inter, sans-serif"
					font-size="24"
					font-weight="700"
					fill="#1A1E40"
				>
					Self-Employed
				</text>
				<text class="p-2" x="460" y="862" font-family="Inter, sans-serif" font-size="17" fill="black">
					<tspan x="460" dy="0">2025: <tspan font-weight="700">Freelance Developer</tspan></tspan>
					<tspan x="460" dy="25">2 E-Commerce Websites &amp;</tspan>
					<tspan x="460" dy="23">Online Course Platform</tspan>
				</text>

				<!-- Milestone 3: Jan 2026 Ooredoo -->
				<g class="ball-3">
					<circle cx="395.083" cy="1211.08" r="22.083" fill="white" />
					<circle cx="395.083" cy="1211.08" r="18.477" fill="#1A1E40" />
				</g>
				<text
					class="p-3 text"
					x="345"
					y="1220"
					text-anchor="end"
					font-family="Inter, sans-serif"
					font-size="30"
				>
					Jan 2026
				</text>
				<path class="p-3" d="M417 1212.5H790" stroke="black" />
				<!-- Ooredoo Logo -->
				<image
					class="p-3"
					x="460"
					y="1135"
					width="180"
					height="60"
					href="/ooredoo.png"
					preserveAspectRatio="xMinYMid meet"
				/>
				<text class="p-3" x="460" y="1241" font-family="Inter, sans-serif" font-size="17" fill="black">
					<tspan x="460" dy="0">Jan. 2026: <tspan font-weight="700">Software Engineer Intern</tspan></tspan>
					<tspan x="460" dy="25">Workflow Automation Platform</tspan>
					<tspan x="460" dy="23">(Laravel, Next.js, PostgreSQL)</tspan>
				</text>

				<!-- Milestone 4: Mar 2026 CNMA -->
				<g class="ball-4">
					<circle cx="202.503" cy="1701.27" r="22.083" fill="white" />
					<circle cx="202.503" cy="1701.27" r="18.477" fill="#1A1E40" />
				</g>
				<text
					class="p-4 text"
					x="154"
					y="1710"
					text-anchor="end"
					font-family="Inter, sans-serif"
					font-size="26"
				>
					Mar 2026
				</text>
				<path class="p-4" d="M224.5 1701.5H790" stroke="black" />
				<!-- CNMA Logo -->
				<image
					class="p-4"
					x="460"
					y="1610"
					width="180"
					height="75"
					href="/cnma.png"
					preserveAspectRatio="xMinYMid meet"
				/>
				<text class="p-4" x="460" y="1730" font-family="Inter, sans-serif" font-size="17" fill="black">
					<tspan x="460" dy="0">Mar. 2026: <tspan font-weight="700">Software Engineer Intern</tspan></tspan>
					<tspan x="460" dy="25">Process Automation Web App</tspan>
					<tspan x="460" dy="23">(Laravel, Next.js, PostgreSQL)</tspan>
				</text>

				<!-- Milestone 5: May 2026 Computer Science Instructor -->
				<g class="ball-5">
					<circle cx="195.5" cy="2075" r="22.083" fill="white" />
					<circle cx="195.5" cy="2075" r="18.477" fill="#1A1E40" />
				</g>
				<text
					class="p-5 text"
					x="148"
					y="2084"
					text-anchor="end"
					font-family="Inter, sans-serif"
					font-size="26"
				>
					May 2026
				</text>
				<path class="p-5" d="M217.5 2075.5H790" stroke="black" />
				<text
					class="p-5"
					x="460"
					y="2038"
					font-family="Inter, sans-serif"
					font-size="24"
					font-weight="700"
					fill="#1A1E40"
				>
					Teaching &amp; Training
				</text>
				<text class="p-5" x="460" y="2103" font-family="Inter, sans-serif" font-size="17" fill="black">
					<tspan x="460" dy="0">May 2026: <tspan font-weight="700">CS Instructor</tspan></tspan>
					<tspan x="460" dy="25">Arduino, Web Dev (PHP/MySQL),</tspan>
					<tspan x="460" dy="23">Databases (SQL) &amp; MS Office</tspan>
				</text>
			</g>
		</svg>
	</div>
</section>

<style lang="scss">
	@use '../../../../../sass/main';

	section {
		z-index: 98;
		background-size: 50px 50px;
		background-image: linear-gradient(to right, rgba(0, 0, 0, 0.2) 1px, transparent 1px),
			linear-gradient(to bottom, rgba(0, 0, 0, 0.2) 1px, transparent 1px);
		width: 100%;
		top: 0;
		padding: 0 var(--spacing-l);
		background-color: #fff;
	}

	div {
		display: flex;
		justify-content: center;
	}
	.timeline-path {
		stroke: var(--color-primary);
	}
	svg {
		stroke-dashoffset: 3350;
		stroke-dasharray: 3350;
		width: 80%;
		height: auto;
		overflow: visible;
	}

	.ball-1,
	.ball-2,
	.ball-3,
	.ball-4,
	.ball-5 {
		visibility: hidden;
		circle:last-child {
			fill: var(--color-primary);
		}
	}

	.p-1,
	.p-2,
	.p-3,
	.p-4,
	.p-5 {
		opacity: 0;
	}
	.text {
		fill: var(--color-primary);
	}

	@media screen and (max-width: 768px) {
		section {
			height: 50%;
			overflow: hidden;
		}
		svg {
			width: 100%;
			height: auto;
		}
	}
</style>
