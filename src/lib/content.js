// Everything on the page lives here, so wording can change without touching layout.
// Items marked `placeholder: true` still need Samuel's confirmation.

export const person = {
	name: 'Samuel Do',
	email: 'samueldo.trung03@berkeley.edu',
	linkedin: 'https://www.linkedin.com/in/iamsamuel',
	github: 'https://github.com/samueldotrung03'
};

// The opening scene (Dec 14, his idea): a man fishing by a river at the edge of a forest.
// A fish bites, the visitor reels it in (Space or tap), and a swordfish rises into the sky
// before the first page. The clue buttons stay at the bottom for anyone in a hurry.
export const opener = {
	label: 'Opening scene: a man fishing by a river at the edge of a forest',
	loading: 'Getting the river ready',
	welcome: 'Welcome to my personal space',
	bite: 'Something is biting!',
	reelKeys: 'Press Space again and again to reel it in',
	reelTouch: 'Tap again and again to reel it in',
	reel: 'Reel in',
	effort: 'Your effort',
	caught: 'You caught me. Let’s see what I’m worth.',
	next: 'See my About',
	cluesLabel: 'Or go straight to',
	skip: 'Skip',
	skipLabel: 'Skip the opening scene',
	fig: 'Fig. 0 · Fishing by the river, morning',
	figNight: 'Fig. 0 · Fishing by the river, night',
	// Shown while the scene changes with the light or dark setting.
	toNight: 'Switching to the night scene',
	toDay: 'Switching to the day scene',
	nightOn: 'The night scene is on',
	dayOn: 'The day scene is on',
	clues: [
		{ id: 'about', label: 'About me' },
		{ id: 'projects', label: 'My projects' },
		{ id: 'story', label: 'My story' },
		{ id: 'resume', label: 'My resume' }
	],
	sound: 'Sound',
	soundLabel: 'Play the Adagio from Bach’s Concerto in D minor, BWV 974'
};

// A small note while the site changes with the light or dark setting (src/lib/scheme.js).
export const scheme = {
	toDark: 'Switching to dark mode',
	toLight: 'Switching to light mode',
	darkOn: 'Dark mode is on',
	lightOn: 'Light mode is on'
};

// The first page (Dec 14, his draft polished): portrait, one headline, his skills, and a way into his story.
export const intro = {
	heading: 'About',
	headline: 'I’m Samuel, a product engineer working across software and data analysis. Currently looking for a summer 2027 internship.',
	// His three words from the old first page, kept as a margin note by the portrait.
	note: 'Passionate, Patient and Resilient',
	skillsTitle: 'Skills',
	story: 'My story'
};

// Skill groups, like Eric's layout. Only tools Samuel used: from his resume (Nov 2026) and his project repos.
export const skillGroups = [
	['Languages', 'Python, SQL, TypeScript, JavaScript, HTML / CSS'],
	['Frontend', 'SvelteKit, React, Electron, Vite'],
	['Backend and data', 'FastAPI, Node.js, SQLite, Power BI, Excel'],
	['AI and agents', 'Claude Code, Claude API, Gemini API, Grok, PydanticAI, Ollama (Qwen3)'],
	['Tools', 'Git, GitHub Actions, Vercel, Notion'],
	['Design', 'Figma, Canva']
];

// The top bar and the clue buttons lead to the same four places.
// `home` links point into the home page; the others are their own pages.
export const navLinks = [
	{ id: 'about', label: 'About', href: '#about' },
	{ id: 'projects', label: 'My projects', href: 'projects/' },
	{ id: 'story', label: 'My story', href: 'story/' },
	{ id: 'resume', label: 'My resume', href: 'resume/' }
];

export const about = {
	fig: 'Fig. 1 · About',
	title: 'From Viet Nam to California community college to UC Berkeley, my perspective on life has shifted',
	body: 'I started out focused on material things and grew to value education and community, thanks to my mentors, professors and great friends. Now I study Cognitive Science with a minor in Data Science, turning data into human insights and applications.',
	quote: 'Knowledge is a skyline that everyone can see but no one can fully reach.',
	// The button under the quote (his words). The quote starts in mirror writing; the button flips it each way.
	mirror: { label: 'Mirror it' },
	// From the Education and Skills sections of his resume (Nov 2026).
	education: [
		['Current Education', 'B.A. Cognitive Science, minor in Data Science, UC Berkeley'],
		['Previous Education', 'A.A. Mathematics, Orange Coast College, 3.9 GPA']
	]
};

