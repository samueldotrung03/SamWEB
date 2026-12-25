// Product screenshots by key, so content.js can name them and components can show them.
// Every screen was taken on Dec 24, 2026 from the running app with sample data, by day and by night
// (Apple HIG: separate light and dark assets). InfiniteLoop's are cropped to the settings window.
import feed from '$lib/assets/bearrok-feed.svg';
import feedDark from '$lib/assets/bearrok-feed-dark.svg';
import dashboard from '$lib/assets/bearrok-dashboard.svg';
import dashboardDark from '$lib/assets/bearrok-dashboard-dark.svg';
import roadmap from '$lib/assets/bearrok-roadmap.svg';
import roadmapDark from '$lib/assets/bearrok-roadmap-dark.svg';
import discovery from '$lib/assets/bearrok-discovery.svg';
import discoveryDark from '$lib/assets/bearrok-discovery-dark.svg';
import weekPlan from '$lib/assets/bearplans-plan-week.svg';
import weekPlanDark from '$lib/assets/bearplans-plan-week-dark.svg';
import planToday from '$lib/assets/bearplans-plan-today.svg';
import planTodayDark from '$lib/assets/bearplans-plan-today-dark.svg';
import track from '$lib/assets/bearplans-track.svg';
import trackDark from '$lib/assets/bearplans-track-dark.svg';
import assistant from '$lib/assets/bearplans-assistant.svg';
import assistantDark from '$lib/assets/bearplans-assistant-dark.svg';
import inbox from '$lib/assets/bearplans-inbox.svg';
import inboxDark from '$lib/assets/bearplans-inbox-dark.svg';
import streak from '$lib/assets/bearplans-streak.svg';
import streakDark from '$lib/assets/bearplans-streak-dark.svg';
import forest from '$lib/assets/bearplans-forest.svg';
import forestDark from '$lib/assets/bearplans-forest-dark.svg';
import teamRefusal from '$lib/assets/infiniteloop-refusal.svg';
import teamRefusalDark from '$lib/assets/infiniteloop-refusal-dark.svg';
import teamGate from '$lib/assets/infiniteloop-gate.svg';
import teamGateDark from '$lib/assets/infiniteloop-gate-dark.svg';
import teamRules from '$lib/assets/infiniteloop-limits.svg';
import teamRulesDark from '$lib/assets/infiniteloop-limits-dark.svg';
import modelNotice from '$lib/assets/infiniteloop-issue.svg';
import modelNoticeDark from '$lib/assets/infiniteloop-issue-dark.svg';
import run from '$lib/assets/bearrok-run.svg';
import auditSheet from '$lib/assets/resume-score-sheet.svg';

// The same screens as pictures, for phones (scripts/phone-pictures.mjs makes them).
const files = import.meta.glob('./assets/phone/*.webp', { eager: true, import: 'default' });
const phone = (name) => files[`./assets/phone/${name}.webp`];
export const posterPhone = phone('nemo-poster');

