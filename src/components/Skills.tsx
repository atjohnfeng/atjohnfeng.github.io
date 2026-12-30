import { skillCategories, type Skill, type SkillCategory } from "../data/portfolio"
import { SectionHeading } from "./SectionHeading"

function SkillItem({ skill }: { skill: Skill }) {
	return (
		<li className="flex items-center gap-[var(--space-sm)]">
			<i className={skill.iconClass} aria-hidden="true" />
			{skill.name}
		</li>
	)
}

function SkillCategoryCard({ category }: { category: SkillCategory }) {
	return (
		<article className="glass glass-standard glass-edge glass-panel rounded-3xl p-[var(--space-lg)] sm:p-[var(--space-xl)]" data-reveal>
			<h3 className="font-display text-xl">{category.name}</h3>
			<ul className="skills-list mt-[var(--space-md)] grid grid-cols-2 gap-[var(--space-sm)] text-sm text-muted [&>li]:grid [&>li]:grid-cols-[1.25rem_1fr] [&>li]:items-center [&>li]:gap-2">
				{category.skills.map((skill) => <SkillItem key={skill.name} skill={skill} />)}
			</ul>
		</article>
	)
}

export function SkillsSection() {
	return (
		<section id="skills" className="section-spacing scroll-mt-44 sm:scroll-mt-20" data-reveal>
			<SectionHeading title="Skills" />
			<div className="grid gap-[var(--space-md)] sm:grid-cols-2" data-reveal-group>
				{skillCategories.map((category) => <SkillCategoryCard key={category.name} category={category} />)}
			</div>
		</section>
	)
}
