const base =
    "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50";

export const btnPrimary = `${base} bg-primary text-primary-foreground hover:bg-primary/90`;
export const btnOutline = `${base} border border-border bg-card text-foreground hover:bg-accent`;
export const btnInk = `${base} bg-ink text-white hover:bg-ink/90`;
export const btnLight = `${base} bg-white text-ink hover:bg-white/90`;
export const inputClass = "h-10 rounded-xl border border-border bg-card px-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20";
export const textareaClass = "min-h-28 w-full rounded-xl border border-border bg-card px-3 py-2 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20";
export const btnDanger = `${base} bg-destructive text-white hover:bg-destructive/90`;