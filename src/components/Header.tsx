import { useEffect, useState } from "react";
import { useTheme } from "../hooks/useTheme";

const navigationItems = [
	{ id: "experience", label: "Experience" },
	{ id: "projects", label: "Projects" },
	{ id: "skills", label: "Skills" },
	{ id: "contact", label: "Contact" },
] as const;

function ThemeIcon({ theme }: { theme: "light" | "dark" }) {
	return theme === "light"
		? (
			<svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
				<circle cx="12" cy="12" r="4" />
				<path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
			</svg>
		)
		: (
			<svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
				<path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z" />
			</svg>
		);
}

export function Header() {
	const { theme, toggleTheme } = useTheme();
	const nextTheme = theme === "light" ? "dark" : "light";
	const [activeSection, setActiveSection] = useState<string>("top");

	useEffect(() => {
		if (!("IntersectionObserver" in window)) {
			return;
		}

		const sections = navigationItems
			.map(({ id }) => document.getElementById(id))
			.filter((section): section is HTMLElement => section !== null);
		const observer = new IntersectionObserver((entries) => {
			const visibleSections = entries
				.filter((entry) => entry.isIntersecting)
				.sort((first, second) =>
					Math.abs(first.boundingClientRect.top) - Math.abs(second.boundingClientRect.top));
			const currentSection = visibleSections[0]?.target.id;

			if (currentSection) {
				setActiveSection(currentSection);
			}
		}, {
			rootMargin: "-20% 0px -65% 0px",
			threshold: 0,
		});

		sections.forEach((section) => observer.observe(section));
		return () => observer.disconnect();
	}, []);

	return (
		<>
			<a className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-surface focus:px-4 focus:py-3 focus:shadow-lg" href="#main">
				Skip to content
			</a>
			<header className="site-header sticky top-0 z-40 px-3 pt-3 sm:px-5 sm:pt-4">
				<div className="nav-shell mx-auto grid max-w-6xl grid-cols-[1fr_auto] items-center gap-x-3 gap-y-2 rounded-2xl border border-line/80 px-4 py-3 shadow-lg shadow-black/5 backdrop-blur-xl transition-[border-radius,padding] duration-300 sm:grid-cols-[auto_1fr_auto] sm:gap-x-6 sm:rounded-full sm:px-5">
					<a className="font-display text-lg font-semibold tracking-tight text-ink transition-colors hover:text-accent sm:text-xl" href="#top">
						John Feng
					</a>
					<nav aria-label="Main navigation" className="nav-links col-span-2 row-start-2 flex min-w-0 items-center gap-1 overflow-x-auto border-t border-line/70 pt-2 text-sm font-medium sm:col-span-1 sm:row-auto sm:justify-center sm:overflow-visible sm:border-0 sm:pt-0">
						{navigationItems.map(({ id, label }) => {
							const isActive = activeSection === id;
							return (
								<a
									className={`shrink-0 rounded-full px-3 py-2 transition-colors duration-200 hover:bg-surface hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${isActive ? "bg-accent/10 text-accent" : "text-muted"}`}
									href={`#${id}`}
									aria-current={isActive ? "location" : undefined}
									key={id}
									onClick={() => setActiveSection(id)}
								>
									{label}
								</a>
							);
						})}
					</nav>
					<button
						className="col-start-2 row-start-1 inline-flex shrink-0 items-center gap-2 rounded-full border border-line bg-surface/70 px-3 py-2 text-sm font-medium text-muted transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:col-auto sm:row-auto"
						type="button"
						aria-label={`Switch to ${nextTheme} theme`}
						onClick={toggleTheme}
					>
						<ThemeIcon theme={theme} />
						<span>{nextTheme === "light" ? "Light" : "Dark"}</span>
					</button>
				</div>
			</header>
		</>
	);
}
