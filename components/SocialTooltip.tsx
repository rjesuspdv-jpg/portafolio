import React from 'react';
import { cn } from "@/lib/utils";

/**
 * SocialItem type definition
 * @property {string} href - Link to social media profile
 * @property {string} ariaLabel - Accessible label
 * @property {string} tooltip - Text to display on hover
 * @property {string} svgUrl - Path to the icon image
 * @property {string} color - Brand color for filling the circle
 */
export interface SocialItem {
    href: string;
    ariaLabel: string;
    tooltip: string;
    svgUrl: string;
    color: string;
}

export interface SocialTooltipProps extends React.HTMLAttributes<HTMLUListElement> {
    items: SocialItem[];
}

/**
 * SocialTooltip Component
 * A premium-looking social media list with animated fill effects and tooltips.
 */
const SocialTooltip = React.forwardRef<HTMLUListElement, SocialTooltipProps>(
    ({ className, items, ...props }, ref) => {
        // Base styles for the component
        const baseIconStyles =
            "relative flex items-center justify-center w-12 h-12 rounded-full bg-background border border-zinc-200 dark:border-zinc-800 overflow-hidden transition-all duration-300 ease-in-out group-hover:shadow-lg group-hover:border-transparent";

        // Note: If using <img>, CSS text-white transitions won't work on the SVG content.
        // Recommended: Use inline SVGs or a library like lucide-react for full color control.
        const baseSvgStyles =
            "relative z-10 w-6 h-6 text-foreground transition-colors duration-300 ease-in-out group-hover:brightness-0 group-hover:invert";

        const baseFilledStyles =
            "absolute bottom-0 left-0 w-full h-0 transition-all duration-300 ease-in-out group-hover:h-full";

        // Adjusted tooltip to go UP (better for footers)
        const baseTooltipStyles =
            "absolute top-[-40px] left-1/2 -translate-x-1/2 px-3 py-1.5 text-xs text-white whitespace-nowrap rounded-md opacity-0 invisible transition-all duration-300 ease-in-out group-hover:opacity-100 group-hover:visible group-hover:top-[-55px] font-bold tracking-wider shadow-xl";

        return (
            <ul
                ref={ref}
                className={cn("flex items-center justify-center gap-4", className)}
                {...props}
            >
                {items.map((item, index) => (
                    <li key={index} className="relative group">
                        <a
                            href={item.href}
                            aria-label={item.ariaLabel}
                            className={cn(baseIconStyles)}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <div
                                className={cn(baseFilledStyles)}
                                style={{ backgroundColor: item.color }}
                            />
                            <img
                                src={item.svgUrl}
                                alt={item.ariaLabel}
                                className={cn(baseSvgStyles)}
                            />
                        </a>
                        <div
                            className={cn(baseTooltipStyles)}
                            style={{ backgroundColor: item.color }}
                        >
                            <div className="absolute bottom-[-4px] left-1/2 -translate-x-1/2 w-2 h-2 rotate-45" style={{ backgroundColor: item.color }} />
                            {item.tooltip}
                        </div>
                    </li>
                ))}
            </ul>
        );
    }
);

SocialTooltip.displayName = "SocialTooltip";

export { SocialTooltip };
