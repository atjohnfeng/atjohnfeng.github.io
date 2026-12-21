interface SectionHeadingProps {
	eyebrow: string;
	title: string;
}

export function SectionHeading({ eyebrow, title }: SectionHeadingProps) {
	return (
		<div className="mb-8 max-w-2xl">
			<p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-accent">{eyebrow}</p>
			<h2 className="font-display text-3xl tracking-tight sm:text-4xl">{title}</h2>
		</div>
	);
}