// BearRok's description card and five real screens, shown on its project page.
// Screens are the app's own screenshots from its repository (latest version, Nov 26, 2026).
export const bearrokStack = {
	eyebrow: 'Team project · Nov 2026',
	title: 'BearRok',
	line: 'One feed for every chance a student might miss.',
	body: 'Internships, events, clubs, research and scholarships, gathered from organizer pages into one feed, with a roadmap toward a career goal and a list of applications. Agents search, read and review each posting. Plain code has the final say.',
	hint: 'Point at a screen to bring it forward',
	hintTouch: 'Swipe through the screens',
	screens: [
		{ key: 'feed', label: 'Feed', caption: 'The For you reel: one card at a time, with its deadline and why it fits', alt: 'BearRok For you feed showing a research program card for spring 2027, with its January 24 deadline and Save, Like and Open buttons' },
		{ key: 'dashboard', label: 'Dashboard', caption: 'Today: the week, due dates, applications and roadmap progress', alt: 'BearRok dashboard greeting the demo student, with cards for tasks due this week, applications, roadmap progress and saved items' },
		{ key: 'roadmap', label: 'Roadmap', caption: 'A roadmap toward a career goal, drafted by fixed rules when no model is on', alt: "BearRok Roadmap page for the career goal software engineering, with options grouped into directions" },
		{ key: 'discovery', label: 'Discovery', caption: 'Career discovery: type or pick a career to get a guide', alt: 'BearRok Career discovery page with a career goal filled in and an empty guide panel' },
		{ key: 'agents', label: 'Agents', caption: 'The agent team, which asks you to connect a model first', alt: 'BearRok Agents page asking to connect a model before the agents can run' }
	]
};

