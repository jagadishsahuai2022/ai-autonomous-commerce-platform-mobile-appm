import { useCallback, useState } from 'react';
import { useUiStore } from '@/store/useUiStore';
import type { AiEventLevel } from '@/store/useAiActivityStore';

export interface HudController {
    expanded: boolean;
    toggle: () => void;
    expand: () => void;
    collapse: () => void;
    levels: AiEventLevel[];
    setLevels: (l: AiEventLevel[]) => void;
    cycleLevels: () => void;
}

const LEVEL_PRESETS: AiEventLevel[][] = [
    ['info', 'match', 'warn', 'success'], // ALL
    ['match', 'warn', 'success'],         // MATCH+
    ['warn'],                              // WARN only
];

/**
 * Controls expand/collapse + level filter for the HUD drawer.
 * `expanded` is persisted via useUiStore so the choice survives navigation.
 */
export function useHudController(): HudController {
    const expanded = useUiStore((s) => s.hudExpanded);
    const setExpanded = useUiStore((s) => s.setHudExpanded);
    const [presetIdx, setPresetIdx] = useState(0);

    const toggle = useCallback(() => setExpanded(!expanded), [expanded, setExpanded]);
    const expand = useCallback(() => setExpanded(true), [setExpanded]);
    const collapse = useCallback(() => setExpanded(false), [setExpanded]);
    const cycleLevels = useCallback(() => setPresetIdx((i) => (i + 1) % LEVEL_PRESETS.length), []);
    const setLevels = useCallback((l: AiEventLevel[]) => {
        const idx = LEVEL_PRESETS.findIndex((p) => p.length === l.length && p.every((x) => l.includes(x)));
        setPresetIdx(idx === -1 ? 0 : idx);
    }, []);

    return {
        expanded,
        toggle,
        expand,
        collapse,
        levels: LEVEL_PRESETS[presetIdx]!,
        setLevels,
        cycleLevels,
    };
}
