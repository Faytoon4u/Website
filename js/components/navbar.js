/* =======================================================
 * <site-navbar> component
 * Gebruik: <site-navbar></site-navbar>
 * Links pas je hieronder op één plek aan voor alle pagina's.
 * ======================================================= */
(function () {
	'use strict';

	var NAV_LINKS = [
		{ label: 'Home', href: 'index.html' },
		{ label: 'Projects', href: 'projects.html' },
		// { label: 'Education', href: 'Education.html' },
		{ label: 'Contact', href: 'index.html#colorlib-contact' }
	];

	function currentPage() {
		var file = window.location.pathname.split('/').pop();
		return (file || 'index.html').toLowerCase();
	}

	class SiteNavbar extends HTMLElement {
		connectedCallback() {
			if (this._rendered) return;
			this._rendered = true;

			var page = currentPage();
			var onHome = page === 'index.html';

			var links = NAV_LINKS.map(function (link) {
				var href = link.href;
				// Op de homepage direct naar de sectie scrollen
				if (onHome && href.indexOf('index.html#') === 0) {
					href = href.replace('index.html', '');
				}
				var isCurrent = href.toLowerCase() === page;
				return '<a href="' + href + '"' + (isCurrent ? ' aria-current="page"' : '') + '>' + link.label + '</a>';
			}).join('');

			this.innerHTML =
				'<header class="header">' +
					'<a class="name" href="index.html">Fay Toonders</a>' +
					'<button class="nav-toggle" type="button" aria-label="Menu openen" aria-expanded="false" aria-controls="site-nav">' +
						'<span></span><span></span><span></span>' +
					'</button>' +
					'<nav class="buttons" id="site-nav">' + links + '</nav>' +
				'</header>';

			var header = this.querySelector('.header');
			var toggle = this.querySelector('.nav-toggle');

			function setOpen(open) {
				header.classList.toggle('nav-open', open);
				toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
				toggle.setAttribute('aria-label', open ? 'Menu sluiten' : 'Menu openen');
			}

			toggle.addEventListener('click', function () {
				setOpen(!header.classList.contains('nav-open'));
			});

			// Sluiten na klik op een link, met Escape, of bij terug naar desktop
			this.querySelectorAll('.buttons a').forEach(function (a) {
				a.addEventListener('click', function () { setOpen(false); });
			});
			document.addEventListener('keydown', function (e) {
				if (e.key === 'Escape') setOpen(false);
			});
			window.addEventListener('resize', function () {
				if (window.innerWidth > 767) setOpen(false);
			});
		}
	}

	if (!customElements.get('site-navbar')) {
		customElements.define('site-navbar', SiteNavbar);
	}
})();
