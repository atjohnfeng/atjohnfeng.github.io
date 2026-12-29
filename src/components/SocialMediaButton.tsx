import { GlassButton } from "./GlassButton";

type SocialMediaPlatform = "linkedin" | "github" | "email";

interface SocialMediaButtonProps {
	platform: SocialMediaPlatform;
	href: string;
}

const platforms: Record<SocialMediaPlatform, { label: string; icon: string }> = {
	linkedin: { label: "LinkedIn", icon: "fab fa-linkedin-in" },
	github: { label: "GitHub", icon: "fab fa-github" },
	email: { label: "Email", icon: "fas fa-envelope" },
};

export function SocialMediaButton({ platform, href }: SocialMediaButtonProps) {
	const { label, icon } = platforms[platform];
	const isExternal = platform !== "email";

	return (
		<GlassButton
			className="social-media-button"
			href={href}
			target={isExternal ? "_blank" : undefined}
			rel={isExternal ? "noopener noreferrer" : undefined}
			aria-label={label}
		>
			<i className={`social-media-button__icon ${icon}`} aria-hidden="true" />
			<span className="social-media-button__label">{label}</span>
		</GlassButton>
	);
}
