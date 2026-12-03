// Everything on the page lives here, so wording can change without touching layout.
// Items marked `placeholder: true` still need Samuel's confirmation.

export const person = {
	name: 'Samuel Do',
	email: 'samueldo.trung03@berkeley.edu',
	linkedin: 'https://www.linkedin.com/in/iamsamuel',
	github: 'https://github.com/samueldotrung03'
};

export const hero = {
	fig: 'Fig. 1 — Samuel Do, Berkeley, 2026',
	promise: 'I build human‑centered tools for the community.',
	// The lede is split so "cognitive fatigue" can carry the hand-lettered emphasis.
	lede: [
		"I'm a first-generation Vietnamese Cognitive Science student at UC Berkeley. I combine my understanding of people with AI to help them plan, decide, learn and avoid ",
		'cognitive fatigue',
		'.'
	],
	meta: 'Cognitive Science · Data Science minor · UC Berkeley · expected 2028',
	proof: {
		eyebrow: 'From BearPlans, my planner',
		value: 'Focus that grows',
		detail: 'A 45-minute countdown on a real task. A pine grows with every confirmed minute and joins your forest when you finish.',
		source: 'Running with sample tasks, Dec 2026'
	}
};

export const about = {
	fig: 'Fig. 2 · Notes on the author',
	title: 'From Viet Nam to California community college to UC Berkeley, my perspective on life has shifted.',
	body: 'I started out focused on material things and grew to value education and community, thanks to my mentors, professors and great friends. Now I study Cognitive Science with a minor in Data Science, turning data into human insights and applications.',
	quote: 'Knowledge is a skyline that everyone can see but no one can fully reach.',
	// From the Education and Skills sections of his resume (Nov 2026).
	education: [
		['Studying', 'B.A. Cognitive Science, minor in Data Science, UC Berkeley'],
		['Before', 'A.A. Mathematics, Orange Coast College, 3.9 GPA']
	],
	skills: [
		['Programming', 'Python, SQL'],
		['Tools', 'Git, Power BI, Notion, Canva, Vercel'],
		['AI', 'Claude Code, Claude API, Gemini API']
	]
};

export const featured = {
	eyebrow: 'Personal project · Nov 2026',
	title: 'BearRok',
	question: 'Can one feed hold every chance a student would otherwise miss?',
	body: 'Internships, events, clubs, research and scholarships live on scattered organizer pages. BearRok gathers them into one feed, then keeps a roadmap toward a career goal and a list of applications. Model agents search, read and review each posting. Plain code has the final say and drops anything closed, expired or unlinked.',
	stats: [
		['8', 'agent roles, from scout to reviewer'],
		['36', 'roadmap options in the demo']
	],
	tags: ['TypeScript', 'Node.js', 'React', 'Grok agents'],
	link: 'https://github.com/samueldotrung03/BearRok',
	proof: {
		eyebrow: 'The roadmap',
		value: '36 options',
		detail: 'In 6 directions, ranked from how 12 people reached software engineering. Grok was off, so this is a fixed-rules draft.',
		source: 'Demo student with simulated agents, Nov 2026'
	}
};

export const projects = [
	{
		eyebrow: 'Personal project · 2026',
		title: 'BearPlans',
		question: 'Can a planner help me start, not just list?',
		body: 'A planner that runs on your own laptop. Plan the week on a Monday to Sunday board, then start a countdown on a task. Each countdown grows a tree for your forest, with coins, a tree shop, daily streaks and statistics. Optional bCourses and Google connections and a built-in assistant.',
		tags: ['Python', 'FastAPI', 'React', 'TypeScript'],
		link: 'https://github.com/samueldotrung03/episteme_bearplan',
		linkLabel: 'View on GitHub'
	},
	{
		eyebrow: 'Personal project · Nov 2026',
		title: 'InfiniteLoop',
		question: 'Can one model run a small team of coding agents safely?',
		body: 'A desktop workbench built on the open-source Agent Orchestrator. Claude writes a brief and splits the work across up to six Grok workers, each in its own Git worktree with the files it owns. Nothing merges until the checks pass and you approve.',
		tags: ['Python', 'TypeScript', 'Electron'],
		note: 'Private repository'
	},
	{
		eyebrow: 'AI skill · 2026',
		title: 'Resume Evidence Audit',
		question: 'Does a resume actually show what the job asks for?',
		body: 'AI resume-evaluation plugins for undergraduates: a 100-point, role-specific framework with 100+ checks across nine categories, in English and Vietnamese. Shared through Threads, where the posts drew 7,000 views.',
		tags: ['Python', 'Claude', 'Prompt design'],
		link: 'https://github.com/samueldotrung03/resume_evaluation_skill',
		linkLabel: 'View on GitHub'
	}
];

export const experience = [
	{
		when: 'Oct 2025 – Jul 2026',
		title: 'Institutional Research Intern',
		org: 'Orange Coast College, Office of Institutional Effectiveness',
		body: "Built the team's primary Power BI dashboard from Excel files and cloud SQL data for student equity reporting. Selected to co-present at the RP Group California Conference 2026."
	},
	{
		when: 'May 2025 – May 2026',
		title: 'VP of Marketing',
		org: 'Iota Xi Honor Society, Orange Coast College',
		body: 'Ran outreach for an inaugural hackathon that drew more than 120 applications and nearly 100 attendees.'
	},
	{ when: 'Jun 2025 – Jul 2026', title: 'Student Assistant', org: 'Pirate Cove, Orange Coast College' },
	{
		when: '2026 – 2028',
		title: 'B.A. Cognitive Science, minor in Data Science',
		org: 'UC Berkeley',
		body: 'Transfer student. Psychology, computer science and data.'
	},
	{ when: '2024 – 2026', title: 'A.A. Mathematics', org: 'Orange Coast College' }
];

export const certificates =
	'Machine Learning Specialization (DeepLearning.AI, Stanford) · CodePath AI Foundation · DataCamp SQL for Business Analysts · Google Advanced Data Analytics · DataCamp Data Analyst Associate';
