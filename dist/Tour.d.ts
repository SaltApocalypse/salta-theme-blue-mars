import { type ReactNode } from 'react';
type Side = 'top' | 'bottom' | 'left' | 'right';
export type TourStep = {
    title: string;
    description: ReactNode;
    target?: () => Element | null;
    placement?: Side;
};
export type TourProps = {
    steps: readonly TourStep[];
    label?: string;
    labels?: Partial<Record<'skip' | 'previous' | 'next' | 'finish', string>>;
    onClose: (reason: 'skip' | 'finish') => void;
};
export declare function Tour({ steps, label, labels, onClose }: TourProps): import("react").JSX.Element | null;
export declare function TourHint({ step, label, progress, }: {
    step: TourStep;
    label?: string;
    progress?: {
        current: number;
        total: number;
    };
}): import("react").JSX.Element;
export {};
