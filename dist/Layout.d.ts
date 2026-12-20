import { type ReactNode, type ComponentProps } from 'react';
export declare function Toolbar({ className, ...props }: ComponentProps<'nav'>): import("react").JSX.Element;
export declare function ActionRow({ label, children }: {
    label: string;
    children: ReactNode;
}): import("react").JSX.Element;
export declare function InfoCard({ children, color, label, }: {
    children: ReactNode;
    color?: string;
    label?: string;
}): import("react").JSX.Element;
export type LegendItem = {
    name: string;
    icon: ReactNode;
    color?: string;
    text: ReactNode;
};
export declare function Legend({ label, items, columns, }: {
    label: string;
    items: readonly LegendItem[];
    columns?: number;
}): import("react").JSX.Element;
