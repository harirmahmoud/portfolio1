<script lang="ts">
	import { createEventDispatcher } from 'svelte';

	interface Props {
		title: string;
		description: string;
		tags: string[];
		icon?: 'link' | 'github' | undefined;
		link?: string | undefined;
	}

	let {
		title,
		description,
		tags,
		icon = undefined,
		link = undefined
	}: Props = $props();

	const dispatch = createEventDispatcher();

	function dispatchContainerClickEvent() {
		dispatch('container-click');
	}
</script>

<button class="container" onclick={dispatchContainerClickEvent}>
	<h3>{title}</h3>
	<p class="description">{description}</p>
	<div class="meta-container">
		<ul>
			{#each tags as tag}
				<li><p>{tag}</p></li>
			{/each}
		</ul>
	</div>
</button>

<style lang="scss">
	@use '../../../../../sass/main';

	ul {
		display: flex;
		flex-direction: row;
		flex-wrap: wrap;
		list-style: none;
		margin: var(--spacing-m) 0;

		li {
			margin-right: var(--spacing-m);
			color: color-mix(in srgb, var(--color-text-on-bg-light) 40%, transparent);
			font-weight: lighter;
			&:last-child {
				margin-right: 0;
			}
		}
	}
	.description {
		height: 300px;
	}
	.container {
		all: unset;
		display: flex;
		align-items: stretch;
		flex-direction: column;
		letter-spacing: var(--letter-spacing-l);
		background-color: var(--color-bg-light);
		padding: var(--spacing-l);
		border-radius: var(--border-radius-s);
		transition:
			background-color 0.2s ease-in-out,
			transform 0.2s ease-in-out;
		height: 350px;
	}

	.container > p {
		min-height: 150px;
	}

	.meta-container {
		display: flex;
		height: 100%;
		flex-direction: column;
		justify-content: space-between;
	}
	h3 {
		font-size: var(--font-size-h3);
		margin-bottom: var(--spacing-m);
		font-weight: normal;
	}
</style>
