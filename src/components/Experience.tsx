import { experience, type DateRange, type ExperienceEntry, type ExperienceIcon, type ExperienceRole } from "../data/portfolio";
import { SectionHeading } from "./SectionHeading";

function CompanyIcon({ icon }: { icon: ExperienceIcon }) {
	switch (icon) {
		case "database":
			return <><ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M4 5v6c0 1.66 3.58 3 8 3s8-1.34 8-3V5M4 11v6c0 1.66 3.58 3 8 3 1.12 0 2.18-.1 3.13-.28M20 11v3" /><path d="m16 18 2 2 4-4" /></>;
		case "network":
			return <><circle cx="12" cy="12" r="2.5" /><circle cx="5" cy="6" r="1.5" /><circle cx="19" cy="6" r="1.5" /><circle cx="5" cy="18" r="1.5" /><circle cx="19" cy="18" r="1.5" /><path d="m10 10-4-3M14 10l4-3m-8 9-4 3m8-3 4 3" /></>;
		case "scales":
			return <path d="M12 4v15M5 8h14M7 8l-3 6h6L7 8Zm10 0-3 6h6l-3-6ZM8 20h8" />;
		case "census":
			return <><rect x="5" y="4" width="14" height="17" rx="2" /><path d="M9 4.5V3h6v1.5M9 10h6m-6 4h6" /><circle cx="12" cy="18" r=".7" fill="currentColor" stroke="none" /></>;
	}
}

function DateLabel({ dates }: { dates: DateRange }) {
	return (
		<p className="glass-chip w-fit rounded-full px-3 py-1.5 text-xs font-semibold text-muted">
			<time dateTime={dates.startDate}>{dates.start}</time>
			{" – "}
			{dates.end && dates.endDate
				? <time dateTime={dates.endDate}>{dates.end}</time>
				: "Present"}
		</p>
	);
}

function RoleDetails({ role, highlightsClassName }: { role: ExperienceRole; highlightsClassName: string }) {
	return (
		<>
			{role.highlights && (
				<ul className={`${highlightsClassName} max-w-4xl list-disc space-y-[var(--space-sm)] pl-5 leading-7 text-muted marker:text-accent`}>
					{role.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
				</ul>
			)}
			{role.description && <p className="mt-6 max-w-4xl leading-7 text-muted">{role.description}</p>}
		</>
	);
}

export function ExperienceCard({ entry }: { entry: ExperienceEntry }) {
	const hasSingleRole = entry.roles.length === 1;
	const singleRole = hasSingleRole ? entry.roles[0] : undefined;

	return (
		<article className="glass-panel experience-card rounded-3xl p-[var(--space-lg)] sm:p-[var(--space-xl)]" data-reveal>
			<div className="flex flex-col gap-[var(--space-md)] sm:flex-row sm:items-center sm:justify-between">
				<div className="flex items-center gap-[var(--space-md)]">
					<span className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-accent/20 bg-accent/10 text-accent" aria-hidden="true">
						<svg className="size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
							<CompanyIcon icon={entry.icon} />
						</svg>
					</span>
					<div>
						<h3 className="font-display text-2xl">{entry.company}</h3>
						{singleRole && <p className="mt-1 font-semibold text-muted">{singleRole.title}</p>}
					</div>
				</div>
				{singleRole && <DateLabel dates={singleRole.dates} />}
			</div>
			{entry.roles.map((role, index) => (
				<div
					className={hasSingleRole ? "mt-[var(--space-lg)]" : index === 0 ? "mt-[var(--space-lg)]" : "mt-[var(--space-lg)] border-t border-line pt-5"}
					key={role.title}
				>
					{!hasSingleRole && (
						<div className="flex flex-col gap-[var(--space-sm)] sm:flex-row sm:items-start sm:justify-between">
							<h4 className="font-semibold text-muted">{role.title}</h4>
							<DateLabel dates={role.dates} />
						</div>
					)}
					<RoleDetails role={role} highlightsClassName={hasSingleRole ? "mt-6" : "mt-4"} />
				</div>
			))}
		</article>
	);
}

export function ExperienceSection() {
	return (
		<section id="experience" className="scroll-mt-44 py-16 sm:scroll-mt-20 sm:py-20" data-reveal>
			<SectionHeading eyebrow="Experience" title="Work built around real-world impact." />
			<div className="experience-flow grid gap-[var(--space-lg)]" data-reveal-group>
				{experience.map((entry) => <ExperienceCard entry={entry} key={entry.company} />)}
			</div>
		</section>
	);
}
