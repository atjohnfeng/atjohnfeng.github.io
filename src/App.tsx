import { ContactSection } from "./components/Contact";
import { ExperienceSection } from "./components/Experience";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { ProjectsSection } from "./components/Projects";
import { SkillsSection } from "./components/Skills";
import { useScrollReveal } from "./hooks/useScrollReveal";

export function App() {
	useScrollReveal();

	return (
		<>
			<Header />
			<main id="main">
				<div className="mx-auto max-w-6xl px-5 sm:px-[var(--space-xl)]">
					<Hero />
					<ExperienceSection />
					<ProjectsSection />
					<SkillsSection />
					<ContactSection />
				</div>
			</main>
			<Footer />
		</>
	);
}
