// The filter chips on the all-projects page. The chosen group is kept in the address
// (?filter=agents) and for the visit, so Back from a project returns to the same list.
// Self-contained (no imports, no outside variables): the preview ships it via toString().
export function initFilters() {
	var bar = document.querySelector('[data-filters-bar]');
	if (!bar || bar.dataset.ready === 'on') return null;
	bar.dataset.ready = 'on';
	var chips = Array.prototype.slice.call(bar.querySelectorAll('[data-filter]'));
	var rows = Array.prototype.slice.call(document.querySelectorAll('[data-plist] > li'));
	var shown = document.querySelector('[data-shown]');
	var empty = document.querySelector('[data-plist-empty]');
	function has(row, id) {
		return id === 'all' || (' ' + row.getAttribute('data-filters') + ' ').indexOf(' ' + id + ' ') >= 0;
	}
	// Each chip shows how many projects it holds.
	chips.forEach(function (c) {
		var id = c.getAttribute('data-filter');
		var n = rows.filter(function (r) {
			return has(r, id);
		}).length;
		var count = c.querySelector('[data-count-of]');
		if (count) count.textContent = String(n);
	});
	function apply(id, push) {
		if (!chips.some(function (c) { return c.getAttribute('data-filter') === id; })) id = 'all';
		var n = 0;
		rows.forEach(function (r) {
			var on = has(r, id);
			r.hidden = !on;
			if (on) {
				n++;
				r.classList.add('in');
			}
		});
		chips.forEach(function (c) {
			c.setAttribute('aria-pressed', String(c.getAttribute('data-filter') === id));
		});
		if (shown) shown.textContent = n === 1 ? '1 project shown' : n + ' projects shown';
		if (empty) empty.hidden = n > 0;
		try {
			sessionStorage.setItem('projects-filter', id);
		} catch (e) {}
		if (push) {
			var u = new URL(location.href);
			if (id === 'all') u.searchParams.delete('filter');
			else u.searchParams.set('filter', id);
			history.replaceState(history.state, '', u.pathname + u.search + u.hash);
		}
	}
	function onClick(e) {
		var c = e.target.closest('[data-filter]');
		if (!c) return;
		apply(c.getAttribute('data-filter'), true);
	}
	bar.addEventListener('click', onClick);
	var start = new URL(location.href).searchParams.get('filter');
	if (!start) {
		try {
			start = sessionStorage.getItem('projects-filter');
		} catch (e) {}
	}
	apply(start || 'all', !!start);
	return function () {
		bar.removeEventListener('click', onClick);
		delete bar.dataset.ready;
	};
}

// On a project page: the back link and the swipe lead to the all-projects page,
// with the group that was chosen there still applied.
export function initBackTarget() {
	var back = document.querySelector('[data-back]');
	if (!back) return;
	var id = null;
	try {
		id = sessionStorage.getItem('projects-filter');
	} catch (e) {}
	// Keep the group only when this project is in it; otherwise show them all.
	var inGroups = ' ' + (back.getAttribute('data-in') || '') + ' ';
	if (id && id !== 'all' && inGroups.indexOf(' ' + id + ' ') < 0) id = 'all';
	var href = back.getAttribute('data-back-base') || back.getAttribute('href');
	back.setAttribute('data-back-base', href);
	back.setAttribute('href', id ? href.replace(/(index\.html)?$/, '$1?filter=' + encodeURIComponent(id)) : href);
}
