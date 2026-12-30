import { projects, type Project } from "../data/portfolio"
import { SectionHeading } from "./SectionHeading"

export function ProjectCard({ project }: { project: Project }) {
	return (
		<article className="glass glass-standard glass-edge glass-panel overflow-hidden rounded-2xl" data-reveal>
			<img className="aspect-[16/10] w-full object-cover" src={project.image} alt={project.imageAlt} loading="lazy" decoding="async" />
			<div className="p-[var(--space-md)]">
				<h3 className="font-display text-xl">{project.name}</h3>
				<p className="mt-3 text-sm leading-6 text-muted">{project.description}</p>
				<p className="mt-4 text-xs leading-5 text-muted">{project.technologies}</p>
				<a className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline" href={project.sourceUrl} target="_blank" rel="noopener noreferrer">
					View source <span aria-hidden="true">↗</span>
				</a>
			</div>
		</article>
	)
}

function InProgressProject() {
	return (
		<article className="glass glass-standard glass-edge glass-panel mb-5 flex flex-col gap-[var(--space-md)] rounded-3xl p-[var(--space-lg)] sm:flex-row sm:items-center sm:justify-between sm:p-[var(--space-xl)]" data-reveal>
			<div className="flex items-start gap-[var(--space-md)]">
				<span className="glass glass-subtle glass-edge glass-chip mt-1 flex size-11 shrink-0 items-center justify-center rounded-full text-accent" aria-hidden="true">
					<i className="fas fa-flask" />
				</span>
				<div>
					<p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">In progress</p>
					<h3 className="mt-1 font-display text-2xl">Something is brewing…</h3>
					<p className="mt-2 text-sm leading-6 text-muted">I’m working on something new and will share it here when it’s ready.</p>
				</div>
			</div>
			<span className="glass glass-subtle glass-edge glass-chip w-fit rounded-full px-3 py-1 text-xs font-semibold text-muted">Coming soon</span>
		</article>
	)
}

export function ProjectsSection() {
	return (
		<section id="projects" className="section-spacing scroll-mt-44 sm:scroll-mt-20" data-reveal>
			<SectionHeading title="Projects" />
			<InProgressProject />
			<details className="glass glass-standard glass-edge glass-panel group overflow-hidden rounded-3xl">
				<summary className="flex cursor-pointer list-none items-center justify-between gap-5 p-[var(--space-lg)] sm:p-[var(--space-xl)] [&::-webkit-details-marker]:hidden">
					<span>
						<span className="block text-xs font-bold uppercase tracking-[0.18em] text-accent">Historical archive</span>
						<span className="mt-2 block font-display text-2xl text-ink">Earlier projects</span>
						<span className="mt-2 block text-sm text-muted">Projects from my coding bootcamp, where I was learning and experimenting with web development.</span>
					</span>
					<span className="flex size-10 shrink-0 items-center justify-center text-lg text-ink" aria-hidden="true">
						<span className="transition-transform group-open:rotate-45">+</span>
					</span>
				</summary>
				<div className="glass glass-subtle glass-edge glass-inset grid gap-[var(--space-md)] p-[var(--space-md)] sm:grid-cols-2 sm:p-[var(--space-xl)] lg:grid-cols-3" data-reveal-group>
					{projects.map((project) => <ProjectCard key={project.name} project={project} />)}
				</div>
			</details>
		</section>
	)
}
