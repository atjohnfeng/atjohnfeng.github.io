import { useEffect } from "react";

export function useScrollReveal() {
	useEffect(() => {
		if (!("IntersectionObserver" in window)
			|| window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
			return;
		}

		const targets = document.querySelectorAll<HTMLElement>("[data-reveal]");
		if (targets.length === 0) {
			return;
		}

		document.querySelectorAll<HTMLElement>("[data-reveal-group]").forEach((group) => {
			Array.from(group.children).forEach((child, index) => {
				if (child instanceof HTMLElement && child.matches("[data-reveal]")) {
					child.style.setProperty("--reveal-delay", `${index * 120}ms`);
				}
			});
		});

		document.documentElement.classList.add("motion-ready");

		const observer = new IntersectionObserver((entries) => {
			entries.forEach((entry) => {
				if (entry.isIntersecting) {
					entry.target.classList.add("is-visible");
					observer.unobserve(entry.target);
				}
			});
		}, {
			rootMargin: "0px 0px -8% 0px",
			threshold: 0.12,
		});

		targets.forEach((target) => observer.observe(target));

		return () => {
			observer.disconnect();
			document.documentElement.classList.remove("motion-ready");
		};
	}, []);
}
