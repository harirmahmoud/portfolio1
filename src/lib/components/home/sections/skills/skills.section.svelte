<script lang="ts">
	import NodeJsIcon from './icons/node-js-icon.svelte';
	import OdooIcon from './icons/odoo-icon.svelte';
	import ReactIcon from './icons/react-icon.svelte';

	const skillGroups = [
		{
			category: 'Web & Backend',
			items: [
				'React',
				'Next.js',
				'Laravel',
				'Express.js',
				'Node.js',
				'FastAPI',
				'PHP',
				'TypeScript',
				'JavaScript',
				'HTML5/CSS3',
				'REST APIs'
			]
		},
		{
			category: 'AI & Machine Learning',
			items: ['TensorFlow', 'LangChain', 'LangGraph', 'RAG', 'Multi-Agent RAG']
		},
		{
			category: 'Databases & DevOps',
			items: ['PostgreSQL', 'MySQL', 'PostGIS', 'Neo4j', 'TimescaleDB', 'SQL', 'Docker', 'Git']
		},
		{
			category: 'ERP & Mobile',
			items: ['Odoo (Python, XML/OWL)', 'React Native']
		}
	];
</script>

<section id="skills">
	<h2>I'M GOOD AT THIS</h2>
	<div class="content-wrapper">
		<a target="_blank" rel="noopener noreferrer" href="https://www.postgresql.org/">
			<img src="/Postgresql.svg" alt="PostgreSQL" class="skill-logo" />
		</a>
		<a target="_blank" rel="noopener noreferrer" href="https://laravel.com/">
			<img src="/Laravel.svg.webp" alt="Laravel" class="skill-logo" />
		</a>
		<a target="_blank" rel="noopener noreferrer" href="https://nextjs.org/">
			<img src="/nextjs.png" alt="Next.js" class="skill-logo" />
		</a>
		<a target="_blank" rel="noopener noreferrer" href="https://nodejs.org/en">
			<NodeJsIcon />
		</a>
		<a target="_blank" rel="noopener noreferrer" href="https://react.dev/">
			<ReactIcon />
		</a>
		<a target="_blank" rel="noopener noreferrer" href="https://www.odoo.com/">
			<OdooIcon />
		</a>
		<a target="_blank" rel="noopener noreferrer" href="https://www.langchain.com/">
			<img src="/langchain.png" alt="LangChain" class="skill-logo" />
		</a>
	</div>
	<div class="skills-grid">
		{#each skillGroups as group (group.category)}
			<div class="skill-group">
				<h3>{group.category}</h3>
				<div class="skill-tags">
					{#each group.items as item (item)}
						<span>{item}</span>
					{/each}
				</div>
			</div>
		{/each}
	</div>
</section>

<style lang="scss">
	@use '../../../../../sass/main';

	section {
		width: 100%;
		background-color: var(--color-bg-light);
		display: grid;
		grid-template-columns: repeat(8, 1fr);
		gap: var(--spacing-l);
		color: var(--color-text-on-bg-light);
		padding: var(--spacing-xxl) 0;
	}
	.content-wrapper {
		grid-column: 2 / span 6;
		grid-row: 2;
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		align-items: center;
		gap: var(--spacing-xxl);
	}
	h2 {
		word-wrap: nowrap;
		grid-column: 2 / span all;
		line-height: var(--line-height-large);
	}
	.skills-grid {
		grid-column: 2 / span 6;
		grid-row: 3;
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
		gap: var(--spacing-l);
		margin-top: var(--spacing-l);
	}
	.skill-group {
		background-color: var(--color-bg-dark);
		color: var(--color-primary);
		padding: var(--spacing-l);
		border-radius: var(--border-radius-s);
		display: flex;
		flex-direction: column;
		gap: var(--spacing-m);

		h3 {
			font-size: var(--font-size-b1);
			color: var(--color-secondary);
		}
	}
	.skill-tags {
		display: flex;
		flex-wrap: wrap;
		gap: var(--spacing-xs);

		span {
			font-size: var(--font-size-small);
			padding: var(--spacing-xs) var(--spacing-s);
			border: 1px solid rgba(255, 255, 255, 0.2);
			border-radius: var(--border-radius-s);
		}
	}
	.skill-logo {
		width: var(--icon-size-xl);
		height: var(--icon-size-xl);
		min-width: var(--icon-size-l);
		object-fit: contain;
		display: block;
	}
	a:hover {
		transform: scale(1.1);
	}
	a {
		transition: transform 0.2s ease-in-out;
	}
	@media (max-width: 768px) {
		section {
			padding: var(--spacing-l);
			display: flex;
			flex-direction: column;
		}
		.content-wrapper {
			flex-direction: row;
			flex-wrap: wrap;
			gap: var(--spacing-l);
		}
	}
</style>
