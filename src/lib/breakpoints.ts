import { browser } from '$app/env';

function readBreakpoint(name: string, fallback: number): number {
    if (!browser) return fallback;
    const raw = getComputedStyle(document.documentElement).getPropertyValue(`--breakpoint-${name}`);
    return parseFloat(raw) || fallback;
}

export const sidePanelMinWidth = () => readBreakpoint('md', 768);

export const desktopMinWidth = () => readBreakpoint('2xl', 1800);
