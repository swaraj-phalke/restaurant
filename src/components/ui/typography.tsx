import { cn } from "@/lib/utils";
import React from "react";

interface TypographyProps extends React.HTMLAttributes<HTMLElement> {
    children: React.ReactNode;
}

export function Heading1({ children, className, ...props }: TypographyProps) {
    return (
        <h1
            className={cn(
                "scroll-m-20 font-serif text-5xl font-extrabold tracking-tight lg:text-7xl text-white",
                className
            )}
            {...props}
        >
            {children}
        </h1>
    );
}

export function Heading2({ children, className, ...props }: TypographyProps) {
    return (
        <h2
            className={cn(
                "scroll-m-20 pb-2 font-serif text-3xl font-semibold tracking-wide first:mt-0 lg:text-5xl text-primary",
                className
            )}
            {...props}
        >
            {children}
        </h2>
    );
}

export function Paragraph({ children, className, ...props }: TypographyProps) {
    return (
        <p
            className={cn(
                "leading-7 text-white/70 font-sans [text-wrap:balance]",
                className
            )}
            {...props}
        >
            {children}
        </p>
    );
}

export function Caption({ children, className, ...props }: TypographyProps) {
    return (
        <span
            className={cn(
                "text-sm font-medium text-primary uppercase tracking-widest",
                className
            )}
            {...props}
        >
            {children}
        </span>
    );
}
