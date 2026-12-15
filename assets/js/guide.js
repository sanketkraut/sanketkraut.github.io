(function () {
	'use strict';

	var root = document.documentElement;
	var themeKey = 'notes-theme';
	var slug = location.pathname.includes('65-Day') ? 'lead-principal-65' : 'mern-mean-20';
	var bookmarkKey = slug + '-bookmarks';
	var progressKey = slug + '-progress';
	var dayTag = slug.indexOf('lead') === 0 ? 'h2' : 'h1';
	var days = [];
	var completed = readSet(progressKey);
	var bookmarks = readSet(bookmarkKey);

	function readSet(key) {
		try {
			var value = JSON.parse(localStorage.getItem(key) || '[]');
			return new Set(Array.isArray(value) ? value : []);
		} catch (error) {
			return new Set();
		}
	}

	function writeSet(key, set) {
		try { localStorage.setItem(key, JSON.stringify(Array.from(set))); } catch (error) {}
	}

	function savedTheme() {
		try { return localStorage.getItem(themeKey); } catch (error) { return null; }
	}

	function preferredTheme() {
		var saved = savedTheme();
		if (saved === 'light' || saved === 'dark') return saved;
		return window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
	}

	function applyTheme(theme) {
		root.setAttribute('data-theme', theme);
		var meta = document.querySelector('meta[name="theme-color"]');
		if (meta) meta.setAttribute('content', theme === 'light' ? '#f6f8fc' : '#0b1220');
	}

	function themeLabel(button) {
		var dark = root.getAttribute('data-theme') === 'dark';
		button.innerHTML = dark ? '☀ <span>Light</span>' : '☾ <span>Dark</span>';
		button.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
	}

	function createTools() {
		var wrap = document.createElement('div');
		wrap.className = 'guide-tools';
		wrap.innerHTML = '<button class="nav-day-button" id="previous-day" type="button" aria-label="Previous day"><span>← Previous</span><b aria-hidden="true">←</b></button><button class="nav-day-button" id="next-day" type="button" aria-label="Next day"><span>Next →</span><b aria-hidden="true">→</b></button><button class="guide-tool" id="guide-search-button" type="button" aria-label="Search guide" aria-expanded="false" aria-controls="guide-search"><span>Search</span><b aria-hidden="true">⌕</b></button><button class="guide-tool" id="guide-bookmarks-button" type="button" aria-label="View bookmarks" aria-expanded="false" aria-controls="guide-bookmarks"><span>Bookmarks</span><b aria-hidden="true">★</b></button><button class="guide-progress" id="guide-progress" type="button" aria-label="Open table of contents" aria-controls="TOC" aria-live="polite">0/0</button>';
		document.body.appendChild(wrap);

		var theme = document.createElement('button');
		theme.type = 'button';
		theme.className = 'theme-toggle';
		document.body.appendChild(theme);
		themeLabel(theme);
		theme.addEventListener('click', function () {
			var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
			applyTheme(next);
			try { localStorage.setItem(themeKey, next); } catch (error) {}
			themeLabel(theme);
		});

		var search = document.createElement('div');
		search.id = 'guide-search';
		search.className = 'guide-search';
		search.setAttribute('role', 'dialog');
		search.setAttribute('aria-label', 'Search guide');
		search.hidden = true;
		search.innerHTML = '<div class="guide-search-header"><input id="guide-search-input" type="search" placeholder="Search this guide" aria-label="Search guide"><button class="guide-search-close" type="button" aria-label="Close search">×</button></div><ul class="guide-results" id="guide-results"></ul>';
		document.body.appendChild(search);

		var bookmarkPanel = document.createElement('div');
		bookmarkPanel.id = 'guide-bookmarks';
		bookmarkPanel.className = 'guide-bookmarks';
		bookmarkPanel.setAttribute('role', 'dialog');
		bookmarkPanel.setAttribute('aria-label', 'Saved bookmarks');
		bookmarkPanel.hidden = true;
		bookmarkPanel.innerHTML = '<div class="guide-bookmarks-header"><strong>Saved bookmarks</strong><button class="guide-bookmarks-close" type="button" aria-label="Close bookmarks">×</button></div><ul class="guide-bookmarks-list" id="guide-bookmarks-list"></ul>';
		document.body.appendChild(bookmarkPanel);
		var progress = document.getElementById('guide-progress');
		progress.addEventListener('click', function () {
			document.getElementById('TOC').scrollIntoView({ behavior:'smooth', block:'start' });
		});
		return search;
	}

	function setupBookmarks() {
		var button = document.getElementById('guide-bookmarks-button');
		var panel = document.getElementById('guide-bookmarks');
		var list = document.getElementById('guide-bookmarks-list');
		var close = panel.querySelector('.guide-bookmarks-close');

		function render() {
			var saved = Array.from(document.querySelectorAll(dayTag)).filter(function (heading) {
				return bookmarks.has(heading.id);
			});
			if (!saved.length) {
				list.innerHTML = '<li class="guide-empty">No bookmarks saved.</li>';
				return;
			}
			list.innerHTML = saved.map(function (heading) {
				return '<li><button class="guide-bookmark" type="button" data-target="' + heading.id + '">' + escapeHtml(heading.textContent.replace(/(Mark complete|Completed ✓|Bookmark|Saved ★)$/, '').trim()) + '</button></li>';
			}).join('');
		}
		function closePanel(restoreFocus) {
			panel.hidden = true;
			button.setAttribute('aria-expanded', 'false');
			if (restoreFocus !== false) button.focus();
		}
		button.addEventListener('click', function () {
			if (!panel.hidden) {
				closePanel();
				return;
			}
			var searchPanel = document.getElementById('guide-search');
			searchPanel.hidden = true;
			document.getElementById('guide-search-button').setAttribute('aria-expanded', 'false');
			render();
			panel.hidden = false;
			button.setAttribute('aria-expanded', 'true');
			panel.querySelector('.guide-bookmarks-close').focus();
		});
		close.addEventListener('click', closePanel);
		document.addEventListener('keydown', function (event) {
			if (event.key === 'Escape' && !panel.hidden) closePanel();
		});
		document.addEventListener('click', function (event) {
			if (!panel.hidden && !panel.contains(event.target) && !button.contains(event.target)) closePanel(false);
		});
		list.addEventListener('click', function (event) {
			var result = event.target.closest('.guide-bookmark');
			if (!result) return;
			var target = document.getElementById(result.dataset.target);
			closePanel();
			if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
		});
	}

	function escapeHtml(value) {
		var node = document.createElement('span');
		node.textContent = value;
		return node.innerHTML;
	}

	function snippet(text, query) {
		var index = text.toLowerCase().indexOf(query.toLowerCase());
		var start = Math.max(0, index - 45);
		var end = Math.min(text.length, index + query.length + 90);
		var value = (start ? '…' : '') + text.slice(start, end).replace(/\s+/g, ' ') + (end < text.length ? '…' : '');
		var escaped = escapeHtml(value);
		var safeQuery = escapeHtml(query);
		return escaped.replace(new RegExp(safeQuery.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'ig'), '<mark>$&</mark>');
	}

	function setupSearch(search) {
		var button = document.getElementById('guide-search-button');
		var input = document.getElementById('guide-search-input');
		var results = document.getElementById('guide-results');
		var close = search.querySelector('.guide-search-close');
		var bookmarkPanel = document.getElementById('guide-bookmarks');
		var bookmarkButton = document.getElementById('guide-bookmarks-button');
		var items = [];
		var active = -1;

		var currentHeading = null;
		Array.from(document.querySelectorAll('body h1, body h2, body h3, body p, body li, body td, body pre')).forEach(function (element) {
			if (element.matches('h1, h2, h3')) currentHeading = element;
			if (!element.closest('#TOC') && !element.closest('.theme-toggle') && !element.closest('.guide-tools') && element.textContent.trim()) {
				var targetId = element.id || 'guide-search-result-' + items.length;
				while (!element.id && document.getElementById(targetId)) targetId += '-';
				items.push({ element: element, text: element.textContent.replace(/\s+/g, ' ').trim(), heading: currentHeading, targetId: targetId });
			}
		});

		function open() {
			if (!bookmarkPanel.hidden) {
				bookmarkPanel.hidden = true;
				bookmarkButton.setAttribute('aria-expanded', 'false');
			}
			search.hidden = false;
			button.setAttribute('aria-expanded', 'true');
			input.value = '';
			results.innerHTML = '<li class="guide-empty">Search headings, questions and code.</li>';
			input.focus();
		}
		function closeSearch(restoreFocus) {
			search.hidden = true;
			button.setAttribute('aria-expanded', 'false');
			if (restoreFocus !== false) button.focus();
		}
		button.addEventListener('click', function () {
			if (search.hidden) open(); else closeSearch();
		});
		close.addEventListener('click', closeSearch);
		document.addEventListener('keydown', function (event) {
			if (event.key === 'Escape' && !search.hidden) closeSearch();
			if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
				event.preventDefault();
				open();
			}
		});
		document.addEventListener('click', function (event) {
			if (!search.hidden && !search.contains(event.target) && !button.contains(event.target)) closeSearch(false);
		});
		input.addEventListener('input', function () {
			var query = input.value.trim();
			active = -1;
			if (!query) {
				results.innerHTML = '<li class="guide-empty">Type to search this guide.</li>';
				return;
			}
			var matches = items.filter(function (item) {
				return item.text.toLowerCase().includes(query.toLowerCase());
			}).slice(0, 40);
			if (!matches.length) {
				results.innerHTML = '<li class="guide-empty">No matching results.</li>';
				return;
			}
			results.innerHTML = matches.map(function (item) {
				var heading = item.heading;
				var title = heading ? heading.textContent.trim() : 'Guide result';
				var id = item.element.id || item.targetId;
				if (!item.element.id) item.element.id = id;
				return '<li><button class="guide-result" type="button" data-target="' + id + '"><strong>' + escapeHtml(title) + '</strong><span>' + snippet(item.text, query) + '</span></button></li>';
			}).join('');
		});
		results.addEventListener('click', function (event) {
			var result = event.target.closest('.guide-result');
			if (!result) return;
			var target = document.getElementById(result.getAttribute('data-target'));
			closeSearch();
			if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
		});
		input.addEventListener('keydown', function (event) {
			var resultButtons = Array.from(results.querySelectorAll('.guide-result'));
			if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
				event.preventDefault();
				active = event.key === 'ArrowDown' ? Math.min(active + 1, resultButtons.length - 1) : Math.max(active - 1, 0);
				resultButtons.forEach(function (button, index) { button.classList.toggle('is-active', index === active); });
				if (resultButtons[active]) resultButtons[active].scrollIntoView({ block: 'nearest' });
			} else if (event.key === 'Enter' && resultButtons.length) {
				event.preventDefault();
				resultButtons[Math.max(active, 0)].click();
			}
		});
	}

	function setupCodeCopy() {
		var blocks = Array.from(document.querySelectorAll('div.sourceCode'));
		Array.from(document.querySelectorAll('pre')).forEach(function (block) {
			if (!block.closest('div.sourceCode')) blocks.push(block);
		});
		blocks.forEach(function (block) {
			if (block.querySelector(':scope > .copy-code-button')) return;
			var button = document.createElement('button');
			button.type = 'button';
			button.className = 'copy-code-button';
			button.textContent = 'Copy';
			button.setAttribute('aria-label', 'Copy code');
			block.appendChild(button);
			button.addEventListener('click', function () {
				var code = block.querySelector('code') || block;
				var text = code.innerText;
				var done = function (message) {
					button.textContent = message;
					setTimeout(function () { button.textContent = 'Copy'; }, 1600);
				};
				if (navigator.clipboard) {
					navigator.clipboard.writeText(text).then(function () { done('Copied'); }).catch(function () { done('Failed'); });
				} else {
					try {
						var area = document.createElement('textarea');
						area.value = text;
						document.body.appendChild(area);
						area.select();
						document.execCommand('copy');
						area.remove();
						done('Copied');
					} catch (error) {
						done('Failed');
					}
				}
			});
		});
	}

	function setupDays() {
		days = Array.from(document.querySelectorAll(dayTag)).filter(function (heading) {
			return /^day-\d+-/i.test(heading.id || '');
		});
		days.forEach(function (heading, index) {
			var id = heading.id || ('day-' + (index + 1));
			heading.id = id;
			var action = document.createElement('button');
			action.type = 'button';
			action.className = 'day-action';
			action.dataset.dayId = id;
			action.addEventListener('click', function () {
				if (completed.has(id)) completed.delete(id); else completed.add(id);
				writeSet(progressKey, completed);
				action.textContent = completed.has(id) ? 'Completed ✓' : 'Mark complete';
				action.setAttribute('aria-pressed', String(completed.has(id)));
				updateProgress();
			});
			action.textContent = completed.has(id) ? 'Completed ✓' : 'Mark complete';
			action.setAttribute('aria-pressed', String(completed.has(id)));
			heading.appendChild(action);

			var bookmark = document.createElement('button');
			bookmark.type = 'button';
			bookmark.className = 'day-action';
			bookmark.setAttribute('aria-label', (bookmarks.has(id) ? 'Remove bookmark for ' : 'Bookmark ') + heading.textContent.replace(/(Mark complete|Completed ✓|Bookmark|Saved ★)$/, '').trim());
			bookmark.setAttribute('aria-pressed', String(bookmarks.has(id)));
			bookmark.textContent = bookmarks.has(id) ? 'Saved ★' : 'Bookmark';
			bookmark.addEventListener('click', function () {
				if (bookmarks.has(id)) bookmarks.delete(id); else bookmarks.add(id);
				writeSet(bookmarkKey, bookmarks);
				bookmark.textContent = bookmarks.has(id) ? 'Saved ★' : 'Bookmark';
				bookmark.setAttribute('aria-pressed', String(bookmarks.has(id)));
				bookmark.setAttribute('aria-label', (bookmarks.has(id) ? 'Remove bookmark for ' : 'Bookmark ') + heading.textContent.replace(/(Mark complete|Completed ✓|Bookmark|Saved ★)$/, '').trim());
			});
			heading.appendChild(bookmark);
		});
		updateDayNav();
		window.addEventListener('scroll', updateDayNav, { passive:true });
		document.getElementById('previous-day').addEventListener('click', function () {
			var current = currentDayIndex();
			if (current === 0) {
				document.getElementById('TOC').scrollIntoView({ behavior:'smooth', block:'start' });
			} else if (current > 0) {
				days[current - 1].scrollIntoView({ behavior:'smooth', block:'start' });
			}
		});
		document.getElementById('next-day').addEventListener('click', function () {
			var current = currentDayIndex();
			var next = Math.max(current + 1, 0);
			if (next < days.length) days[next].scrollIntoView({ behavior:'smooth', block:'start' });
		});
		updateProgress();
	}

	function currentDayIndex() {
		var line = window.scrollY + Math.min(400, window.innerHeight / 2);
		var found = -1;
		days.forEach(function (heading, index) {
			if (heading.getBoundingClientRect().top + window.scrollY <= line) found = index;
		});
		return found;
	}

	function updateDayNav() {
		var current = currentDayIndex();
		var previous = document.getElementById('previous-day');
		var next = document.getElementById('next-day');
		if (previous) {
			previous.disabled = current < 0;
			var firstDay = current === 0;
			previous.querySelector('span').textContent = firstDay ? '← Plan' : '← Previous';
			previous.querySelector('b').textContent = firstDay ? '☷' : '←';
			previous.setAttribute('aria-label', firstDay ? 'Go to plan overview' : 'Previous day');
		}
		if (next) next.disabled = current >= days.length - 1;
	}

	function updateProgress() {
		var progress = document.getElementById('guide-progress');
		if (progress) {
			var count = days.filter(function (heading) { return completed.has(heading.id); }).length;
			progress.textContent = count + '/' + days.length;
			progress.setAttribute('aria-label', count + ' of ' + days.length + ' days completed. Open table of contents.');
		}
	}

	document.addEventListener('DOMContentLoaded', function () {
		applyTheme(preferredTheme());
		var search = createTools();
		setupSearch(search);
		setupBookmarks();
		setupCodeCopy();
		setupDays();
	});
})();