// One entry per project. `page` fills /projects/<slug>/; anything marked placeholder is for Samuel to write.
export const projects = [
	{
		slug: 'nemo',
		kind: 'Hackathon project',
		date: 'Dec 2026',
		prefix: "Hackathon Finalist",
		line: "Runs a space company with eight Claude agents, while plain code guards the money and the rockets.",
		when: "One day, Dec 12, 2026",
		filters: ['agents','team','hackathon'],
		eyebrow: 'Team project · Hackathon · Dec 2026',
		badge: 'Top 10 finalist',
		title: 'Nemo',
		team: 'Phong and Samuel',
		question: 'Can a team of AI agents run a space company on its own?',
		summary: 'Built in one day at a hackathon hosted by Durable Intelligence, Anthropic and Microsoft. A team of Claude agents runs a space company in a shared simulation, while plain code guards the money and the rockets. Our company reached orbit, and our team was a top 10 finalist.',
		stats: [
			['8', 'Claude agents run the company'],
			['200', 'test flights before each launch']
		],
		tags: ['Python', 'Claude', 'SQLite', 'Orbital mechanics'],
		link: 'https://github.com/PhongCT1105/agent_swarm_orbit',
		plate: 'poster',
		wide: true,
		skills: ['Building with AI agents', 'Data analysis'],
		page: {
			why: 'Nemo was an amazing opportunity to learn swarm engineering.',
			photos: ['nemoTeam', 'nemoTalk'],
			what: 'Our team project for the Autonomous Space Program challenge at the Durable Intelligence hackathon. Nemo is a space company run by an organization of Claude agents. A CEO agent sets the budgets, and seven departments design rockets, launch them, run satellites and trade.',
			swarm: {
				title: 'How the agent swarm runs',
				diagram: true,
				intro: 'Nemo runs on its own in the cloud, with no person steering it once it goes live. An always-on ground station on a cloud service follows the live game, and every agent does its thinking through the Claude API.',
				parts: [
					['Hub and spokes', 'The CEO agent is the hub. Seven department agents send it proposals, and it sends back budgets and decisions.'],
					['Shared board', 'Every agent writes to one shared board of memos, lessons and past decisions, so each one knows what the others have done.'],
					['A growing swarm', 'When the company reaches a new orbit or launches a new vehicle, a supervisor agent starts for it and retires when the job ends. Each supervisor can only touch its own assets.'],
					['Wakes on its own', 'A loop wakes each department every 20 to 60 game ticks, and sooner when an alert, a trade or a message arrives.'],
					['Checked online', 'Nenya, the agent harness from Durable Intelligence, keeps every agent on the team’s rules for the whole run. Its online check reviews each batch of actions before our own safety checks run.'],
					['Undo and replay', 'Every decision goes into one shared record, so we can audit it, rewind it and recover from a mistake.']
				]
			},
			how: [
				['Sense', 'A ground station records the live game stream into a local database, so every agent works from the same picture.'],
				['Propose', 'Each department, such as Launch, Engineering or Treasury, can only propose the actions it owns.'],
				['Decide', 'The CEO agent sets budgets and approves large spending. Any single spend over $150,000 waits for a person to approve it.'],
				['Check', 'Plain code prices every plan, keeps $500,000 in reserve and freezes big spending after losses.'],
				['Test, then fly', 'Each launch first flies 200 times in a local simulation. This test caught a failing launch program before the real flight.'],
				['Learn', 'Every decision is graded against what happened next. The lessons go back into the rules and into each agent’s next briefing.']
			],
			numbers: [
				['8', 'Claude agents: a CEO and seven departments'], ['2', 'Claude models: the frontier model for the CEO, Fable 5.2 for the CFO'],
				['200', 'simulated flights before each launch'],
				['$500,000', 'always kept in reserve'],
				['$150,000', 'the most any single spend can be before a person approves it'],
				['184.6 × 307.8 km', 'our first orbit, as the test predicted'],
				['8', 'lessons from past mistakes in every agent briefing'],
				['20 to 60', 'game ticks between department meetings, sooner on an alert'],
				['423', 'automated tests in the code']
			],
			problem: {"lead": "In Space Race, a simulated world that every team shares, each company has to design rockets, launch them and earn money on its own, with no person steering once it runs live. A company run by AI agents can fail in three ways:", "points": [["An agent overspends", "One confident plan can spend the money the company needs to survive. Plain code prices every plan, keeps $500,000 in reserve and freezes big spending after losses."], ["A rocket fails in the live game", "A bad launch program wastes money and time that cannot come back. Every launch first flies 200 times in a local simulation."], ["Agents lose track of each other", "Eight agents acting at once can repeat or undo each other’s work. They all write to one shared board of memos, lessons and past decisions."]]},
			decisions: ["The rules that protect the money and the rockets are plain code instead of prompts, so no agent can talk its way past them. Each department can only propose the actions it owns, so one agent’s mistake stays inside its own area. The CEO agent runs on Claude’s frontier model, and the CFO agent that runs the Treasury runs on Claude Fable 5.2.", "Every decision goes into one shared record, so we can audit it, rewind it and recover from a mistake. In the live match, our company reached its first orbit just as the test predicted, then put up a satellite that started earning."],
			role: 'I refined the AI models and ran the test runs. I did the swarm engineering: I built the multi-model agent system around our decision-matrix agent. I made the agents keep improving inside the game by learning from their mistakes. They watch live data all the time to learn which actions make a profit, and they run the simulation before they act, so the risk stays low.',
			screens: []
		}
	},
	{
		slug: 'bearrok',
		kind: 'Team project',
		date: 'Nov 2026',
		prefix: "Student Opportunities",
		line: "Gathers internships, events, clubs, research and scholarships into one checked feed for each student.",
		when: "Nov 2026",
		filters: ['agents','team','design'],
		eyebrow: 'Team project · Nov 2026',
		title: 'BearRok',
		question: 'Can one feed hold every chance a student would otherwise miss?',
		summary: 'One feed for internships, events, clubs, research and scholarships, plus a roadmap toward a career goal and a list of applications. Agents search and review; plain code has the final say.',
		stats: [
			['9', 'agent roles, from scout to reviewer'],
			['917', 'automated tests passing']
		],
		tags: ['TypeScript', 'Node.js', 'React', 'Grok agents'],
		link: 'https://github.com/samueldotrung03/BearRok',
		plate: 'roadmap',
		skills: ['Building with AI agents', 'Front-end development', 'Product and interface design'],
		page: {
			what: "BearRok keeps one feed, one roadmap toward a career goal and one list of applications for each student. A team of AI agents searches and reviews the postings, and plain code has the final say.",
			how: [
				['Plan', 'Plain code plans four search slots. A Master agent writes the brief and the focus.'],
				['Search', 'Each search manager runs up to seven jobs. Scouts return the title and link of each lead.'],
				['Read', 'An extractor opens each lead. A status reviewer can reject a posting, and a criteria reviewer scores the match from 0 to 100.'],
				['Keep', 'Code drops anything closed, expired, without a real link or under the match minimum of 30.'],
				['Order', 'A presentation agent writes one reason per card, and code ranks the feed from the student’s own history.']
			],
			// Measured Dec 13: npm test (backend) and vitest (dashboard); limits from backend/src/agents/system.ts and match.ts; catalog counted from catalog.ts; one offline SimBrain run timed at the demo's own pace.
			numbers: [
				['917 of 919', 'automated tests passing'],
				['9', 'agent roles in one search run'],
				['4', 'search managers working in parallel'],
				['30', 'worker jobs per search run, 8 at a time'],
				['30 of 100', 'the lowest match score a posting can have and stay'],
				['52', 'sample postings in the offline demo catalog'],
				['15', 'feed cards from one offline demo run, in about 29 seconds']
			],
			problem: {"lead": "A student hears about internships, events, clubs, research and scholarships in different places, and each deadline lives on the organizer’s own page. Keeping up by hand goes wrong in three ways:", "points": [["A closed posting still looks open", "The student spends time on a chance that is already gone. Code drops any card that is closed, expired or has no working link."], ["A deadline is wrong or made up", "A model can guess a date. A deadline is kept only when its words are found on the organizer’s page, and never when the date has passed."], ["The right chances get lost", "A long list hides the few that fit. A reviewer scores each match from 0 to 100, and anything under 30 is dropped."]]},
			decisions: ["The Host that plans each search and keeps or drops each card is plain code, not a model, so the final say never rests on a model’s guess. Each live agent is one model call, checked against a schema, so a broken answer is caught before it reaches the feed.", "With no model connected, a stand-in called SimBrain fills the same roles from an invented catalog. The app then shows a Simulated agents badge, so a demo is never mistaken for a live run."],
			screens: ['feed', 'dashboard', 'roadmap', 'discovery', 'agents']
		}
	},
	{
		slug: 'bearplans',
		kind: 'Personal project',
		date: 'Oct 2026',
		prefix: "Study Planner",
		line: "Plans your week and times each task on your own laptop, growing a tree for every focus session.",
		when: "Oct to Nov 2026",
		filters: ['personal','design'],
		eyebrow: 'Personal project · 2026',
		title: 'BearPlans',
		team: 'Me',
		question: 'Can a planner help me start, not just list?',
		summary: 'A planner that runs on your own laptop. Plan the week, then start a countdown on a task. Each countdown grows a tree for your forest, with coins, a tree shop, daily streaks and statistics.',
		tags: ['Python', 'FastAPI', 'React', 'TypeScript'],
		link: 'https://github.com/samueldotrung03/episteme_bearplan',
		// The card and the page show the new interface (Plan › Week), drawn from the working prototype (his comment, Dec 15).
		plate: 'planner',
		skills: ['Product and interface design', 'Front-end development', 'Human-centered research'],
		stats: [
			['1,461', 'automated tests passing'],
			['155', 'dated review records']
		],
		page: {
			what: 'A personal planner that keeps its data on your own laptop. Optional connections read bCourses and exchange data with Google, and a built-in assistant can help plan.',
			how: [
				['Plan', 'Lay the week out on a Monday to Sunday board. Move tasks between days, end the week and keep its history.'],
				['Track', 'Start a countdown on a task. A pine grows with every confirmed minute; other trees come from the shop with the coins you earn.'],
				['Recover', 'Checkpoints save the countdown. After a restart, only confirmed time counts, and you review the gap.'],
				['Look back', 'Daily streaks, focus per day and a forest of finished trees show the work you put in.']
			],
			// Measured Dec 13 on a local run of the repo (the 2 failing tests need a Chrome browser, which this machine lacks): pytest (1,132 passed, 2 failed only for lack of Chrome, 79 skipped) and vitest (329 passed, 1 skipped);
			// endpoints from the app's OpenAPI schema; migrations from backend/storage/migrations; reviews from docs/reviews/*.md; milestones from BearPlans_Dated_Roadmap.md.
			numbers: [
				['1,461 of 1,463', 'automated tests passing'],
				['1,132', 'backend tests passing'],
				['329', 'interface tests passing'],
				['67', 'local API endpoints'],
				['26', 'versions of the database schema'],
				['155', 'dated review records'],
				['10 of 15', 'roadmap milestones built, 2 more in part']
			],
			problem: {"lead": "A to-do list shows what is due, but it does not help you start, and the time you really put in is easy to lose. BearPlans is built against three common failures:", "points": [["Planning without starting", "The plan stays on paper. Any task can start a countdown, and each countdown grows a tree for your forest."], ["Focus time that disappears", "A crash or a restart can erase a running timer. Checkpoints save the countdown, and after a restart only confirmed time counts."], ["Progress that is not real", "Finishing a timer can look like finishing the work. A timer never completes a task for you, and a task with subtasks is done only when every subtask is."]]},
			decisions: ["Everything is stored on your own laptop, and the core works offline without AI or any account, so a lost connection never stops your planning. The day you plan a task is kept apart from its due date, so moving work never changes a real deadline.", "The built-in assistant shows each change as a card, and nothing changes until you press Apply, with Undo after. Coins and trees reward the time you spend, and a pause or a missed day never costs you anything."],
			// The new interface (his comment, Dec 15: update to "our new app ui/ux"), from the working prototype with sample data.
			screens: ['newWeek', 'atelierPlan', 'newTrack', 'newForest'],
			screensNote: 'The new BearPlans interface, from my working prototype with sample data.',
			concept: ['atelierFeedDay', 'atelierFeedNight', 'atelierProjects'],
			// His words (Dec 13), polished; model names from the repo's docs/LOCAL_ASSISTANT.md.
			why: 'BearPlans is my first personal project. My ambition is for it to run independently on local AI models: Qwen3 4B and 8B, through Ollama.',
			// His four words (Dec 13) lead; the sentence after them is drafted from the repo (build plan, roadmap, AGENTS.md, docs/reviews) for him to check.
			role: 'Planning, supervising, testing and refining. I wrote the build plan and the dated roadmap, supervised the AI coding agents (Codex and Claude) that helped build it, tested each step and kept refining it through more than 150 review records.'
		}
	},
	{
		slug: 'infiniteloop',
		kind: 'Personal project',
		date: 'Nov 2026',
		prefix: "Developer Tool",
		line: "Splits coding work across up to six Grok agents under Claude, and merges nothing without your approval.",
		when: "Nov 2026",
		filters: ['agents','personal'],
		eyebrow: 'Personal project · Nov 2026',
		title: 'InfiniteLoop',
		team: 'Me',
		question: 'Can one model run a small team of coding agents safely?',
		summary: 'A desktop workbench where Claude writes a brief and splits the work across up to six Grok workers, each in its own Git worktree. Nothing merges until the checks pass and you approve.',
		stats: [
			['24/24', 'automated tests passing'],
			['6', 'Grok workers at once, at most']
		],
		tags: ['Python', 'TypeScript', 'Electron'],
		note: 'Private repository',
		plate: 'sketch',
		skills: ['Building with AI agents', 'Front-end development'],
		page: {
			what: 'A desktop workbench for a small coding team made of AI agents. Claude leads, Grok workers write the code, and you stay in charge of what runs and what is kept.',
			how: [
				['Brief', 'Claude inspects the project and writes a short brief with one bounded task per worker.'],
				['Approve', 'You approve the scope and the commands before anything is sent.'],
				['Work', 'Each Grok worker proposes changes in its own Git worktree, on the files it owns. Up to six run in parallel.'],
				['Review', 'Claude reviews each diff with the test results and a concrete example. Accepted work stays as a patch for your review.']
			],
			// Measured Dec 13: unittest run in a clean venv; limits from multiagent/capacity.py and team.py; eval figures tallied from the committed results in evals/live/results.
			numbers: [
				['24/24', 'automated tests passing'],
				['6', 'Grok workers in parallel, at most'],
				['20', 'coding tasks in the eval suite, with 85 hidden tests'],
				['60 of 80', 'desktop test runs that passed every hidden test'],
				['39 of 40', 'engine runs accepted in the re-test after fixes'],
				['98%', 'of hidden tests passed by accepted runs'],
				['3', 'retries before a rate-limited worker is retired']
			],
			problem: {"lead": "Running several AI coding agents at once is fast, but they can step on each other’s files and leave changes that no one checked. InfiniteLoop guards against three failures:", "points": [["Agents edit the same files", "Each Grok worker owns an exact set of files and works in its own Git worktree. A change outside its files is refused."], ["Unchecked code lands", "Every change runs the checks you approved, then Claude reviews the combined diff. Nothing reaches your project until you merge it yourself."], ["A worker runs out of quota mid-task", "Each worker has its own budget. When one stops, the manager writes a hand-off note and another worker takes over the task."]]},
			decisions: ["You approve the brief’s scope and its exact commands before any worker runs, and commands that workers propose are never run, so nothing runs that you did not see. Accepted work stays on its own branch as a patch, so your project changes only when you merge it.", "The desktop app is built on the open-source Agent Orchestrator, and the model calls go through PydanticAI instead of custom code. The repository is private, so there is no public link yet."],
			screens: []
		}
	},
	{
		slug: 'resume-evidence-audit',
		kind: 'AI skill',
		date: 'Oct 2026',
		prefix: "AI Skill",
		line: "Checks whether a resume shows real evidence for each thing a job description asks for.",
		when: "Oct 2026",
		filters: ['agents','personal','research'],
		eyebrow: 'AI skill · 2026',
		title: 'Resume Evidence Audit',
		team: 'Me',
		question: 'Does a resume actually show what the job asks for?',
		summary: 'AI resume-evaluation plugins for undergraduates: a 100-point, role-specific framework with 100 checks across nine scored areas, in English and Vietnamese. Shared on Threads, where the posts drew 7,000 views.',
		stats: [
			['100', 'checks in the rubric'],
			['9', 'scored areas']
		],
		tags: ['Python', 'Claude', 'Prompt design'],
		link: 'https://github.com/samueldotrung03/resume_evaluation_skill',
		plate: 'type',
		skills: ['Human-centered research', 'Building with AI agents'],
		page: {
			what: 'An AI skill that checks how clearly a resume shows what one job description asks for. It keeps three questions apart: can the document be read correctly, does it show evidence for each requirement, and does it communicate that evidence well.',
			how: [
				['Scope', 'Set the resume version, the target role and one job description.'],
				['Read the job', 'Break the job into five groups: skills, tools, responsibilities, domain terms, and education and certificates.'],
				['Map the evidence', 'Match each requirement to the exact place in the resume that supports it.'],
				['Score', 'Apply a 100-check rubric across nine scored areas.'],
				['Revise', 'Order the changes by impact and write the report, keeping unconfirmed facts apart from edits you can use.']
			],
			// Counted from the repo (rubric.md, scoring.md, README.md, references/) on Dec 13.
			numbers: [
				['100', 'checks in the rubric'],
				['9', 'scored areas, from keywords to recruiter scan'],
				['200', 'raw points, 0 to 2 per check, shown as a percent'],
				['7', 'stages, from scope to the final report'],
				['5', 'groups each job description is split into'],
				['2', 'languages: English and Vietnamese']
			],
			problem: {"lead": "Many applicants spend months reworking a resume’s wording and layout without knowing whether it shows what one job asks for. A resume review can go wrong in three ways:", "points": [["Polish hides missing evidence", "Smooth wording can cover a requirement the resume never shows. Each requirement is matched to the exact line that supports it, or marked as missing."], ["A format problem looks like a missing skill", "If a section cannot be read correctly, a skill seems to be absent. Document problems are kept apart from qualification gaps."], ["Choices become demands", "A job that asks for “Python or R” can be read as asking for both. The audit keeps them as one group with two options."]]},
			decisions: ["The audit keeps three questions apart: can the document be read, does it show evidence for each requirement, and does it explain that evidence well. That way, polished wording cannot hide missing evidence, and a formatting problem is never counted as a missing qualification.", "The AI reads the documents, while a small Python tool only checks the rubric IDs and adds up the scores, so every number comes from a recorded observation. Facts the AI could not confirm stay apart from the edits you can use. It works in English and Vietnamese."],
			screens: ['auditSheet']
		}
	}
];

