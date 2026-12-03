export const prerender = true;
export const trailingSlash = 'always';

// The single-file preview ships plain HTML plus a tiny script (see +page.svelte),
// so it works wherever it is hosted. The real site hydrates normally.
export const csr = !__STATIC_PREVIEW__;
