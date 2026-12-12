import { error } from '@sveltejs/kit';
import { projects } from '$lib/content.js';

// One page per project, written out at build time.
export const entries = () => projects.map((p) => ({ slug: p.slug }));

export function load({ params }) {
	if (!projects.some((p) => p.slug === params.slug)) error(404, 'No such project');
	return { slug: params.slug };
}