// The all-projects page: one chip per group, with how many projects are in it.
export const projectFilters = [
	{ id: 'all', label: 'All' },
	{ id: 'agents', label: 'AI agents' },
	{ id: 'team', label: 'Team projects' },
	{ id: 'hackathon', label: 'Hackathons' },
	{ id: 'personal', label: 'Personal' },
	{ id: 'design', label: 'Design' },
	{ id: 'research', label: 'Research' }
];

// My story page (/story/). His story lines come from About; the highlights and rows from his resume (Nov 2026).
export const story = {
	title: 'My story',
	back: 'About',
	lede: 'Cognitive Science at UC Berkeley, with a minor in Data Science.',
	toc: [
		['story', 'Story'],
		['skills', 'Skills'],
		['highlights', 'Highlights'],
		['experience', 'Experience'],
		['leadership', 'Leadership'],
		['certificates', 'Certificates']
	],
	// Two photos he sent (Dec 15), left then right; captions live in photos.js.
	highlights: ['honorsNight', 'rpGroup'],
	leadership: [
		{
			when: 'May 2025 – May 2026',
			title: 'VP of Marketing',
			org: 'Iota Xi Honor Society, Orange Coast College',
			body: 'Ran outreach for an inaugural hackathon that drew more than 120 applications and nearly 100 attendees.'
		}
	],
	certificates: [
		['2026', 'Machine Learning Specialization', 'DeepLearning.AI and Stanford'],
		['2026', 'AI Foundation', 'CodePath'],
		['2026', 'SQL for Business Analysts', 'DataCamp'],
		['2025', 'Google Advanced Data Analytics', 'Google'],
		['2025', 'Data Analyst Associate', 'DataCamp']
	],
	resume: 'My resume',
	next: 'My projects'
};

