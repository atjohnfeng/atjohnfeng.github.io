(function() {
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
