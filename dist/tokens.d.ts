export declare const tokens: {
    readonly background: "var(--bg)";
    readonly panel: "var(--card)";
    readonly border: "var(--line)";
    readonly accent: "var(--accent)";
    readonly muted: "var(--muted)";
    readonly success: "var(--green)";
    readonly warning: "var(--warning)";
    readonly error: "var(--danger)";
    readonly info: "var(--info)";
    readonly progress: "var(--progress)";
    readonly ice: "var(--ice)";
    readonly fade: "var(--fade)";
    readonly entrance: "var(--surface-in)";
};
export declare const tones: readonly ["info", "progress", "success", "warning", "error"];
export type Tone = (typeof tones)[number];
