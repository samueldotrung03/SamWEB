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
import newWeek from '$lib/assets/bearplans-new-week.svg';
import newTrack from '$lib/assets/bearplans-new-track.svg';
import newForest from '$lib/assets/bearplans-new-forest.svg';
// Night versions from the prototype's own dark look (Apple HIG: separate light and dark assets).
import newWeekDark from '$lib/assets/bearplans-new-week-dark.svg';
import newTrackDark from '$lib/assets/bearplans-new-track-dark.svg';
import newForestDark from '$lib/assets/bearplans-new-forest-dark.svg';
import auditSheet from '$lib/assets/resume-score-sheet.svg';
import atelierProjects from '$lib/assets/bearplans-atelier-projects-light.svg';

// The same screens as pictures, for phones (scripts/phone-pictures.mjs makes them).
const files = import.meta.glob('./assets/phone/*.webp', { eager: true, import: 'default' });
const phone = (name) => files[`./assets/phone/${name}.webp`];
export const posterPhone = phone('nemo-poster');

export const shots = {
	// BearRok's five real screens, from the app's repository (latest version, Nov 26, 2026).
	feed: { src: feed, phone: phone('bearrok-feed'), w: 1280, h: 720, alt: 'BearRok For you feed showing a research program card for spring 2027, with its January 24 deadline and Save, Like and Open buttons', caption: 'Feed. The For you reel: one card at a time, with its deadline and why it fits' },
	dashboard: { src: dashboard, phone: phone('bearrok-dashboard'), w: 1280, h: 720, alt: 'BearRok dashboard greeting the demo student, with cards for tasks due this week, applications, roadmap progress and saved items', caption: 'Dashboard. Today: the week, due dates, applications and roadmap progress' },
	roadmap: { src: roadmap, phone: phone('bearrok-roadmap'), w: 1280, h: 720, alt: 'BearRok Roadmap page for the career goal software engineering, with options grouped into directions', caption: 'Roadmap. A roadmap toward a career goal, drafted by fixed rules when no model is on' },
	discovery: { src: discovery, phone: phone('bearrok-discovery'), w: 1280, h: 720, alt: 'BearRok Career discovery page with a career goal filled in and an empty guide panel', caption: 'Discovery. Career discovery: type or pick a career to get a guide' },
	agents: { src: agents, phone: phone('bearrok-agents'), w: 1280, h: 720, alt: 'BearRok Agents page asking to connect a model before the agents can run', caption: 'Agents. The agent team, which asks you to connect a model first' },
	// The new BearPlans interface (Dec 15), drawn as vectors from the working prototype with sample data.
	newWeek: { src: newWeek, dark: newWeekDark, phone: phone('bearplans-new-week'), phoneDark: phone('bearplans-new-week-dark'), w: 1440, h: 900, alt: 'The new BearPlans interface, Plan Week for December 7 to 13 with sample data: a column for each day from Monday to Sunday, due dates in sepia italic, finished tasks ticked in lapis, and Thursday marked Today', caption: 'Plan › Week: every day of the week at a glance' },
	newTrack: { src: newTrack, dark: newTrackDark, phone: phone('bearplans-new-track'), phoneDark: phone('bearplans-new-track-dark'), w: 1440, h: 900, alt: 'The new BearPlans interface, Track with sample data: a focus countdown for Problem set 6, questions 1 to 4, at 49:55 left of 50 minutes, with a seedling inside a lapis ring and Pause and Finish early buttons', caption: 'Track: a countdown that grows a tree' },
	newForest: { src: newForest, dark: newForestDark, phone: phone('bearplans-new-forest'), phoneDark: phone('bearplans-new-forest-dark'), w: 1440, h: 900, alt: 'The new BearPlans interface, Stats Forest with sample data: eight trees from this week, six mature and two unfinished, in a soft meadow', caption: 'Stats › Forest: one tree for each focus session' },
	auditSheet: { src: auditSheet, phone: phone('resume-score-sheet'), w: 1280, h: 720, alt: "The score sheet printed by the repo's score_audit.py script on its blank template: nine scored areas from keyword alignment to recruiter scan, 100 checks all still marked U (unable to assess), the 0, 1, 2, NA and U scoring anchors, and the script refusing an overall score while unassessed checks remain", caption: 'The score sheet the repo’s script prints before any check is scored' },
	atelierPlan: { src: atelierPlan, dark: atelierPlanNight, phone: phone('bearplans-atelier-plan-light'), phoneDark: phone('bearplans-atelier-plan-dark'), w: 1440, h: 900, alt: 'The new BearPlans interface, Plan Today with sample data: events and tasks on plain panels, lapis Start buttons and a streak card', caption: 'Plan › Today: tasks to start, and a streak card' },
	atelierPlanNight: { src: atelierPlanNight, phone: phone('bearplans-atelier-plan-dark'), w: 1440, h: 900, alt: 'BearPlans Atelier concept, Plan Today in dark mode: the same panels in warm gray glass, with lighter lapis Start buttons', caption: 'Plan › Today at night' },
	atelierFeedDay: { src: atelierFeedDay, phone: phone('bearplans-atelier-feed-light'), w: 1440, h: 900, alt: 'BearPlans Atelier concept, Feed in light mode: unfinished tasks and tasks to review on plain panels, and a Sync card with a lapis button', caption: 'Feed by day: what is left and what to review' },
	atelierFeedNight: { src: atelierFeedNight, phone: phone('bearplans-atelier-feed-dark'), w: 1440, h: 900, alt: 'BearPlans Atelier concept, Feed in dark mode: warm gray glass panels and a lighter lapis Sync button', caption: 'Feed at night: the same glass in warm gray' },
	atelierProjects: { src: atelierProjects, phone: phone('bearplans-atelier-projects-light'), w: 1440, h: 900, alt: 'BearPlans Atelier concept, Projects: each project on a plain panel with its tasks and progress', caption: 'Projects: each one with its tasks and progress' }
};