export const sections = {
	skills: { fig: 'Fig. 3 · Skills', title: 'What I can do, and where to see it' },
	work: {
		fig: 'Fig. 2 · My projects',
		title: 'Featured work',
		all: 'See all projects',
		page: 'My projects',
		pageLede: 'Everything I have built, newest first. Pick a group to narrow the list.'
	},
	design: { fig: 'Fig. 3 · Design', title: 'Liquid-Glass and Minimalism' },
	experience: { fig: 'Fig. 6 · Experience', title: 'Where the questions came from' },
	close: { title: "Let's talk about how people learn and decide" }
};

// Education lives in About, so Experience lists work only.
export const experience = [
	{
		when: 'Oct 2025 – Jul 2026',
		title: 'Institutional Research Intern',
		org: 'Orange Coast College, Office of Institutional Effectiveness',
		body: "Built the team's primary Power BI dashboard from Excel files and cloud SQL data for student equity reporting. Selected to co-present at the RP Group California Conference 2026."
	},
	{ when: 'Jun 2025 – Jul 2026', title: 'Student Assistant', org: 'Pirate Cove, Orange Coast College' }
];

export const certificates =
	'Machine Learning Specialization (DeepLearning.AI, Stanford) · CodePath AI Foundation · DataCamp SQL for Business Analysts · Google Advanced Data Analytics · DataCamp Data Analyst Associate';

