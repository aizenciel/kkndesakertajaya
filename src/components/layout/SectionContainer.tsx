import React, { ReactNode } from "react";

interface SectionContainerProps {
    children: ReactNode;
    className?: string;
    id?: string;
}

export default function SectionContainer({ children, className = "", id = "" }: SectionContainerProps) {
    return (
        <section id={id} className={`w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${className}`}>
            {children}
        </section>
    );
}
