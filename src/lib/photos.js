// Real photos from the Nemo hackathon, sent by Samuel (Dec 14, 2026).
// Web copies only: 1600px and 800px wide, WebP with a JPG fallback, no EXIF or GPS data.
// Event photos stay photos; the vector rule is for project screens.
import teamWebp1600 from '$lib/assets/nemo-team-1600.webp';
import teamWebp800 from '$lib/assets/nemo-team-800.webp';
import teamJpg1600 from '$lib/assets/nemo-team-1600.jpg';
import teamJpg800 from '$lib/assets/nemo-team-800.jpg';
import talkWebp1600 from '$lib/assets/nemo-talk-1600.webp';
import talkWebp800 from '$lib/assets/nemo-talk-800.webp';
import talkJpg1600 from '$lib/assets/nemo-talk-1600.jpg';
import talkJpg800 from '$lib/assets/nemo-talk-800.jpg';
// Highlights on My story, sent by Samuel (Dec 15, 2026), same treatment.
import honorsWebp1600 from '$lib/assets/honors-night-1600.webp';
import honorsWebp800 from '$lib/assets/honors-night-800.webp';
import honorsJpg1600 from '$lib/assets/honors-night-1600.jpg';
import honorsJpg800 from '$lib/assets/honors-night-800.jpg';
import rpWebp1600 from '$lib/assets/rp-group-1600.webp';
import rpWebp800 from '$lib/assets/rp-group-800.webp';
import rpJpg1600 from '$lib/assets/rp-group-1600.jpg';
import rpJpg800 from '$lib/assets/rp-group-800.jpg';

export const photos = {
	nemoTeam: {
		webp: `${teamWebp800} 800w, ${teamWebp1600} 1600w`,
		jpg: `${teamJpg800} 800w, ${teamJpg1600} 1600w`,
		src: teamJpg1600,
		w: 1600,
		h: 1067,
		alt: 'Four people smile around a round table with laptops at the hackathon, one giving a thumbs up',
		caption: 'With my teammate Phong Cao at the Durable Intelligence hackathon'
	},
	nemoTalk: {
		webp: `${talkWebp800} 800w, ${talkWebp1600} 1600w`,
		jpg: `${talkJpg800} 800w, ${talkJpg1600} 1600w`,
		src: talkJpg1600,
		w: 1600,
		h: 1067,
		alt: 'Four people stand together and smile at the evening hackathon event',
		caption: 'Learning how to build a product from Buğra Gündüz, CEO of HockeyStack and Bourne'
	},
	honorsNight: {
		webp: `${honorsWebp800} 800w, ${honorsWebp1600} 1600w`,
		jpg: `${honorsJpg800} 800w, ${honorsJpg1600} 1600w`,
		src: honorsJpg1600,
		w: 1600,
		h: 1200,
		alt: 'Samuel holds tulips and gives a thumbs up with college leaders and his family in front of an Orange Coast College backdrop',
		caption: 'Scholarship Honors Night with the California Community Colleges Chancellor, the Orange Coast College President and my family'
	},
	rpGroup: {
		webp: `${rpWebp800} 800w, ${rpWebp1600} 1600w`,
		jpg: `${rpJpg800} 800w, ${rpJpg1600} 1600w`,
		src: rpJpg1600,
		w: 1600,
		h: 1200,
		alt: 'Samuel gives two thumbs up beside the Orange Coast College Data Integration Project poster, with two colleagues',
		caption: 'Presenting at the 2026 Regional RP Group conference with Dean Sheri Sterner and Senior Researcher Alex Buus from the Office of Institutional Effectiveness'
	}
};
