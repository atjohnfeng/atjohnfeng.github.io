(function() {
	var themeToggle = document.getElementById('theme-toggle');
	var themeColor = document.querySelector('meta[name="theme-color"]');

	if (themeToggle) {
		var themeLabel = themeToggle.querySelector('[data-theme-label]');
		var sunIcon = themeToggle.querySelector('[data-theme-icon="sun"]');
		var moonIcon = themeToggle.querySelector('[data-theme-icon="moon"]');

		function updateTheme(theme) {
			var isLight = theme === 'light';
			document.documentElement.dataset.theme = theme;
			themeToggle.setAttribute('aria-label', 'Switch to ' + (isLight ? 'dark' : 'light') + ' theme');
			themeLabel.textContent = isLight ? 'Dark' : 'Light';
			sunIcon.hidden = isLight;
			moonIcon.hidden = !isLight;
			themeColor.content = isLight ? '#f5f7fb' : '#0b1322';
		}

		updateTheme(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');

		themeToggle.addEventListener('click', function() {
			var theme = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
			updateTheme(theme);

			try {
				localStorage.setItem('theme', theme);
			} catch (error) {
				console.warn('Unable to save the theme preference.', error);
			}
		});
	}

	var targets = document.querySelectorAll('[data-reveal]');

	if (!targets.length
	|| !('IntersectionObserver' in window)
	|| window.matchMedia('(prefers-reduced-motion: reduce)').matches)
		return;

	document.querySelectorAll('[data-reveal-group]').forEach(function(group) {
		Array.prototype.forEach.call(group.children, function(child, index) {
			if (child.matches('[data-reveal]'))
				child.style.setProperty('--reveal-delay', (index * 120) + 'ms');
		});
	});

	document.documentElement.classList.add('motion-ready');

	var observer = new IntersectionObserver(function(entries) {
		entries.forEach(function(entry) {
			if (entry.isIntersecting) {
				entry.target.classList.add('is-visible');
				observer.unobserve(entry.target);
			}
		});
	}, {
		rootMargin: '0px 0px -8% 0px',
		threshold: 0.12
	});

	targets.forEach(function(target) {
		observer.observe(target);
	});
})();
