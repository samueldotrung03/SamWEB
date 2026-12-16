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
import newWeek from '$lib/assets/bearplans-new-week.svg';
import newTrack from '$lib/assets/bearplans-new-track.svg';
import newForest from '$lib/assets/bearplans-new-forest.svg';
// Night versions from the prototype's own dark look (Apple HIG: separate light and dark assets).
import newWeekDark from '$lib/assets/bearplans-new-week-dark.svg';
import newTrackDark from '$lib/assets/bearplans-new-track-dark.svg';
import newForestDark from '$lib/assets/bearplans-new-forest-dark.svg';
import auditSheet from '$lib/assets/resume-score-sheet.svg';
import atelierProjects from '$lib/assets/bearplans-atelier-projects-light.svg';

export const shots = {
	feed: { src: feed, w: 1280, h: 720 },
	dashboard: { src: dashboard, w: 1280, h: 720 },
	roadmap: { src: roadmap, w: 1280, h: 720 },
	discovery: { src: discovery, w: 1280, h: 720 },
	agents: { src: agents, w: 1280, h: 720 },
	// The new BearPlans interface (Dec 15), drawn as vectors from the working prototype with sample data.
	newWeek: { src: newWeek, dark: newWeekDark, w: 1440, h: 900, alt: 'The new BearPlans interface, Plan Week for December 7 to 13 with sample data: a column for each day from Monday to Sunday, due dates in sepia italic, finished tasks ticked in lapis, and Thursday marked Today', caption: 'Plan › Week: every day of the week at a glance' },
	newTrack: { src: newTrack, dark: newTrackDark, w: 1440, h: 900, alt: 'The new BearPlans interface, Track with sample data: a focus countdown for Problem set 6, questions 1 to 4, at 49:55 left of 50 minutes, with a seedling inside a lapis ring and Pause and Finish early buttons', caption: 'Track: a countdown that grows a tree' },
	newForest: { src: newForest, dark: newForestDark, w: 1440, h: 900, alt: 'The new BearPlans interface, Stats Forest with sample data: eight trees from this week, six mature and two unfinished, in a soft meadow', caption: 'Stats › Forest: one tree for each focus session' },
	auditSheet: { src: auditSheet, w: 1280, h: 720, alt: "The score sheet printed by the repo's score_audit.py script on its blank template: nine scored areas from keyword alignment to recruiter scan, 100 checks all still marked U (unable to assess), the 0, 1, 2, NA and U scoring anchors, and the script refusing an overall score while unassessed checks remain", caption: 'The score sheet the repo’s script prints before any check is scored' },
	atelierPlan: { src: atelierPlan, dark: atelierPlanNight, w: 1440, h: 900, alt: 'The new BearPlans interface, Plan Today with sample data: events and tasks on plain panels, lapis Start buttons and a streak card', caption: 'Plan › Today: tasks to start, and a streak card' },
	atelierPlanNight: { src: atelierPlanNight, w: 1440, h: 900, alt: 'BearPlans Atelier concept, Plan Today in dark mode: the same panels in warm gray glass, with lighter lapis Start buttons', caption: 'Plan › Today at night' },
	atelierFeedDay: { src: atelierFeedDay, w: 1440, h: 900, alt: 'BearPlans Atelier concept, Feed in light mode: unfinished tasks and tasks to review on plain panels, and a Sync card with a lapis button', caption: 'Feed by day: what is left and what to review' },
	atelierFeedNight: { src: atelierFeedNight, w: 1440, h: 900, alt: 'BearPlans Atelier concept, Feed in dark mode: warm gray glass panels and a lighter lapis Sync button', caption: 'Feed at night: the same glass in warm gray' },
	atelierTrack: { src: atelierTrack, w: 1440, h: 900, alt: 'BearPlans Atelier concept, Track with no session yet: a card that says to pick a task in Today and press Start', caption: 'Track, first use: one card and one action' },
	atelierProjects: { src: atelierProjects, w: 1440, h: 900, alt: 'BearPlans Atelier concept, Projects: each project on a plain panel with its tasks and progress', caption: 'Projects: each one with its tasks and progress' }
};
