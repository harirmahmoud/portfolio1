export type WorkItem = {
	id: string;
	title: string;
	description: string;
	tags: string[];
	icon?: 'link' | 'github';
	link?: string;
};

export default [
	{
		id: '1',
		title: 'Pharma Supply Chain AI (2nd Place — Muhandis)',
		description:
			'Built a pharmaceutical supply chain platform at ENPO Muhandis Hackathon with a React frontend and a LangGraph multi-agent RAG backend with validation workflows covering 6,000+ indexed medications.',
		tags: ['Python', 'LangGraph', 'Multi-Agent RAG', 'React', 'PostGIS'],
		icon: 'link',
		link: 'https://portfolio-harir.vercel.app'
	},
	{
		id: '2',
		title: 'FabLab Inventory & Checkout (1st Place — TexLab)',
		description:
			'Shipped a full-stack FabLab inventory and hardware checkout web application with locker tracking and automated exit vouchers at TexLab Hackathon (TechSquad).',
		tags: ['React', 'TypeScript', 'REST APIs', 'PHP'],
		icon: 'link',
		link: 'https://portfolio-harir.vercel.app'
	},
	{
		id: '3',
		title: 'Club Social Network & Graph Recs (1st Place — Phoenix)',
		description:
			'Developed a university club social network with React and Express.js, using a Neo4j graph database to power a real-time event recommendation engine at Phoenix Hackathon.',
		tags: ['React', 'Express.js', 'Neo4j', 'REST APIs'],
		icon: 'link',
		link: 'https://portfolio-harir.vercel.app'
	},
	{
		id: '4',
		title: 'Industry 4.0 Predictive Maintenance (3rd Place — DataHack)',
		description:
			'Engineered a predictive maintenance pipeline streaming 500 sensor feeds over MQTT into TimescaleDB, with Isolation Forest anomaly detection and a troubleshooting RAG chatbot at GDG USTO DataHack.',
		tags: ['Python', 'TimescaleDB', 'WebSockets', 'MQTT', 'Docker'],
		icon: 'link',
		link: 'https://portfolio-harir.vercel.app'
	},
	{
		id: '5',
		title: 'Workflow Automation Platforms (Ooredoo & CNMA)',
		description:
			'Designed and delivered internal web platforms to centralize workflows, automate manual processes, and improve data reliability using Laravel, Next.js, and PostgreSQL.',
		tags: ['Laravel', 'Next.js', 'PostgreSQL', 'REST APIs'],
		icon: 'link',
		link: 'https://portfolio-harir.vercel.app'
	},
	{
		id: '6',
		title: 'Computer Science Instructor',
		description:
			'Taught Arduino programming (ages 7–12), web development (HTML/CSS/JS, PHP, MySQL), database management (SQL & data modeling), and a 6-month Microsoft Office productivity course for adults.',
		tags: ['Arduino', 'PHP', 'MySQL', 'SQL', 'HTML/CSS/JS', 'MS Office'],
		icon: 'link',
		link: 'https://portfolio-harir.vercel.app'
	},
	{
		id: '7',
		title: 'Zaki AI Agent Assistant',
		description:
			'Multimodal AI agent assistant that understands and responds in Algerian Darija, accepting text, voice, and photos to perform tasks including home control, PC control, web search, and long-term memory.',
		tags: ['AI Agent', 'Multimodal', 'Algerian Darija', 'Voice & Vision', 'Memory'],
		icon: 'link',
		link: 'https://portfolio-harir.vercel.app'
	}
] as WorkItem[];
