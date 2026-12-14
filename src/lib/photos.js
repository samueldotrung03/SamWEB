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
	}
};
