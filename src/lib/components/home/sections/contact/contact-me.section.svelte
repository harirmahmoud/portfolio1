<section id="contact-me">
	<h2>CONTACT ME</h2>
	<div class="contact-card">
		<img
			src="/456337420_1242101133886134_734780605986805956_n.jpg"
			alt="Harir Mahmoud"
			class="contact-photo"
		/>
		<div class="contact-info">
			<p class="contact-intro">
				Don't hesitate to reach out with any questions, opportunities, or ideas. Let's build
				something great together!
			</p>
			<div class="contact-details">
				<div class="detail-item">
					<span class="label">Location</span>
					<span>Oran, Algeria</span>
				</div>
				<div class="detail-item">
					<span class="label">Email</span>
					<a href="mailto:harirmahmoud88@gmail.com">harirmahmoud88@gmail.com</a>
				</div>
				<div class="detail-item">
					<span class="label">Phone</span>
					<a href="tel:+2130549996093">+213 0549996093</a>
				</div>
				<div class="detail-item">
					<span class="label">Portfolio</span>
					<a target="_blank" rel="noopener noreferrer" href="https://portfolio-harir.vercel.app">
						portfolio-harir.vercel.app
					</a>
				</div>
			</div>
			<a href="/resume-4.pdf" download="Harir-Mahmoud-Resume.pdf" class="download-resume-btn">
				Download Resume
			</a>
		</div>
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
		line-height: var(--line-height-large);
	}

	.contact-card {
		grid-column: 2 / 8;
		display: flex;
		align-items: center;
		gap: var(--spacing-xxl);
		background-color: var(--color-bg-light);
		padding: var(--spacing-xl);
		border-radius: var(--border-radius-s);
	}

	.contact-photo {
		width: 240px;
		height: 240px;
		flex-shrink: 0;
		object-fit: cover;
		object-position: center top;
		border-radius: var(--border-radius-l, 16px);
		box-shadow: 0 12px 30px rgba(0, 0, 0, 0.3);
		border: 2px solid rgba(255, 255, 255, 0.12);
	}

	.contact-info {
		display: flex;
		flex-direction: column;
		gap: var(--spacing-l);
	}

	.contact-intro {
		font-size: var(--font-size-b1);
		line-height: var(--line-height-large);
	}

	.contact-details {
		display: grid;
		grid-template-columns: repeat(2, minmax(180px, 1fr));
		gap: var(--spacing-m) var(--spacing-xl);
	}

	.detail-item {
		display: flex;
		flex-direction: column;
		gap: var(--spacing-xs);
		font-size: var(--font-size-b1);

		.label {
			font-size: var(--font-size-small);
			color: var(--color-light-fade);
			text-transform: uppercase;
			letter-spacing: 0.05em;
		}

		a {
			color: var(--color-secondary);
			text-decoration: none;
			word-break: break-word;

			&:hover {
				text-decoration: underline;
			}
		}
	}

	.download-resume-btn {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		align-self: flex-start;
		padding: var(--spacing-m) var(--spacing-xl);
		background-color: var(--color-primary);
		color: var(--color-text-on-primary);
		border-radius: var(--border-radius-s);
		text-decoration: none;
		font-size: var(--font-size-b1);
		font-weight: bold;
		transition: background-color 0.2s ease-in-out, transform 0.2s ease-in-out;

		&:hover {
			background-color: var(--color-secondary);
			transform: scale(1.01);
		}
	}

	@media screen and (max-width: 768px) {
		section {
			display: flex;
			flex-direction: column;
			padding: var(--spacing-xxl) var(--spacing-l);
		}

		.contact-card {
			flex-direction: column;
			text-align: center;
			padding: var(--spacing-l);
			gap: var(--spacing-l);
		}

		.contact-photo {
			width: 200px;
			height: 200px;
		}

		.contact-details {
			grid-template-columns: 1fr;
		}

		.download-resume-btn {
			align-self: center;
			width: 100%;
		}
	}
</style>
