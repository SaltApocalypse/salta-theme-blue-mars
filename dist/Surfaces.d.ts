import { type ReactNode, type ComponentProps } from 'react';
export declare function Modal({ title, children, close, wide, clear, }: {
    title: string;
    children: ReactNode;
    close?: () => void;
    wide?: boolean;
    clear?: boolean;
}): import("react").JSX.Element;
export declare function focusWindow(title: string): void;
export declare function WindowFrame({ title, close, children, back, wide, closeLabel, }: {
    title: string;
    close: () => void;
    children: ReactNode;
    back?: boolean;
    wide?: boolean;
    closeLabel?: string;
}): import("react").JSX.Element;
export declare function Panel({ className, ...rest }: ComponentProps<'section'>): import("react").JSX.Element;
export declare function Drawer({ title, close, closeLabel, children, footer, className, }: {
    title: string;
    close: () => void;
    closeLabel?: string;
    children: ReactNode;
    footer?: ReactNode;
    className?: string;
}): import("react").JSX.Element;
export declare function SlideUp({ label, region, children, icon, id, className, }: {
    label: string;
    region: string;
    icon?: ReactNode;
    id?: string;
    className?: string;
    children: ReactNode;
}): import("react").JSX.Element;
export type RailItem<K extends string> = {
    id: K;
    label: string;
    icon: ReactNode;
    content: ReactNode;
};
export type RailSide = 'left' | 'right';
export type RailDock = {
    edge?: RailSide;
    decorated?: boolean;
    autoHide?: boolean;
    openLabel: string;
    closeLabel: string;
};
export declare function TabRail<K extends string>({ label, tabs, active, onChange, heading, footer, side, dock, }: {
    label: string;
    tabs: readonly RailItem<K>[];
    active: K;
    onChange: (value: K) => void;
    heading?: ReactNode;
    footer?: ReactNode;
    side?: RailSide;
    dock?: RailDock;
}): import("react").JSX.Element;
