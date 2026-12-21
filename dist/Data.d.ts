import { type ReactNode, type ComponentProps } from 'react';
import type { LucideIcon } from 'lucide-react';
import { type ButtonProps } from './Button';
import type { Tone } from './tokens';
export declare function SectionLabel({ children }: {
    children: ReactNode;
}): import("react").JSX.Element;
export declare function Kbd({ className, ...props }: ComponentProps<'kbd'>): import("react").JSX.Element;
export declare function Progress(props: ComponentProps<'progress'>): import("react").JSX.Element;
export declare function LoadingBar(): import("react").JSX.Element;
export declare function Badge({ tone, children }: {
    tone: Tone;
    children: ReactNode;
}): import("react").JSX.Element;
export declare function Alert({ children }: {
    children: ReactNode;
}): import("react").JSX.Element;
export declare function Toast({ tone, children }: {
    tone: Tone;
    children: ReactNode;
}): import("react").JSX.Element;
export declare function Facts({ className, ...props }: ComponentProps<'dl'>): import("react").JSX.Element;
export declare function Disclosure({ summary, children, ...props }: Omit<ComponentProps<'details'>, 'summary'> & {
    summary: ReactNode;
}): import("react").JSX.Element;
export declare function Choice({ className, ...props }: ButtonProps): import("react").JSX.Element;
export declare function CellGrid({ columns, rows, style, ...props }: ComponentProps<'div'> & {
    columns: number;
    rows: number;
}): import("react").JSX.Element;
export declare function FallbackImage({ children, src, ...props }: Omit<ComponentProps<'img'>, 'onError'> & {
    children?: ReactNode;
}): string | number | bigint | boolean | Iterable<ReactNode> | Promise<string | number | bigint | boolean | import("react").ReactPortal | import("react").ReactElement<unknown, string | import("react").JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | import("react").JSX.Element | null;
export declare function IconMeter({ value, max, label, icon: Icon, }: {
    value: number;
    max: number;
    label: string;
    icon: LucideIcon;
}): import("react").JSX.Element;
export type LogEntry = {
    id: string | number;
    stamp: ReactNode;
    text: ReactNode;
    tone?: Tone;
};
export declare function LogList({ entries, reveal, }: {
    entries: readonly LogEntry[];
    reveal?: 'paused' | 'running';
}): import("react").JSX.Element;
export declare function HintGroup({ children }: {
    children: ReactNode;
}): import("react").JSX.Element;
export declare function Hint({ label, children, ...rest }: ComponentProps<'span'> & {
    label: ReactNode;
}): import("react").JSX.Element;