// Fig. 3. Each skill points to where a visitor can see it. Facts come from his resume and repos;
// the grouping and the one-line descriptions are drafts for Samuel to check.
export const skills = [
	{
		id: 'design',
		short: 'Product design',
		name: 'Product and interface design',
		line: 'I design calm interfaces: glass controls over a quiet daylight scene, with one accent color and motion that explains what changed.',
		tools: ['Figma', 'Svelte', 'CSS'],
		proof: [
			['BearPlans Atelier, a design concept for my planner', '#design'],
			['This website, designed in Figma and built in SvelteKit', null]
		]
	},
	{
		id: 'research',
		short: 'Human-centered research',
		name: 'Human-centered research',
		line: 'I study how people think and decide, and turn research into tools a person can use and trust.',
		tools: ['Cognitive Science', 'Research synthesis', 'Documentation'],
		proof: [
			['Resume Evidence Audit: screening research turned into a 100-point framework', 'projects/resume-evidence-audit/'],
			['Institutional research at Orange Coast College', '#experience']
		]
	},
	{
		id: 'data',
		short: 'Data analysis',
		name: 'Data analysis',
		line: 'I join data from several sources and turn it into reports that other people can maintain.',
		tools: ['Python', 'SQL', 'Power BI', 'Excel'],
		proof: [
			['A Power BI dashboard for student equity reporting', '#experience'],
			['Google Advanced Data Analytics and the Machine Learning Specialization', '#experience']
		]
	},
	{
		id: 'frontend',
		short: 'Front-end',
		name: 'Front-end development',
		line: 'I build what I design, from a static website to a desktop app.',
		tools: ['Svelte', 'React', 'TypeScript', 'Electron', 'Git', 'Vercel'],
		proof: [
			['BearRok, a React and TypeScript dashboard', 'projects/bearrok/'],
			['BearPlans, a React interface with a Python API', 'projects/bearplans/'],
			['InfiniteLoop, an Electron desktop app', 'projects/infiniteloop/']
		]
	},
	{
		id: 'agents',
		short: 'AI agents',
		name: 'Building with AI agents',
		line: 'I design agent teams with clear limits: models suggest, plain code checks, and a person approves.',
		tools: ['Claude Code', 'Claude API', 'Gemini API', 'Grok', 'Nenya agent harness'],
		proof: [
			['Nemo: a swarm of Claude agents runs a space company, top 10 finalist', 'projects/nemo/'],
			['BearRok: eight agent roles, and plain code has the final say', 'projects/bearrok/'],
			['InfiniteLoop: Claude leads up to six Grok workers', 'projects/infiniteloop/'],
			['Resume Evidence Audit, an AI skill', 'projects/resume-evidence-audit/']
		]
	}
];

