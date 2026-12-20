import { type ComponentProps, type ReactNode } from 'react';
export declare const variants: readonly ["default", "primary", "secondary", "danger", "ghost", "outline", "success"];
export type ButtonVariant = (typeof variants)[number];
export type ButtonProps = ComponentProps<'button'> & {
    variant?: ButtonVariant;
    size?: 'sm' | 'md' | 'lg';
    loading?: boolean;
    block?: boolean;
    confirming?: boolean;
};
export declare function Button({ variant, size, loading, block, confirming, className, disabled, children, type, ...rest }: ButtonProps): import("react").JSX.Element;
export declare function Tooltip({ id, children }: {
    id: string;
    children: ReactNode;
}): import("react").JSX.Element;
export declare function ToolButton({ label, tip, pressed, onClick, children, disabled, }: {
    disabled?: boolean;
    label: string;
    tip?: string;
    pressed?: boolean;
    onClick: () => void;
    children: ReactNode;
}): import("react").JSX.Element;
