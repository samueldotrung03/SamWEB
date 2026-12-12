// Product screenshots by key, so content.js can name them and components can show them.
import feed from '$lib/assets/bearrok-feed.webp';
import dashboard from '$lib/assets/bearrok-dashboard.webp';
import roadmap from '$lib/assets/bearrok-roadmap.webp';
import discovery from '$lib/assets/bearrok-discovery.webp';
import agents from '$lib/assets/bearrok-agents.webp';
import atelierPlan from '$lib/assets/bearplans-atelier-plan-light.webp';
import atelierPlanNight from '$lib/assets/bearplans-atelier-plan-dark.webp';
import atelierFeedDay from '$lib/assets/bearplans-atelier-feed-light.webp';
import atelierFeedNight from '$lib/assets/bearplans-atelier-feed-dark.webp';
import atelierTrack from '$lib/assets/bearplans-atelier-track-light.webp';
import atelierProjects from '$lib/assets/bearplans-atelier-projects-light.webp';

export const shots = {
	feed: { src: feed, w: 1280, h: 720 },
	dashboard: { src: dashboard, w: 1280, h: 720 },
	roadmap: { src: roadmap, w: 1280, h: 720 },
	discovery: { src: discovery, w: 1280, h: 720 },
	agents: { src: agents, w: 1280, h: 720 },
	atelierPlan: { src: atelierPlan, w: 800, h: 500, alt: 'BearPlans Atelier concept, Plan Today: events and tasks on plain panels, lapis Start buttons and a frosted streak card', caption: 'Plan › Today: tasks to start, and a frosted streak card' },
	atelierPlanNight: { src: atelierPlanNight, w: 800, h: 500, alt: 'BearPlans Atelier concept, Plan Today in dark mode: the same panels in warm gray glass, with lighter lapis Start buttons', caption: 'Plan › Today at night' },
	atelierFeedDay: { src: atelierFeedDay, w: 800, h: 500, alt: 'BearPlans Atelier concept, Feed in light mode: unfinished tasks and tasks to review on plain panels, and a frosted Sync card with a lapis button', caption: 'Feed by day: what is left and what to review' },
	atelierFeedNight: { src: atelierFeedNight, w: 800, h: 500, alt: 'BearPlans Atelier concept, Feed in dark mode: warm gray glass panels and a lighter lapis Sync button', caption: 'Feed at night: the same glass in warm gray' },
	atelierTrack: { src: atelierTrack, w: 800, h: 500, alt: 'BearPlans Atelier concept, Track with no session yet: a frosted card that says to pick a task in Today and press Start', caption: 'Track, first use: one card and one action' },
	atelierProjects: { src: atelierProjects, w: 800, h: 500, alt: 'BearPlans Atelier concept, Projects: each project on a plain panel with its tasks and progress', caption: 'Projects: each one with its tasks and progress' }
};