// Fig. 3. The Design section: his BearPlans Atelier prototype in the middle of the page.
export const design = {
	lede: 'My style joins Apple-inspired glass with the notebooks of Leonardo da Vinci.',
	// His line (Dec 15): the word HIG links to Apple's guidelines.
	hig: {
		before: 'I always follow Apple’s Human Interface Guidelines (',
		word: 'HIG',
		after: ').',
		href: 'https://developer.apple.com/design/human-interface-guidelines'
	},
	// Fig. 3a: his working prototype in a small window; the pictures stand in until it loads.
	main: {
		caption: 'Fig. 3a · BearPlans Atelier, a working prototype with sample data',
		bar: 'BearPlans Atelier · live prototype',
		hint: 'Click around, it works',
		open: 'Open it larger',
		// The larger window that opens over the page (about 70% of the screen).
		dialog: 'BearPlans Atelier, a working prototype with sample data',
		close: 'Close the prototype',
		day: 'Day',
		night: 'Night',
		// Read out by VoiceOver for the Day and Night switch.
		lookLabel: 'Prototype look',
		dayAlt: 'BearPlans Atelier concept, Plan Today screen: events and tasks on plain panels, lapis Start buttons, a streak card on the right and sepia sketch lines in the margin',
		nightAlt: 'BearPlans Atelier concept, Plan Today in dark mode: the same panels in warm gray glass over a dark page, with lighter lapis Start buttons'
	},
	link: 'See BearPlans'
};

