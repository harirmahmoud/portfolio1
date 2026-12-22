<script>
	import {
		Body,
		Container,
		Heading,
		Hr,
		Html,
		Link,
		Text
	} from '@sveltelaunch/svelte-5-email';
	/**
	 * @typedef {Object} Props
	 * @property {string} [name]
	 */

	/** @type {Props} */
	let { name = 'John Doe' } = $props();

	const heading = {
		fontSize: '24px',
		fontWeight: 'bold',
		marginBottom: '20px'
	};
	const text = {
		fontSize: '16px',
		marginBottom: '10px'
	};
	const body = {
		padding: '20px',
		backgroundColor: '#F7F5F0'
	};
	const hr = {
		margin: '20px 0 20px 0'
	};
	const container = {
		width: 'fit-content',
		margin: 'auto'
	};
	const link = {
		margin: '0 10px 0 10px'
	};
</script>

<Html>
	<Body style={body}>
		<Heading style={heading}>Hey {name}!</Heading>
		<Text style={text}>
			I just received you contact submission. Thanks for reaching out! I will try to get back to you
			asap 💯<br /><br />
			In the meantime, feel free to visit my portfolio at
			<Link href="https://portfolio-harir.vercel.app">portfolio-harir.vercel.app</Link> 🤓
		</Text>
		<Hr style={hr} />
		<Text>
			Best regards, <br />
			Harir Mahmoud
		</Text>
	</Body>
</Html>