export const shots = {
	feed: { src: feed, dark: feedDark, phone: phone('bearrok-feed'), phoneDark: phone('bearrok-feed-dark'), w: 1280, h: 720, alt: "BearRok For you feed on a demo account: a poster for a hardware hackathon starting January 16 in San Francisco, with Save, Like, Dislike, Details and Open buttons and a Simulated agents badge", caption: "Feed. The For you reel: one card at a time, with its date, place and why it fits" },
	dashboard: { src: dashboard, dark: dashboardDark, phone: phone('bearrok-dashboard'), phoneDark: phone('bearrok-dashboard-dark'), w: 1280, h: 720, alt: "BearRok dashboard greeting a demo student, with cards for tasks due this week, applications, roadmap and saved items, a week strip and a profile strength ring", caption: "Dashboard. The week, applications, roadmap progress and what the goal still asks for" },
	roadmap: { src: roadmap, dark: roadmapDark, phone: phone('bearrok-roadmap'), phoneDark: phone('bearrok-roadmap-dark'), w: 1280, h: 720, alt: "BearRok Roadmap page for the goal software engineering, showing 36 options in 6 directions and the note that this is a draft by fixed rules", caption: "Roadmap. A draft made by fixed rules when no model is on, and the page says so" },
	discovery: { src: discovery, dark: discoveryDark, phone: phone('bearrok-discovery'), phoneDark: phone('bearrok-discovery-dark'), w: 1280, h: 720, alt: "BearRok Career discovery page with a data engineering guide labeled as a simulated example, not researched", caption: "Discovery. A career guide in four parts, here a sample labeled as simulated" },
	weekPlan: { src: weekPlan, dark: weekPlanDark, phone: phone('bearplans-plan-week'), phoneDark: phone('bearplans-plan-week-dark'), w: 1440, h: 900, alt: "BearPlans, Plan Week for December 7 to 13 with sample data: a column for each day from Monday to Sunday, due dates in sepia italic, finished tasks ticked, and Thursday marked Today", caption: "Plan › Week: every day of the week at a glance" },
	planToday: { src: planToday, dark: planTodayDark, phone: phone('bearplans-plan-today'), phoneDark: phone('bearplans-plan-today-dark'), w: 1440, h: 900, alt: "BearPlans, Plan Today with sample data: events and tasks on plain panels, a Start button on the next task and a card that counts the days focused", caption: "Plan › Today: tasks to start, and a count of focused days" },
	track: { src: track, dark: trackDark, phone: phone('bearplans-track'), phoneDark: phone('bearplans-track-dark'), w: 1440, h: 900, alt: "BearPlans, Track with sample data: a countdown for Questions 5 to 8 about halfway through 50 minutes, an oak sapling inside a blue ring, and Pause and Finish early buttons", caption: "Track: a countdown that grows a tree" },
	assistant: { src: assistant, dark: assistantDark, phone: phone('bearplans-assistant'), phoneDark: phone('bearplans-assistant-dark'), w: 1440, h: 900, alt: "BearPlans Assistant with sample data: a message asks to move one task and finish another, and a card lists both changes with ticks, Cancel and Apply", caption: "Assistant: two changes on one card, and nothing is saved until Apply. This sample reply is scripted, not from the model" },
	inbox: { src: inbox, dark: inboxDark, phone: phone('bearplans-inbox'), phoneDark: phone('bearplans-inbox-dark'), w: 1440, h: 900, alt: "BearPlans Inbox with sample data: a card from Claude Code with three ticked tasks for a new project, and buttons Dismiss and Add 3 tasks", caption: "Inbox: a list sent from Claude waits until you press Add" },
	streak: { src: streak, dark: streakDark, phone: phone('bearplans-streak'), phoneDark: phone('bearplans-streak-dark'), w: 1440, h: 900, alt: "BearPlans streak details with sample data: a ten-day streak with seven day tiles, two of them marked Free pass", caption: "Streak: two quiet days, covered by free passes" },
	forest: { src: forest, dark: forestDark, phone: phone('bearplans-forest'), phoneDark: phone('bearplans-forest-dark'), w: 1440, h: 900, alt: "BearPlans, Stats Forest with sample data: trees from recent focus sessions on a small square of ground", caption: "Stats › Forest: one tree for each focus session" },
	teamRefusal: { src: teamRefusal, dark: teamRefusalDark, phone: phone('infiniteloop-refusal'), phoneDark: phone('infiniteloop-refusal-dark'), w: 690, h: 388, alt: 'InfiniteLoop, Team progress for a sample project: the export task done, the preview task assigned, the download task rejected because it changes files outside its owned paths, and the guide task pending', caption: 'Team progress. A worker changed a file it does not own, so its report is refused' },
	teamGate: { src: teamGate, dark: teamGateDark, phone: phone('infiniteloop-gate'), phoneDark: phone('infiniteloop-gate-dark'), w: 920, h: 640, alt: "InfiniteLoop candidate review for a sample project: status awaiting decision, the verified commit, a passing run of two tests, and buttons to accept the commit or request changes", caption: "Candidate review. One exact commit with its test results, waiting for your decision" },
	teamRules: { src: teamRules, dark: teamRulesDark, phone: phone('infiniteloop-limits'), phoneDark: phone('infiniteloop-limits-dark'), w: 920, h: 640, alt: "InfiniteLoop team settings: a pause switch, quick starts for one or three workers, Agent team and Automatic model routing switched on, and a worker limit of 3", caption: "Team rules. Pause new workers, pick a mode and cap the number of workers" },
	modelNotice: { src: modelNotice, dark: modelNoticeDark, phone: phone('infiniteloop-issue'), phoneDark: phone('infiniteloop-issue-dark'), w: 920, h: 640, alt: "InfiniteLoop pop-up titled A different model is answering, listing the model asked for, the model running and the reason, with Dismiss and Change model buttons", caption: "Model notice. The app says when a different model answers than the one you asked for" },
	run: { src: run, phone: phone('bearrok-run'), w: 1440, h: 725, alt: 'BearRok live view of a finished simulated run: a master agent, four search managers, rows of worker agents, and 14 reviewed postings, 11 kept and 3 left out', caption: 'Agents. One offline demo run: a master, four search managers, their workers and two reviews per posting' },
	auditSheet: { src: auditSheet, phone: phone('resume-score-sheet'), w: 1280, h: 720, alt: "The score sheet printed by the repo's score_audit.py script on its blank template: nine scored areas from keyword alignment to recruiter scan, 100 checks all still marked U (unable to assess), the 0, 1, 2, NA and U scoring anchors, and the script refusing an overall score while unassessed checks remain", caption: 'The score sheet the repo’s script prints before any check is scored' }
};
