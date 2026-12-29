import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";

type GlassButtonProps =
	| ({ href: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href">)
	| ({ href?: never } & ButtonHTMLAttributes<HTMLButtonElement>);

const buttonClassName = "glass glass-subtle glass-button inline-flex items-center justify-center gap-2 rounded-button px-5 py-3 text-sm font-semibold transition-[border-color,box-shadow,color] duration-200 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export function GlassButton(props: GlassButtonProps) {
	if (typeof props.href === "string") {
		const { href, className = "", ...anchorProps } = props;
		return <a className={`${buttonClassName} ${className}`} href={href} {...anchorProps} />;
	}

	const { className = "", type = "button", ...buttonProps } = props;
	return <button className={`${buttonClassName} ${className}`} type={type} {...buttonProps} />;
}