// My resume page (/resume/): the same words as static/resume.pdf, line for line, so people can scan it here.
// Contact is his email, LinkedIn and GitHub only. No phone number and no home address, ever.
export const resume = {
	title: 'My resume',
	lede: 'The same resume as the PDF, laid out to scan on screen.',
	download: 'Download PDF',
	file: 'Samuel-Do-Resume.pdf',
	education: [
		{
			school: 'University of California, Berkeley',
			place: 'Berkeley, CA',
			lines: [['Bachelor of Arts in Cognitive Science | Minor: Data Science', 'Expected graduation: 2028']]
		},
		{
			school: 'Orange Coast College',
			place: 'Costa Mesa, CA',
			lines: [
				['Associate Degree in Mathematics | GPA: 3.9', ''],
				['Scholarships: $9,750 across three awards | 32nd of 495 recipients by total amount awarded', '2026']
			]
		}
	],
	experience: [
		{
			title: 'Institutional Research Intern',
			when: '10/2025 – 07/2026',
			org: 'The Office of Institutional Effectiveness, Orange Coast College',
			points: [
				'Built the team’s primary Power BI dashboard, integrating Excel files and SQL-sourced cloud data to support student equity reporting for the President’s Office and Chancellor’s Office.',
				'Collaborated with a senior researcher to address ethnicity-reporting challenges, creating a separate table and linking three datasets so percentage measures updated consistently with Power BI dashboard filters.',
				'Authored dashboard documentation that enabled senior staff to evaluate, maintain, and extend the reporting system independently.',
				'Selected to co-present institutional research findings at the RP Group California Conference 2026.'
			]
		},
		{
			title: 'Student Assistant',
			when: '06/2025 – 07/2026',
			org: 'Pirate Cove, Orange Coast College',
			points: [
				'Collaborated with a team of 10 student coordinators to support students by distributing resources and helping maintain an inclusive study environment.'
			]
		}
	],
	leadership: [
		{
			title: 'VP of Marketing',
			when: '05/2025 – 05/2026',
			org: 'Iota Xi Honor Society, Orange Coast College',
			points: [
				'Designed an outreach campaign and coordinated cross-departmental promotion for an inaugural hackathon, helping the team attract more than 120 applications and nearly 100 attendees.',
				'Engaged school board members to seek sponsorship support and event collaboration, while coordinating event logistics with cross-departmental teams.'
			]
		}
	],
	projects: [
		{
			title: 'Resume Evaluation Plugins',
			org: 'Applied AI Skills | GitHub',
			link: 'https://github.com/samueldotrung03/resume_evaluation_skill',
			points: [
				'Developed AI-powered resume-evaluation plugins to help undergraduate students assess alignment with target roles and identify gaps in experience, presentation, and positioning.',
				'Synthesized ATS guidance and resume-screening research into a 100-point, role-specific evaluation framework, applying 100+ checks across nine categories to generate tailored revision priorities.',
				'Promoted the plugins to Berkeley students and Vietnamese undergraduate communities through Threads, generating 7,000 post views; recorded 20+ GitHub clones and shared materials through Google Drive for nontechnical access.'
			]
		}
	],
	certifications: [
		'Machine Learning Specialization (DeepLearning.AI | Stanford, 2026)',
		'AI Foundation (CodePath, 2026)',
		'SQL for Business Analysts (DataCamp, 2026)',
		'Google Advanced Data Analytics (Google, 2025)',
		'Data Analyst Associate (DataCamp, 2025)'
	],
	skills: [
		['Programming', 'Python, SQL'],
		['Tools & Platforms', 'Git, Power BI, Notion, Canva, Vercel'],
		['AI/LLM', 'Claude Code, Claude API, Gemini API'],
		['Business', 'Microsoft Office, Google Workspace, Stakeholder communication, documentation']
	]
};
