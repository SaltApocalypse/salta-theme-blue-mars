import { type ReactNode } from 'react';
import { type ButtonProps } from './Button';
import type { Tone } from './tokens';
export declare function ShortcutGrid<K extends string>({ layout, cols, rows, items, onMove, onOpen, allowed, className, }: {
    layout: Record<K, number>;
    cols: number;
    rows: number;
    items: readonly {
        id: K;
        icon: ReactNode;
        label: string;
    }[];
    onMove: (layout: Record<K, number>) => void;
    onOpen: (id: K) => void;
    allowed?: (slot: number) => boolean;
    className?: string;
}): import("react").JSX.Element;
export declare function StatusIcon({ label, tone, children, }: {
    label: string;
    tone: Tone;
    children: ReactNode;
}): import("react").JSX.Element;
export declare function SelectionCard({ selected, children, className, ...props }: Omit<ButtonProps, 'aria-pressed'> & {
    selected: boolean;
}): import("react").JSX.Element;
export declare function ExpandableCard({ image, title, description, extra, expanded, onToggle, children, }: {
    image: ReactNode;
    title: ReactNode;
    description: ReactNode;
    extra?: ReactNode;
    expanded: boolean;
    onToggle: () => void;
    children: ReactNode;
}): import("react").JSX.Element;
export type Segment = {
    title?: string;
    color?: string;
};
export declare function Timeline({ start, end, value, segments, }: {
    start: ReactNode;
    end: ReactNode;
    value: number;
    segments: readonly Segment[];
}): import("react").JSX.Element;
