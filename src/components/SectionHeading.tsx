interface SectionHeadingProps {
	title: string;
}

export function SectionHeading({ title }: SectionHeadingProps) {
	return (
		<div className="mb-8 max-w-2xl">
			<h2 className="font-display text-3xl tracking-tight text-ink sm:text-4xl">{title}</h2>
		</div>
	);
}
