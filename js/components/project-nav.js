/* =======================================================
 * <project-nav> component
 * Gebruik: <project-nav></project-nav>
 * Toont automatisch "← Alle projecten", vorig en volgend project.
 * ======================================================= */
(function () {
	'use strict';

	var PROJECTS = [
		{ href: 'Project_PrikkelPost.html', title: 'Prikkel Post' },
		{ href: 'Project_Classified.html', title: 'Project Classified' },
		{ href: 'FirstUnreal.Html', title: 'Deer Shooter' },
		{ href: 'Project_BehindTheSystem.html', title: 'Behind the System' },
		{ href: 'Project_Rijks.html', title: 'Rijksmuseum Game' },
		{ href: 'Project_Vr_Cooking.html', title: 'VR Cooking' },
		{ href: 'Project_Blender.html', title: 'Blender Island' },
		{ href: 'Project_Rabbit.html', title: 'Rabbit Adventure' },
		{ href: 'Project_Frogger.html', title: 'Frogger' },
		{ href: 'Project_Caveman.html', title: 'Pillo Play' }
	];

	function currentPage() {
		var file = window.location.pathname.split('/').pop();
		return (file || '').toLowerCase();
	}

	class ProjectNav extends HTMLElement {
		connectedCallback() {
			this._render();
			this._onLangChange = this._render.bind(this);
			window.addEventListener('site-language-change', this._onLangChange);
		}

		disconnectedCallback() {
			if (this._onLangChange) {
				window.removeEventListener('site-language-change', this._onLangChange);
			}
		}

		_render() {
			var page = currentPage();
			var idx = -1;
			for (var i = 0; i < PROJECTS.length; i++) {
				if (PROJECTS[i].href.toLowerCase() === page) {
					idx = i;
					break;
				}
			}

			var isDutch = window.siteLanguage === 'nl';
			var allLabel = isDutch ? 'Alle projecten' : 'All projects';
			var prevLabel = isDutch ? 'Vorig project' : 'Previous project';
			var nextLabel = isDutch ? 'Volgend project' : 'Next project';

			var prev = idx !== -1 ? PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length] : null;
			var next = idx !== -1 ? PROJECTS[(idx + 1) % PROJECTS.length] : null;

			var html =
				'<nav class="project-nav container" aria-label="' + (isDutch ? 'Projectnavigatie' : 'Project navigation') + '">' +
					'<a class="project-nav-btn project-nav-all" href="projects.html">&larr; ' + allLabel + '</a>' +
					'<div class="project-nav-siblings">';

			if (prev) {
				html +=
					'<a class="project-nav-btn project-nav-prev" href="' + prev.href + '">' +
						'<span class="project-nav-meta">&larr; ' + prevLabel + '</span>' +
						'<span class="project-nav-title">' + prev.title + '</span>' +
					'</a>';
			}

			if (next) {
				html +=
					'<a class="project-nav-btn project-nav-next" href="' + next.href + '">' +
						'<span class="project-nav-meta">' + nextLabel + ' &rarr;</span>' +
						'<span class="project-nav-title">' + next.title + '</span>' +
					'</a>';
			}

			html += '</div></nav>';
			this.innerHTML = html;
		}
	}

	if (!customElements.get('project-nav')) {
		customElements.define('project-nav', ProjectNav);
	}
})();
