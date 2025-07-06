import * as React from "react";
import { cn } from "../../utils/cn";

interface GridContainerProps extends React.HTMLAttributes<HTMLDivElement> {
    maxWidth?: "full" | "sm" | "md" | "lg" | "xl";
    gridClasses?: string;
    gap?: string;
    mt?: string;
    mb?: string;
    padding?: string;
    background?: string;
}

export const GridContainer = React.forwardRef<HTMLDivElement, GridContainerProps>(
    (
        {
            className,
            children,
            maxWidth = "lg",
            gridClasses = "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3",
            gap = "gap-6",
            mt = "mt-8",
            mb = "mb-8",
            padding = "px-4 sm:px-6 lg:px-8",
            background = "bg-background",
            ...props
        },
        ref
    ) => {
        const maxWidthClasses = {
            full: "w-full",
            sm: "max-w-xl",
            md: "max-w-4xl",
            lg: "max-w-6xl",
            xl: "max-w-7xl",
        };

        return (
            <div
                ref={ref}
                className={cn(
                    "mx-auto",
                    padding,
                    mt,
                    mb,
                    background,
                    maxWidthClasses[maxWidth],
                    "rounded-xl",
                    "shadow-card",
                    "border border-border",
                    "p-4",
                    gridClasses,
                    gap,
                    className
                )}
                {...props}
            >
                {children}
            </div>
        );
    }
);

GridContainer.displayName = "GridContainer";

