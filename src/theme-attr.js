// PostCSS step (used by vite.config.js; build only, never sent to the browser) that lets the "Dark Version" switch reach every style.
//
// The site's night styles live in `@media (prefers-color-scheme: dark)` blocks, which only the
// device setting can turn on. For each such block this step:
//   - keeps it, but only while no choice is set: `:root:not([data-theme])`;
//   - adds a copy right after it that applies when the visitor chose the night version,
//     `:root[data-theme="dark"]`, whatever the device says. Other parts of the query, like
//     (prefers-contrast: more), stay on the copy.
// A `prefers-color-scheme: light` block gets the same treatment the other way round.
// The guards sit inside :where(), so no selector gets stronger and the order of the file
// still decides which rule wins, exactly as before.
// No package needed: it only uses the nodes PostCSS hands it.

const SCHEME = /\(\s*prefers-color-scheme\s*:\s*(dark|light)\s*\)/i;

function splitTop(s, sep) {
	const out = [];
	let depth = 0;
	let cur = '';
	for (const ch of s) {
		if (ch === '(' || ch === '[') depth++;
		else if (ch === ')' || ch === ']') depth--;
		if (ch === sep && depth === 0) {
			out.push(cur);
			cur = '';
		} else cur += ch;
	}
	out.push(cur);
	return out;
}

// The media query without its color-scheme part: '' means it always applies.
function strip(query) {
	return query
		.replace(SCHEME, '')
		.replace(/^\s*and\s+/i, '')
		.replace(/\s+and\s*$/i, '')
		.replace(/\s+and\s+and\s+/i, ' and ')
		.trim();
}

// Put the guard on one selector. A selector that starts at the page root (html or :root)
// gets the condition on that same element; any other gets it on an ancestor.
function guard(sel, cond) {
	const s = sel.trim();
	const m = /^(html|:root)(?![\w-])/.exec(s);
	if (m) {
		let i = m[0].length;
		let depth = 0;
		for (; i < s.length; i++) {
			const ch = s[i];
			if (ch === '(' || ch === '[') depth++;
			else if (ch === ')' || ch === ']') depth--;
			// stop at the next part, and before a pseudo-element (::view-transition-new…),
			// which must stay last
			else if (depth === 0 && (/[\s>+~]/.test(ch) || (ch === ':' && s[i + 1] === ':'))) break;
		}
		return s.slice(0, i) + ':where(' + cond + ')' + s.slice(i);
	}
	return ':where(:root' + cond + ') ' + s;
}

function guardRules(node, cond) {
	node.walkRules((rule) => {
		for (let p = rule.parent; p; p = p.parent) if (p.type === 'atrule' && /keyframes$/i.test(p.name)) return;
		rule.selectors = rule.selectors.map((s) => guard(s, cond));
	});
}

export default function themeAttr() {
	return {
		postcssPlugin: 'theme-attr',
		Once(root) {
			const blocks = [];
			root.walkAtRules('media', (at) => {
				if (SCHEME.test(at.params)) blocks.push(at);
			});
			for (const at of blocks) {
				const queries = splitTop(at.params, ',').map((q) => q.trim());
				const looks = queries.map((q) => (SCHEME.exec(q) || [])[1]?.toLowerCase());
				if (looks.some((l) => !l)) {
					throw at.error('theme-attr: a media list that mixes color-scheme and other queries is not handled; split it');
				}
				at.walkAtRules(/keyframes$/i, (k) => {
					throw k.error('theme-attr: keyframes inside a color-scheme block would apply to both looks; move them out');
				});
				for (const look of ['dark', 'light']) {
					const mine = queries.filter((_, i) => looks[i] === look);
					if (!mine.length) continue;
					const rest = mine.map(strip);
					const copy = at.clone();
					guardRules(copy, `[data-theme="${look}"]`);
					if (rest.some((r) => !r)) {
						// always applies once chosen: lift the rules out of the media block
						at.after(copy.nodes.map((n) => n.clone()));
					} else {
						copy.params = rest.join(', ');
						at.after(copy);
					}
				}
				guardRules(at, ':not([data-theme])');
			}
		}
	};
}
themeAttr.postcss = true;
