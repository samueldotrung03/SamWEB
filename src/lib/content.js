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

// The page for a link that leads nowhere (src/routes/+error.svelte).
export const notFound = {
	fig: 'Fig. 404 · A page that isn’t here',
	title: 'This page isn’t here',
	lede: 'The link may be old or mistyped. Everything else is still on the first page.',
	home: 'Go to the first page'
};

// The first page (Dec 14, his draft polished): portrait, one headline, his skills, and a way into his story.
export const intro = {
	heading: 'About',
	// Dec 29 plan (PM-Refinement-Changes.md 6.8): one label on every page; replaces his Dec 14 headline.
	headline: 'I’m Samuel. I define and build AI products for students, and I study Cognitive Science and Data Science at UC Berkeley. I’m looking for a summer 2027 product management internship.',
	// His three words from the old first page, kept as a margin note by the portrait.
	note: 'Passionate, Patient and Resilient',
	skillsTitle: 'Skills',
	story: 'My story'
};

// Skill groups, like Eric's layout. Only tools Samuel used: from his resume (Nov 2026) and his project repos.
export const skillGroups = [
	['Product', 'User problem framing, MVP scoping, requirements and acceptance criteria, usability testing, edge cases, accessibility, AI evaluation'],
	['Languages', 'Python, SQL, TypeScript, JavaScript, HTML / CSS'],
	['Frontend', 'SvelteKit, React, Electron, Vite'],
	['Backend and data', 'FastAPI, Node.js, SQLite, Power BI, Excel'],
	['AI and agents', 'Claude Code, Claude API, Grok, PydanticAI, Ollama (Qwen3)'],
	['Tools', 'Git, GitHub Actions, Vercel, Notion'],
	['Design', 'Figma, Canva']
];

// The slider under the photo on the first page that shows the night version of the whole site
// (his words: "Dark Version"). The label is for screen readers only (his ask: no visible
// "Dark Version" text); the words in the track say which way to slide (Dec 29, his ask: slide
// from left to right for the night view).
export const themeSwitch = { label: 'Dark Version', toNight: 'slide for night', toDay: 'slide for day' };

// The top bar and the clue buttons lead to the same four places.
// `home` links point into the home page; the others are their own pages.
export const navLinks = [
	{ id: 'about', label: 'About', href: '#about' },
	{ id: 'projects', label: 'My projects', href: 'projects/' },
	{ id: 'story', label: 'My story', href: 'story/' },
	{ id: 'resume', label: 'My resume', href: 'resume/' }
];

