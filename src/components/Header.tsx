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

		const sections = ["top", ...navigationItems.map(({ id }) => id)]
			.map((id) => document.getElementById(id))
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
			<a className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-surface focus:px-[var(--space-md)] focus:py-3 focus:shadow-lg" href="#main">
				Skip to content
			</a>
			<header className="site-header sticky top-0 z-40 px-3 pt-3 sm:px-5 sm:pt-4">
				<div className="glass-panel glass-nav mx-auto grid max-w-6xl grid-cols-[1fr_auto] items-center gap-x-3 gap-y-[var(--space-sm)] rounded-2xl px-[var(--space-md)] py-3 transition-[border-radius,padding] duration-300 sm:grid-cols-[auto_1fr_auto] sm:gap-x-[var(--space-lg)] sm:rounded-full sm:px-5">
					<a className="font-display text-lg font-semibold tracking-tight text-ink transition-colors hover:text-accent sm:text-xl" href="#top" onClick={() => setActiveSection("top")}>
						John Feng
					</a>
					<nav aria-label="Main navigation" className="nav-links col-span-2 row-start-2 flex min-w-0 items-center gap-0 overflow-x-auto border-t border-line/70 pt-2 text-sm font-medium sm:col-span-1 sm:row-auto sm:gap-1 sm:justify-center sm:overflow-visible sm:border-0 sm:pt-0 sm:text-base">
						{navigationItems.map(({ id, label }) => {
							const isActive = activeSection === id;
							return (
								<a
									className={`shrink-0 rounded-full px-1 py-2.5 transition-colors duration-200 hover:bg-surface hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:px-3.5 ${isActive ? "bg-accent/10 text-accent" : "text-muted"}`}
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
						className="glass-chip col-start-2 row-start-1 inline-flex shrink-0 items-center gap-[var(--space-sm)] rounded-full px-3 py-[var(--space-sm)] text-sm font-medium text-muted transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:col-auto sm:row-auto"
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
