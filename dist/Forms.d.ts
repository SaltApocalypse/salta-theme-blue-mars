import { type ReactNode, type ComponentProps } from 'react';
export declare function Input(props: ComponentProps<'input'>): import("react").JSX.Element;
export declare function Select(props: ComponentProps<'select'>): import("react").JSX.Element;
export declare function FileButton({ children, ...props }: Omit<ComponentProps<'input'>, 'type'>): import("react").JSX.Element;
export declare function Field({ label, children }: {
    label: ReactNode;
    children: ReactNode;
}): import("react").JSX.Element;
export type DropdownItem = {
    label: string;
    action?: () => void;
    selected?: boolean;
};
export declare function Dropdown({ label, items, value, }: {
    label: string;
    value?: string;
    items: readonly DropdownItem[];
}): import("react").JSX.Element;
export declare function InlineEdit({ label, value: name, save, compact, maxLength, resetKey, }: {
    label: string;
    value: string;
    save: (value: string) => void;
    compact?: boolean;
    maxLength?: number;
    resetKey?: string | boolean;
}): import("react").JSX.Element;
export declare function Switch({ label, on, set, disabled, labels, }: {
    label: string;
    on: boolean;
    set: (v: boolean) => void;
    disabled?: boolean;
    labels?: [string, string];
}): import("react").JSX.Element;
export declare function Slider({ label, value, min, max, step, disabled, set, }: {
    label: string;
    min?: number;
    max?: number;
    step?: number;
    disabled?: boolean;
    value: number;
    set: (v: number) => void;
}): import("react").JSX.Element;
export declare function CopyField({ value, label, copyLabel, plain, }: {
    value: string;
    label: string;
    copyLabel?: string;
    plain?: boolean;
}): import("react").JSX.Element;
