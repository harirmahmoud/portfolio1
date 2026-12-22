<script lang="ts">
	import WorkItem from './work-item.svelte';
	import items from './items';
</script>

<section id="work">
	<h2>THINGS, I WORKED ON</h2>
	<div class="work-grid">
		{#each items as item (item.id)}
			<div class="work-item">
				<WorkItem
					title={item.title}
					description={item.description}
					tags={item.tags}
					icon={item.icon}
					link={item.link}
				/>
			</div>
		{/each}
	</div>
</section>

<style lang="scss">
	@use '../../../../../sass/main';

	section {
		max-width: 100%;
		background-color: var(--color-bg-dark);
		display: grid;
		grid-template-columns: repeat(8, 1fr);
		gap: var(--spacing-l);
		padding: var(--spacing-xxl) 0;
	}

	h2 {
		grid-column: 2 / span all;
		color: var(--color-text-on-bg-light);
		line-height: var(--line-height-large);
	}

	.work-grid {
		grid-column: 2 / 8;
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: var(--spacing-l);
	}

	@media screen and (max-width: 1260px) {
		.work-grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	@media screen and (max-width: 800px) {
		section {
			display: flex;
			flex-direction: column;
			gap: var(--spacing-l);
			padding: var(--spacing-xxl) var(--spacing-l);
		}

		.work-grid {
			grid-template-columns: 1fr;
		}

		h2 {
			align-self: flex-start;
		}
	}
</style>