export const about = {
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

// One entry per project. `page` fills /projects/<slug>/; anything marked placeholder is for Samuel to write.
export const projects = [
	{
		slug: 'nemo',
		date: 'Dec 2026',
		prefix: "Hackathon Finalist",
		line: "Runs a space company with eight Claude agents, while plain code guards the money and the rockets.",
		when: "One day, Dec 12, 2026",
		filters: ['agents','team','hackathon'],
		type: 'Team project · Hackathon',
		badge: 'Top 10 finalist',
		title: 'Nemo',
		team: [['Phong'], ['Samuel']],
		question: 'Can a team of AI agents run a space company on its own?',
		summary: 'Built in one day at a hackathon hosted by Durable Intelligence, Anthropic and Microsoft. A team of Claude agents runs a space company in a shared simulation, while plain code guards the money and the rockets. Our company reached orbit, and our team was a top 10 finalist.',
		tags: ['Python', 'Claude', 'SQLite', 'Orbital mechanics'],
		link: 'https://github.com/PhongCT1105/agent_swarm_orbit',
		plate: 'poster',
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
		date: 'Nov 2026 to now',
		prefix: 'Student Opportunities',
		line: 'Gathers internships, events, clubs, research and scholarships into one checked feed for each student.',
		when: 'Nov 2026 to now',
		filters: ['agents', 'team', 'hackathon', 'design'],
		type: 'Team project · Hackathon',
		title: 'BearRok',
		// His words (Dec 16): began at the Stanford x UC Berkeley hackathon, still ongoing; links are the ones he typed.
		team: [
			['Gia Khanh Trieu', 'https://github.com/giakhanh-trieu'],
			['Brian Huang', 'https://github.com/brianhuang32007-cmyk'],
			['Samuel']
		],
		question: 'Can one feed hold every chance a student would otherwise miss?',
		summary: 'One feed for internships, events, clubs, research and scholarships, plus a roadmap toward a career goal and a list of applications. AI agents search and review. Plain code sets their limits, checks deadlines against the source page and has the final say on what stays.',
		tags: ['TypeScript', 'Node.js', 'React', 'Claude, ChatGPT or Grok'],
		link: 'https://github.com/samueldotrung03/BearRok',
		plate: 'feed',
		skills: ['Building with AI agents', 'Front-end development', 'Product and interface design'],
		page: {
			glance: [
				['The hard part', 'An AI agent can invent a deadline or call a closed posting open.'],
				['The key decision', 'Agents suggest, and code has the final say. In a live run, a deadline stays only if its quoted words are on the source page.'],
				['The proof', 'In a live run, reviewers rejected some postings only because the page did not mention something. Code now overrules that, and a test replays their reasons.']
			],
			what: 'BearRok is an opportunity feed for college students. A first-year student has to check several sites to find a club, an event or an internship, and the deadline is often on a different page from the announcement. BearRok sends AI agents to search for the student and shows only what fits their major and goals. BearRok began at the Stanford x UC Berkeley hackathon, and our team is still building it. It keeps one feed, one roadmap toward a career goal and one list of applications for each student. The student connects Claude, ChatGPT or Grok, and a team of agents searches and reviews postings on that account.',
			// Third item: who does the step, a model, plain code or a person.
			howTitle: 'How a card earns its place',
			how: [
				['Plan', 'Plain code gives each of four search managers a kind of opportunity to look for. A lead agent writes the brief, but it cannot change who covers what.', 'Code, then a model'],
				['Search', 'Each search manager plans at most three searches. Scouts bring back only titles and links, and only as many as the readers have room for.', 'Models'],
				['Read', 'An extractor opens each link and copies the words behind each fact. A status reviewer checks that the posting is real and open. A criteria reviewer only scores the match, from 0 to 100.', 'Models'],
				['Keep', 'Code drops a card if the status reviewer found it closed, if its deadline has passed, if it has no web link, or if it scores under the student’s minimum. In a live run, code also opens the page and removes any deadline whose quoted words are not there.', 'Code'],
				['Order', 'A presentation agent writes one reason per card, and code ranks the feed from the student’s own history.', 'A model, then code']
			],
			problem: {
				lead: 'A student hears about internships, events, clubs, research and scholarships in different places, and each deadline lives on the organizer’s own page. Keeping up by hand goes wrong in three ways:',
				points: [
					['A closed posting still looks open', 'The student spends time on a chance that is already gone. A reviewer reads the page, and code drops the card if it is closed or its deadline has passed.'],
					['A deadline is wrong or made up', 'A model can guess a date. In a live run, a deadline is kept only when the quoted words are found on the page they came from.'],
					['The right chances get lost', 'A long list hides the few that fit. A reviewer scores each match from 0 to 100, and anything under the student’s minimum is left out.']
				]
			},
			decisions: [
				'With no model connected, a stand-in called SimBrain fills the same roles from an invented catalog. The app then shows a Simulated agents badge, so a demo is never mistaken for a live run.',
				'The two reviewers have separate jobs. One checks whether the posting is real and open. The other only scores the match, and code compares that score with the student’s minimum.'
			],
			tradeoffs: [
				{
					title: 'When a site blocks our deadline check',
					chosen: 'Keep the card and show no deadline',
					rejected: 'Show a date we could not prove',
					why: 'The posting may be real, but the date is not proven.',
					cost: 'The student has to open the page to find the date.'
				},
				{
					title: 'How a writing agent gets facts from the web',
					chosen: 'One lookup, then writing with no web tools',
					rejected: 'Let the writer keep searching while it writes',
					why: 'The writer cannot browse. It works from the lookup’s notes and the student’s own data.',
					cost: 'If the lookup misses a fact, the writer cannot go back for it.'
				},
				{
					title: 'Which tools an agent may use with no one there to approve',
					chosen: 'Web search and page reading, allowed by name',
					rejected: 'Approve every tool',
					why: 'Approving everything would also approve tools that run commands and change files.',
					cost: 'Each new tool has to be allowed by hand.'
				}
			],
			broke: [
				{
					title: 'Reviewers rejected postings because a page was silent',
					found: 'A live run turned down postings with reasons such as “cannot be confirmed”.',
					fix: 'Each reviewer now judges only its own question, and code overrules a rejection that rests on silence.',
					test: 'A test replays the reasons from that live run.'
				},
				{
					title: 'Scouts found links that nobody read',
					found: 'Readers were skipped with the reason “manager budget reached”.',
					fix: 'Scouts bring back only as many links as their manager has readers left.',
					test: 'A test checks this with limits of 12, 24 and 30 jobs.'
				},
				{
					title: 'New students got a computer science search before they finished signing up',
					found: 'New accounts were copied from the demo student.',
					fix: 'Accounts start blank, and the first search waits for the profile.',
					test: 'A test signs up a journalism student.'
				}
			],
			// Dec 24: npm test (backend 322 of 324) and vitest (dashboard 628) on a26e903; limits from system.ts and server.ts.
			// The 27-second demo row was removed Dec 30: no saved record of that run in the repo (plan section 5, row 4).
			measured: 'Measured on December 24, 2026, on the main branch',
			numbers: [
				['950 of 952', 'automated tests passing. None fail; 2 are skipped, one needs a Mac and one needs local data'],
				['20', 'saved cases that test the feed scorer, such as closed postings and login walls'],
				['30 of 100', 'the default lowest match score, which each student can change']
			],
			limits: [
				'Whether a posting is still open is a model’s reading of the page, so it can be wrong.',
				'The tests do not measure how well live agents search. We have not published a live success rate.',
				'The deadline check proves that the quoted words are on the page. It does not yet compare the date inside them with the date on the card.',
				'With no model connected, roadmaps are drafts from fixed rules and career guides are labeled samples.',
				'BearRok is an early prototype. No student outside our team has used it yet, and we have no usage numbers.'
			],
			// Dec 29 plan 7.3; teammate credits confirmed by Samuel ("1. Yes", Dec 29, 9:09 PM PT).
			role: 'I decide what BearRok promises a student and what its agents may not do. Before the hackathon I wrote the team brief: the student problem, one demo journey, who builds what, and the milestones. In the build I own the trust rules: the check that keeps a deadline only when its quoted words are on the source page, the rule that lets a reviewer score a posting but not reject it, the limits on each search, and the landing page. I also test as a new student. Brian Huang built the first agent framework and the agent that finds deadlines, Gia Khanh Trieu built most of the dashboard, and we build the rest together.',
			// Product calls and experience details (plan 7.3), each checked against the repo on Dec 30.
			calls: [
				['No deadline is better than a wrong one.', 'A deadline is shown only when its quoted sentence is found on the organizer’s page. If the check cannot prove it, the card stays and shows no date.'],
				['A score, not a verdict.', 'The fit reviewer used to keep or reject. Now it scores from 0 to 100, and code compares that with a minimum each student sets. The default is 30.'],
				['Clubs and events first.', 'For the hackathon demo I kept the scope to two kinds of opportunity and left resume features as an open decision.'],
				['Start every student blank.', 'I signed up as a journalism student and got AI engineering results, because new accounts copied the demo student. New accounts now start empty.'],
				['See where postings are lost.', 'I added counts for each stage of a search, so the team can see where a posting was dropped and why.'],
				['Pass rules before code.', 'For the next feature, help with application forms, the goals, the things it must never do (such as pressing Submit) and the pass rules were written first. The drafting rule passed 84 of 84 on the fifth live run. This feature is still in progress and not merged.']
			],
			details: [
				['Try it as someone who is not me.', 'I made a new account as a journalism major and the feed showed AI engineering roles. New accounts were copying the demo student. They now start empty, so the feed fits the person who signed up.'],
				['Ready for every reader before it ships.', 'For the redesign I set one pass rule: it must meet Apple’s design guidelines before I accept it. The review checked phone and desktop widths, light and dark, 200% zoom, keyboard-only use, and the settings for reduced motion, reduced transparency and more contrast. The review of the first screen alone recorded more than 20 findings, and each was fixed or written down as open.'],
				['Each card answers the student’s real question.', 'In the first brief I fixed what a card must tell you. For a club: how do I join, and when does it meet? For an event: when is it, and by when do I register?'],
				['The student decides.', 'The brief says the student makes the final choice to join, register or apply. In the application-help feature, the agent may never press Submit.'],
				['Fill in what it already knows.', 'The form helper filled only the field I clicked. I asked for it to find and fill my details on its own. This feature is still in progress and not merged.']
			],
			agents: 'AI coding agents (Claude) helped write the code, and many commits name Claude as co-author. We check the app with automated tests and live runs. One live run showed the reviewer mistake above, and its reasons became a test.',
			screens: ['dashboard', 'roadmap', 'discovery', 'run']
		}
	},
	{
		slug: 'bearplans',
		date: 'Oct to Dec 2026',
		prefix: 'Study Planner',
		line: 'Plans your week and times your work on your own laptop. Its AI assistant can suggest changes, but only you can save them.',
		when: 'Oct to Dec 2026',
		filters: ['personal', 'design'],
		type: 'Personal project',
		title: 'BearPlans',
		team: [
			['Me']
		],
		question: 'Can a planner help me start, not just list?',
		summary: 'A planner that runs on your own laptop. Plan the week, then start a countdown on a task. Each countdown grows a tree. An assistant on a local AI model can prepare changes, but nothing is saved until you press Apply.',
		tags: ['Python', 'FastAPI', 'SQLite', 'React', 'TypeScript', 'Ollama'],
		// The repository is private (checked Dec 30), so no link: visitors would get "not found".
		note: 'Private repository',
		// The card and the page show the app’s own Plan › Week (his comment, Dec 15).
		plate: 'weekPlan',
		skills: ['Product and interface design', 'Front-end development', 'Building with AI agents'],
		page: {
			glance: [
				['The hard part', 'A crash can erase focus time, and an AI assistant can change the wrong task.'],
				['The key decision', 'The model never writes to the database. It names the request, and code prepares a card for you to approve.'],
				['The proof', 'A review found 11 cases of a wrong card, order or label. All 11 are fixed, and 10 have a test.']
			],
			what: 'BearPlans is a study planner for college students. A student’s deadlines sit in course sites, email and calendars, and nothing says what to do first. BearPlans gathers them into one daily plan, tracks focus time, and has an AI assistant on the laptop that changes the plan when you type what you want. It keeps its data on your own laptop: a Python service, a SQLite database and a React interface, opened as a Mac app. The core works without any account. Optional connections read bCourses (Berkeley’s course site) and labeled Gmail, exchange data with Google Calendar and Tasks, and take task lists from ChatGPT and Claude.',
			// Third item: who does the step, a model, plain code or a person.
			howTitle: 'From a plan to saved work',
			how: [
				['Plan', 'Lay the week out on a Monday to Sunday board. Move tasks between days, end the week and keep its history.', 'You'],
				['Track', 'Start a countdown on a task. A pine grows with every confirmed minute; other trees come from the shop with the coins you earn.', 'You'],
				['Recover', 'Checkpoints save the countdown. After a restart, only confirmed time counts, and you review the gap.', 'Code'],
				['Ask', 'Write to the assistant in everyday words. A local model works out what you mean, then code finds the task and prepares a card. Up to five changes fit on one card, with one Undo.', 'A model, then code'],
				['Collect', 'The Inbox holds tasks sent from ChatGPT or Claude and suggestions from email. They stay there until you press Add.', 'You']
			],
			problem: {
				lead: 'A to-do list shows what is due, but it does not help you start, and the time you really put in is easy to lose. Planning also has to work with no internet and no account. BearPlans is built against four common failures:',
				points: [
					['Planning without starting', 'The plan stays on paper. Any task can start a countdown, and each countdown grows a tree for your forest.'],
					['Focus time that disappears', 'A crash or a restart can erase a running timer. Checkpoints save the countdown, and after a restart only confirmed time counts.'],
					['Progress that is not real', 'Finishing a timer can look like finishing the work. A timer never completes a task for you, and a task with subtasks is done only when every subtask is.'],
					['An assistant that guesses', 'A model can pick the wrong task or date. Code checks both, shows a card, and saves nothing until you press Apply.']
				]
			},
			decisions: [
				'Code builds the assistant’s card and checks it again when you press Apply. If a task changed in the meantime, the old card is refused.',
				'The key given to ChatGPT and Claude opens two addresses only: read project names, and send a list to the Inbox. It cannot add, change or delete a task.'
			],
			tradeoffs: [
				{
					title: 'Where the assistant’s model runs',
					chosen: 'Qwen3 8B on the laptop, through Ollama',
					rejected: 'A cloud model for understanding requests',
					// His words (Dec 13), polished; model names from the repo’s docs/LOCAL_ASSISTANT.md.
					why: 'A cloud model would receive the wording of each chat, and the local one did what was expected in all 43 trial chats. In 19 more chats with unusual wording, it asked or declined in 4 where a card was possible, and it never prepared a wrong card.',
					cost: 'It was tried on one Mac only, so a slower laptop is unproven.'
				},
				{
					title: 'How ChatGPT and Claude add tasks',
					chosen: 'A small local connector that talks to the running app',
					rejected: 'Writing to the database directly, or a hosted cloud connector',
					why: 'Direct writing skips the app’s checks. A cloud connector needs hosting, a sign-in and syncing.',
					cost: 'BearPlans must be open.'
				},
				{
					title: 'What to do with time lost in a crash',
					chosen: 'Count only the time that was saved, and ask about the gap',
					rejected: 'Guess the missing minutes',
					why: 'Uncertain time is never credited.',
					cost: 'Real work done in the gap is not counted either.'
				}
			],
			broke: [
				{
					title: 'The assistant took a class time as a task’s start time',
					found: 'A review found 11 wrong cases. In one, “plan essay Sunday, class is at 5pm” made 5pm the essay’s start time.',
					fix: 'A time that belongs to something else is no longer used as a start time.',
					test: 'Ten of the eleven cases now have an automated test.'
				},
				{
					title: 'Undo during a Google sync stopped later syncs',
					found: 'A review of the ChatGPT and Claude connector, which listed 12 findings.',
					fix: 'The sync skips removed work, and Undo waits while Google is saving one of the tasks.',
					test: 'The new tests failed before the fix and pass after it.'
				},
				{
					title: 'Animations jumped the first time a screen opened',
					found: 'Measured in the Mac app: up to 392 ms of motion was skipped.',
					fix: 'Each effect holds its first frame until frames arrive on time. The largest skip fell to 25 ms.',
					test: 'A test covers the wait before each effect starts.'
				}
			],
			// Dec 24: pytest (3,680 passed, 1 failed only as root, 1 skipped) and vitest (664 passed, 1 skipped) on ffe31da; endpoints from the OpenAPI schema; the chat and email trials are the repo’s own records, not rerun.
			measured: 'Tests run on December 24, 2026. The chat and email trials come from the project’s own December 23 records',
			numbers: [
				['4,344', 'automated tests pass and 2 are skipped. One more fails only when the tests run as administrator, and browser tests are not counted'],
				['43 of 43', 'trial chats read as expected by the local model, in the project’s December 23 review'],
				['23 of 24', 'made-up emails read correctly. The first run, on a smaller set, read 11 of 14'],

			],
			limits: [
				'A time range such as “2–4pm” is not saved as a start time, and the assistant does not say so.',
				'If one email sentence holds two tasks, one can be lost.',
				'It is a personal app for one person on one Mac. There is no phone app and no shared account.',
				'I am the only user so far. A seven-day real-use trial is written and has not been run yet.',
				'The 43 trial chats and 24 emails are small made-up sets, not a benchmark. In daily use the assistant still misses some of my requests.',
				'The 1,252-message test set was written on 29 Dec 2026. The assistant has not been scored on it yet, so there is no result to report.'
			],
			screens: ['assistant', 'track', 'inbox', 'planToday'],
			screensNote: 'The app as it runs today, filled with sample data.',
			concept: ['streak', 'forest'],
			why: 'I built BearPlans for my own problem. My to-dos were split across calendars, email and course sites, and too many lived in my head. BearPlans has to answer one question: what should I do now, and why? It is my first personal project, and my ambition is for it to run on local AI models alone: Qwen3 4B and 8B, through Ollama.',
			// Dec 29 plan 7.2: replaces the Dec 13 role, which claimed more than the record shows.
			role: 'I am the product owner and, so far, the only user. I set the direction: the question the product must answer, what stays out, and the rule that the assistant can prepare a change but only I can save it. AI coding agents (Codex, Claude and Grok) drafted the build plan and the roadmap from my briefs and wrote the code. I gave each agent a scope and a written definition of done, had a separate agent verify the work, and tested the app in daily use. Every feature has a written hands-on check. Some are still open.',
			calls: [
				['Every change waits for Apply.', 'I set this on the assistant’s first day. The assistant can prepare a change, and it asks when information is missing. It never saves on its own.'],
				['No new work past three open checks.', 'Each feature has a written hands-on check. When more than three of mine were open, no new build could start.'],
				['Stay on the laptop.', 'The local model gave the expected result in all 43 trial chats, so chat text never goes to a cloud service.'],
				['Test it as a user first.', 'I typed six real requests into the assistant and found four defects. Each one was fixed with a test that replays my wording.'],
				['Cut what I stopped using.', 'In December I removed three shipped features: study cards, a job profile and a Chrome extension.'],
				['No tracking of app use.', 'BearPlans does not measure which apps or websites I use.']
			],
			// Checked against the app's code on Dec 30. Items 4 and 6 differ from the plan's words where the code does
			// not show the plan's claim (no keep-or-drop choice; page buttons not moved), so they say what is true.
			details: [
				['A test set that talks like real students.', 'The assistant kept misreading my own requests. I asked for a test set that covers every feature in the ways people really type: plain, polite, short, rambling, annoyed, text speak, typos, synonyms, non-native English and teen slang. It holds 1,252 messages in those ten voices, each with one right outcome that code checks, and a quarter is held back so the assistant cannot be tuned to it.'],
				['Undo puts things back.', 'When I pressed Undo in the Inbox, the suggestion vanished and I had to ask for it again. I asked for Undo to bring the item back where it was, and for the Undo button to leave after five seconds.'],
				['Say it when there is nothing to show.', 'An empty chart looks broken. I asked every screen with no data to say so, for example “No data recorded”.'],
				['Ask before deleting a project.', 'Deleting a project shows what is still inside it first. Its focus time, trees and coins stay in the statistics.'],
				['Motion slow enough to follow.', 'A task flew to the tracker too fast to see what had changed. I asked for it to run a quarter slower and the closing panels half slower.'],
				['Fewer words, one place for buttons.', 'I removed explanation text from Settings and the streak box, and asked for page buttons to move off the title line into one place, because the app had grown crowded.'],
				['Shortcuts that work anywhere.', 'Shortcuts only worked after clicking a task. I asked for them to work across the app, and later for each one to be changeable or turned off.'],
				['One finish means one state.', 'Saying “I finished early” marked the task done but left the timer running. I asked that finishing also stops the timer, and that Undo brings the timer back.']
			]
		}
	},
	{
		slug: 'infiniteloop',
		date: 'Nov to Dec 2026',
		prefix: 'Developer Tool',
		line: 'Runs a small team of AI coding agents, and refuses finished work that touches files outside an agent’s task.',
		when: 'Nov to Dec 2026',
		filters: ['agents', 'personal'],
		type: 'Personal project',
		title: 'InfiniteLoop',
		team: [
			['Me']
		],
		question: 'Can one model run a small team of coding agents safely?',
		summary: 'A desktop workbench where one AI agent plans the work and others write the code. The app itself, not the prompt, checks who may change which files and whether the tests pass. A one-worker review mode merges only the commit you accept.',
		tags: ['Go', 'TypeScript', 'Python', 'Electron'],
		note: 'Private repository',
		plate: 'teamRefusal',
		plateNote: 'A worker changed a file it does not own, so the app refused its report',
		skills: ['Building with AI agents', 'Front-end development'],
		page: {
			glance: [
				['The hard part', 'Several AI agents edit one project at once, and each one can say “done” when it is not.'],
				['The key decision', 'The rules moved out of the prompt and into the app, which refuses work outside an agent’s own files.'],
				['The proof', 'In the Python runner, 17 of 40 runs were accepted. After the cause was found and fixed, 39 were, and hidden tests still caught a mistake in 4 of them.']
			],
			what: 'A desktop app for a small coding team made of AI agents. A lead plans, workers write code, and a reviewer checks it. It is built on the open-source Agent Orchestrator, which provides the session board, the terminals, the separate Git workspaces and the lead, worker and reviewer agents. My project adds the team rules, the checks and the tests around them. A smaller command-line runner in Python applies the same idea from a brief you approve first.',
			// Third item: who does the step, a model, plain code or a person.
			howTitle: 'From a brief to an accepted commit',
			how: [
				['Brief', 'The lead agent reads the project and saves a brief: the goal, one concrete example, the tasks, the files each task owns, and the final checks. Two tasks can never own the same file.', 'A model'],
				['Work', 'Each worker gets one task in its own Git workspace. A task waits until the tasks it depends on are done. You set the worker limit, or pause new workers.', 'Models'],
				['Gate', 'When a worker reports done, the app compares its changes with the files it owns. One file outside that list and the report is refused, with the reason.', 'Code'],
				['Decide', 'The final checks run on a fresh copy of the exact commit. In review mode, which uses one worker, you accept that commit or ask for changes. If the target branch has moved, nothing is merged.', 'Code, then you']
			],
			problem: {
				lead: 'Running several AI coding agents at once is easy to start and hard to trust. InfiniteLoop is built against three failures:',
				points: [
					['An agent changes files it does not own', 'Asking in a prompt is not enough. The app compares each worker’s changes with its assigned files and refuses the report when they do not match.'],
					['“Done” that is not done', 'A worker’s word does not count as proof. The final checks run again on a fresh copy of the combined work, and a failed check blocks it.'],
					['The team stops and nobody notices', 'In the first desktop test round, 15 of 80 runs waited on a permission question that no one was there to answer. A written policy now allows known-safe commands, refuses known-unsafe ones with a reason, and logs each decision.']
				]
			},
			decisions: [
				'The rules live in the app, not in the prompt. A review in November found that the desktop version only asked agents to stay in their files. The file check and the final checks then moved into the app’s background service.',
				'An agent’s own access key cannot approve work. A worker can only report on itself, a lead can only manage its own project’s workers, and accepting a commit needs the app’s separate key. This stops mistakes, not a hostile program.'
			],
			tradeoffs: [
				{
					title: 'How many workers to run',
					chosen: 'A limit you choose, with quick starts of 1 and 3',
					rejected: 'Always start six workers',
					why: 'On 16 small tasks, a limit of six workers took a median 1.7 times as long as one. Six passed all 16, and one passed 15.',
					cost: 'You have to judge the size of the job yourself.'
				},
				{
					title: 'Who answers a permission question',
					chosen: 'A policy in code that reads the command',
					rejected: 'The model’s own automatic mode',
					why: 'Automatic mode sometimes stops to ask a person, and unattended runs waited there.',
					cost: 'The policy has to understand each command, and the first version was too strict.'
				},
				{
					title: 'Merging into a branch that has moved',
					chosen: 'Stop, merge nothing, and ask for a new check',
					rejected: 'Force the push or merge automatically',
					why: 'Your approval covers one exact commit.',
					cost: 'You may have to review twice.'
				}
			],
			broke: [
				{
					title: 'A guard was off while the scores looked good',
					found: '11 of 12 runs passed every hidden test, but the new decision log had no entries for the workers. They had started in a mode that never called the guard.',
					fix: 'Those workers now always start where the guard runs.',
					test: 'Three tests cover the start mode.'
				},
				{
					title: 'Correct work failed its check',
					found: '33 of 80 Python runs stopped at a worker’s check. In 32 of them, the check was the whole test suite or a test that loads every file, which can pass only when the other tasks are done.',
					fix: 'A plan with such a check is now sent back with the reason, and a worker gets one retry with the failing output.',
					test: 'A test expects the refusal. The same 40 cases were then run again.'
				},
				{
					title: 'The first permission policy was too strict',
					found: 'It split commands at every semicolon, even inside quotes, so ordinary commands looked unsafe. 12 of 32 runs stopped.',
					fix: 'A parser that understands quotes replaced the splitting.',
					test: 'Parser tests cover quotes, loops and redirects. All 12 stopped runs finished in the next round.'
				}
			],
			// Dec 24: counted again from the project’s saved test results.
			measured: 'Test rounds from the repository’s saved results, counted again on December 24, 2026',
			numbers: [
				['39 of 40', 'runs accepted after the fix, up from 17 on the same cases. 35 of the 39 passed every hidden test'],
				['32 of 32', 'desktop cases finished with nobody watching, up from 17. 20 finished in the second round, and the other 12 after one more fix'],
				['85', 'hidden tests across 20 small coding tasks, never shown to the agents'],
				['1.7×', 'as long with a limit of six workers as with one, on 16 small tasks'],
				['44 of 45', 'Python runner tests passing, 1 skipped because an optional package was not installed']
			],
			limits: [
				'An accepted run can still be wrong, as 4 of the 39 above were.',
				'The file check and the final checks need a saved brief. For a small change the lead may skip the brief, and then the app runs neither.',
				'Separate Git workspaces are not a security sandbox. Checks run with your own permissions, so untrusted projects need a virtual machine.',
				'The file check runs when a worker reports done, not at each keystroke.',
				'The test rounds use small, made-up tasks with one run per case. They do not show how a team does on a large project.',
				'Automatic model routing has tests but has not been tried live, and the Mac installer is not signed.'
			],
			agents: 'AI coding agents helped write this app too: more than 150 commits on the main branch name Claude as co-author. The results on this page come from saved test runs, not from an agent’s own report.',
			screens: ['teamGate', 'teamRules', 'modelNotice'],
			screensNote: 'The real InfiniteLoop interface with a made-up project. The test result comes from the app’s own check on a sample repository.'
		}
	},
	{
		slug: 'resume-evidence-audit',
		date: 'Oct 2026',
		prefix: "AI Skill",
		line: "Checks whether a resume shows real evidence for each thing a job description asks for.",
		when: "Oct 2026",
		filters: ['agents','personal','research'],
		type: 'AI skill',
		title: 'Resume Evidence Audit',
		team: [['Me']],
		question: 'Does a resume actually show what the job asks for?',
		summary: 'AI resume-evaluation plugins for undergraduates: a 100-point, role-specific framework with 100 checks across nine scored areas, in English and Vietnamese. Shared on Threads, where the posts drew 7,000 views.',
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
	back: 'My projects',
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
		['2026', 'Applications of AI Engineering', 'CodePath'],
		['2026', 'AI Foundation', 'CodePath'],
		['2026', 'SQL for Business Analysts', 'DataCamp'],
		['2025', 'Google Advanced Data Analytics', 'Google'],
		['2025', 'Data Analyst Associate', 'DataCamp']
	],
	next: 'My resume'
};

export const sections = {
	work: {
		fig: 'Fig. 2 · My projects',
		title: 'Featured work',
		all: 'See all projects',
		page: 'My projects',
		pageLede: 'Everything I have built, newest first. Pick a group to narrow the list.'
	},
	design: { fig: 'Fig. 3 · Design', title: 'Liquid-Glass and Minimalism' },
	close: { title: "Let's talk about building products for students" }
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

// Fig. 3. The Design section: his BearPlans app in the middle of the page.
export const design = {
	lede: 'My style joins Apple-inspired glass with the notebooks of Leonardo da Vinci.',
	// His line (Dec 15): the word HIG links to Apple's guidelines.
	hig: {
		before: 'I always follow Apple’s Human Interface Guidelines (',
		word: 'HIG',
		after: ').',
		href: 'https://developer.apple.com/design/human-interface-guidelines'
	},
	// Fig. 3a: the BearPlans app's own interface on sample data, in a small window; the pictures stand in until it loads.
	main: {
		caption: 'Fig. 3a · BearPlans, the app’s real interface with sample data and scripted replies',
		bar: 'BearPlans · live sample',
		hint: 'Click around, it works',
		open: 'Open it larger',
		// The larger window that opens over the page (about 70% of the screen).
		dialog: 'BearPlans, the app’s own interface with sample data',
		close: 'Close BearPlans',
		day: 'Day',
		night: 'Night',
		// Read out by VoiceOver for the Day and Night switch.
		lookLabel: 'BearPlans look',
		dayAlt: 'BearPlans, Plan Today with sample data: events and tasks on plain panels, a Start button on the next task and a card that counts the days focused',
		nightAlt: 'BearPlans, Plan Today in dark mode: the same panels in dark gray, with lighter blue buttons'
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
	// Dec 29 plan (PM-Refinement-Changes.md section 6): written for a summer 2027 Product Manager internship.
	// Cut Dec 30 to keep one page: Student Assistant, Nemo bullet 2, the documentation, ethnicity-reporting and
	// RP Group bullets. InfiniteLoop's success measure came back on his ask (Dec 30).
	// A point is plain text, or [bold lead-in, text]. With linkLabel, only that last word of org is the link. The same words are in scripts/resume/resume.html and static/resume.pdf.
	summary:
		'Cognitive Science and Data Science student at UC Berkeley seeking a summer 2027 Product Manager internship. Works as the product owner on AI products for students: defines the user problem, sets requirements and acceptance criteria, directs AI coding agents to build, and tests key user flows by hand. Five AI projects in fall 2026, one a top‑10 hackathon finalist, and a Power BI dashboard on 18,000 students for two executive offices.',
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
				['Associate Degree in Mathematics, 2026 | GPA: 3.9', ''],
				['Scholarships: $9,750 across three awards | 32nd of 495 recipients by total amount awarded', '']
			]
		}
	],
	projects: [
		{
			title: 'BearPlans: AI Study Planner for College Students',
			when: '10/2026 – 12/2026',
			org: 'Mac app that gathers a student’s deadlines from course sites, email and calendars into one daily plan, changed by chatting with an on‑device AI assistant | Python, TypeScript | Solo product owner directing AI coding agents, used daily by its builder',
			points: [
				['User problem and scope', 'Defined the product around one question a student asks every day, “What should I do now, and why?”; set the roadmap, and cut three features I had stopped using.'],
				['Requirements and AI trust', 'Set acceptance criteria for every feature; required that the AI assistant only proposes a change and nothing is saved until the user presses Apply; kept it on-device after 43 of 43 trial chats passed.'],
				['Usability and edge cases', 'Tested key flows by hand and sent back specific fixes (undo restores the item, empty screens say “No data recorded”, deleting a project asks first); when the assistant misread real requests, commissioned a 1,252-message AI evaluation set in ten user voices, from typos and non-native English to teen slang.']
			]
		},
		{
			title: 'BearRok: Opportunity Feed for College Students',
			when: '11/2026 – Present',
			org: 'Web app where AI agents search for clubs, events and career opportunities that fit a student’s major and goals | TypeScript | Team of three | Stanford x UC Berkeley Hackathon, early prototype | GitHub',
			link: 'https://github.com/samueldotrung03/BearRok',
			linkLabel: 'GitHub',
			points: [
				['Product brief and MVP scope', 'Wrote the team’s brief before the hackathon: the user problem (a first-year student checks four sites and the deadline sits on another page), one demo user journey, an MVP of clubs and events, and milestones.'],
				['Trust requirements', 'Decided a deadline is shown only when its quoted sentence is found on the organizer’s page, and replaced the AI reviewer’s keep-or-reject verdict with a 0 to 100 match score and a minimum each student sets.'],
				['User testing and accessibility', 'Signed up as a journalism major, got AI engineering results, and had new accounts start blank; set the redesign’s acceptance bar at Apple’s design guidelines, checked on phone and desktop, light and dark, 200% zoom, keyboard only and reduced motion.']
			]
		},
		{
			title: 'InfiniteLoop: Multi-Agent Coding Workbench',
			when: '11/2026 – 12/2026',
			org: 'Tool that lets several AI coding agents work on one codebase at the same time | Personal project | Private repository',
			points: [
				['Requirement', 'Stopped parallel AI agents from overwriting each other’s code: each agent owns set files, and the app refuses work outside them.'],
				['Success measure', 'Ran 7 test rounds on 20 coding tasks with hidden tests; after a fix, accepted runs rose from 17 to 39 of 40.']
			]
		},
		{
			title: 'Nemo: Multi-Agent Space Company',
			when: '12/2026',
			org: 'Hackathon Top 10 Finalist | Durable Intelligence, Anthropic and Microsoft | GitHub',
			link: 'https://github.com/PhongCT1105/agent_swarm_orbit',
			linkLabel: 'GitHub',
			points: [
				'Kept 8 Claude agents running a space company from overspending or failing live launches; placed top 10 with a team of two.'
			]
		},
		{
			title: 'Resume Evaluation Plugins',
			when: '10/2026',
			org: 'A 100-check audit that tells a student which job requirements their resume does not yet prove | GitHub',
			link: 'https://github.com/samueldotrung03/resume_evaluation_skill',
			linkLabel: 'GitHub',
			points: [
				['Distribution', 'Shared with Berkeley and Vietnamese student communities on Threads, drawing 7,000 views and 20+ GitHub clones.']
			]
		}
	],
	experience: [
		{
			title: 'Institutional Research Intern',
			when: '10/2025 – 07/2026',
			org: 'The Office of Institutional Effectiveness, Orange Coast College',
			points: [
				// Dec 20, his words: "more than 60k rows, and 18k students". The VAR template line: he confirmed it Dec 29.
				'Built the team’s primary Power BI dashboard from Excel files and SQL-sourced cloud data on 18,000 students (more than 60,000 rows), used for student equity reporting for the President’s Office and Chancellor’s Office.',
				['Adoption', 'Led the end-to-end data transformation and set the standardized reporting format adopted as the institutional template for all future departmental Vision-Aligned Reporting (VAR) reports.']
			]
		}
	],
	leadership: [
		{
			title: 'VP of Marketing',
			when: '05/2025 – 05/2026',
			org: 'Iota Xi Honor Society, Orange Coast College',
			points: [
				'Designed an outreach campaign and coordinated cross-departmental promotion for an inaugural hackathon, helping the team attract more than 120 applications and nearly 100 attendees.'
			]
		}
	],
	skills: [
		['Product', 'User problem framing, MVP scoping, requirements and acceptance criteria, usability testing, edge cases, accessibility, AI evaluation'],
		['Programming', 'Python, SQL, TypeScript'],
		['AI/LLM', 'Claude Code, Claude API'],
		['Tools & Platforms', 'Figma, Git, Power BI, Notion, Vercel']
	],
	// The resume keeps three, with courses apart from certificates (his ask, Dec 30); the story page keeps the full list.
	certifications: [
		['Courses', 'Machine Learning Specialization (DeepLearning.AI | Stanford, 2026)'],
		['Certificates', 'Applications of AI Engineering (CodePath, 2026); Google Advanced Data Analytics (Google, 2025)']
	]
};
