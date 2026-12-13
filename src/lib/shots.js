// Product screenshots by key, so content.js can name them and components can show them.
import feed from '$lib/assets/bearrok-feed.svg';
import dashboard from '$lib/assets/bearrok-dashboard.svg';
import roadmap from '$lib/assets/bearrok-roadmap.svg';
import discovery from '$lib/assets/bearrok-discovery.svg';
import agents from '$lib/assets/bearrok-agents.svg';
import atelierPlan from '$lib/assets/bearplans-atelier-plan-light.svg';
import atelierPlanNight from '$lib/assets/bearplans-atelier-plan-dark.svg';
import atelierFeedDay from '$lib/assets/bearplans-atelier-feed-light.svg';
import atelierFeedNight from '$lib/assets/bearplans-atelier-feed-dark.svg';
import atelierTrack from '$lib/assets/bearplans-atelier-track-light.svg';
import plannerToday from '$lib/assets/bearplans-app-today.svg';
import plannerWeek from '$lib/assets/bearplans-app-week.svg';
import plannerTrack from '$lib/assets/bearplans-app-track.svg';
import plannerForest from '$lib/assets/bearplans-app-forest.svg';
import auditSheet from '$lib/assets/resume-score-sheet.svg';
import atelierProjects from '$lib/assets/bearplans-atelier-projects-light.svg';

export const shots = {
	feed: { src: feed, w: 1280, h: 720 },
	dashboard: { src: dashboard, w: 1280, h: 720 },
	roadmap: { src: roadmap, w: 1280, h: 720 },
	discovery: { src: discovery, w: 1280, h: 720 },
	agents: { src: agents, w: 1280, h: 720 },
	plannerToday: { src: plannerToday, w: 1280, h: 720, alt: 'The real BearPlans app running on a laptop with demo data: the Today view for Saturday, December 12 lists two planned tasks with time estimates and Start buttons, above a row of keyboard shortcuts', caption: 'Plan › Today: two tasks to start, with time estimates' },
	plannerWeek: { src: plannerWeek, w: 1280, h: 720, alt: 'The real BearPlans app with demo data: the Week view for Dec 7 to 13 shows weekly completion at 5 of 10 work items, a Monday to Sunday day strip, and Saturday’s two planned tasks with due dates', caption: 'Plan › Week in the real app, with demo data' },
	plannerTrack: { src: plannerTrack, w: 1280, h: 720, alt: 'The real BearPlans app with demo data: Track shows a focus countdown at 24:06 for Review lecture notes, weeks 10 to 14, with Pause and Finish early buttons and a pine seedling at 3% confirmed', caption: 'Track: a 25-minute countdown growing a pine' },
	plannerForest: { src: plannerForest, w: 1280, h: 720, alt: 'The real BearPlans app with demo data: the Stats Forest view shows an isometric plot with four pine trees grown from tracked countdowns, two tall and two smaller', caption: 'Stats › Forest: four trees from real countdowns' },
	auditSheet: { src: auditSheet, w: 1280, h: 720, alt: "The score sheet printed by the repo's score_audit.py script on its blank template: nine scored areas from keyword alignment to recruiter scan, 100 checks all still marked U (unable to assess), the 0, 1, 2, NA and U scoring anchors, and the script refusing an overall score while unassessed checks remain", caption: 'The score sheet the repo’s script prints before any check is scored' },
	atelierPlan: { src: atelierPlan, w: 1440, h: 900, alt: 'BearPlans Atelier concept, Plan Today: events and tasks on plain panels, lapis Start buttons and a streak card', caption: 'Plan › Today: tasks to start, and a streak card' },
	atelierPlanNight: { src: atelierPlanNight, w: 1440, h: 900, alt: 'BearPlans Atelier concept, Plan Today in dark mode: the same panels in warm gray glass, with lighter lapis Start buttons', caption: 'Plan › Today at night' },
	atelierFeedDay: { src: atelierFeedDay, w: 1440, h: 900, alt: 'BearPlans Atelier concept, Feed in light mode: unfinished tasks and tasks to review on plain panels, and a Sync card with a lapis button', caption: 'Feed by day: what is left and what to review' },
	atelierFeedNight: { src: atelierFeedNight, w: 1440, h: 900, alt: 'BearPlans Atelier concept, Feed in dark mode: warm gray glass panels and a lighter lapis Sync button', caption: 'Feed at night: the same glass in warm gray' },
	atelierTrack: { src: atelierTrack, w: 1440, h: 900, alt: 'BearPlans Atelier concept, Track with no session yet: a card that says to pick a task in Today and press Start', caption: 'Track, first use: one card and one action' },
	atelierProjects: { src: atelierProjects, w: 1440, h: 900, alt: 'BearPlans Atelier concept, Projects: each project on a plain panel with its tasks and progress', caption: 'Projects: each one with its tasks and progress' }
};
