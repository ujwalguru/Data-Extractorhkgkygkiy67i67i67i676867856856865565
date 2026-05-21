import { Cube, Trash } from "@phosphor-icons/react";
import type { Motion3dPreset, MotionRegion } from "./types";

const PRESET_OPTIONS: { id: Motion3dPreset; label: string; description: string }[] = [
        { id: "center-float",    label: "Float",         description: "Gentle vertical float" },
        { id: "left-parallax",   label: "Parallax ←",    description: "Depth pull to the left" },
        { id: "right-parallax",  label: "Parallax →",    description: "Depth pull to the right" },
        { id: "top-tilt",        label: "Tilt Up",       description: "Tilt perspective from top" },
        { id: "bottom-depth",    label: "Depth",         description: "Depth push from bottom" },
        { id: "dynamic-follow",  label: "Follow",        description: "Cursor follow simulation" },
        { id: "orbit",           label: "Orbit",         description: "Slow orbital rotation" },
        { id: "depth-pulse",     label: "Pulse",         description: "Z-axis depth pulse" },
        { id: "auto-drift",      label: "Drift",         description: "Randomised slow drift" },
];

interface Motion3DPanelProps {
        region: MotionRegion;
        onPresetChange: (id: string, preset: Motion3dPreset) => void;
        onIntensityChange: (id: string, intensity: number) => void;
        onDelete: (id: string) => void;
}

export default function Motion3DPanel({
        region,
        onPresetChange,
        onIntensityChange,
        onDelete,
}: Motion3DPanelProps) {
        const durationSec = ((region.endMs - region.startMs) / 1000).toFixed(1);

        return (
                <div className="flex flex-col gap-4 p-4 bg-editor-surface rounded-lg border border-emerald-800/40 text-sm select-none">
                        <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                        <Cube className="w-4 h-4 text-emerald-400" />
                                        <span className="font-semibold text-emerald-200 text-sm">3D Motion</span>
                                        <span className="text-[11px] text-muted-foreground/60 font-mono">{durationSec}s</span>
                                </div>
                                <button
                                        onClick={() => onDelete(region.id)}
                                        className="flex items-center gap-1 px-2 py-1 rounded text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-colors text-[11px]"
                                >
                                        <Trash className="w-3.5 h-3.5" />
                                        Delete
                                </button>
                        </div>

                        <div>
                                <p className="text-[11px] font-medium text-muted-foreground mb-2 uppercase tracking-wide">
                                        Preset
                                </p>
                                <div className="grid grid-cols-3 gap-1.5">
                                        {PRESET_OPTIONS.map((preset) => {
                                                const isActive = region.preset === preset.id;
                                                return (
                                                        <button
                                                                key={preset.id}
                                                                onClick={() => onPresetChange(region.id, preset.id)}
                                                                title={preset.description}
                                                                className={[
                                                                        "flex flex-col items-center justify-center px-2 py-2 rounded border text-[11px] font-medium transition-all",
                                                                        isActive
                                                                                ? "bg-emerald-900/60 border-emerald-500 text-emerald-200 shadow-[0_0_8px_rgba(74,222,128,0.25)]"
                                                                                : "bg-editor-bg border-border text-muted-foreground hover:border-emerald-700 hover:text-emerald-300",
                                                                ].join(" ")}
                                                        >
                                                                {preset.label}
                                                        </button>
                                                );
                                        })}
                                </div>
                        </div>

                        <div>
                                <div className="flex items-center justify-between mb-1.5">
                                        <span className="text-[11px] font-medium text-muted-foreground uppercase tracking-wide">
                                                Intensity
                                        </span>
                                        <span className="text-[11px] text-emerald-300 font-mono">
                                                {Math.round((region.intensity ?? 0.5) * 100)}%
                                        </span>
                                </div>
                                <input
                                        type="range"
                                        min={0}
                                        max={1}
                                        step={0.01}
                                        value={region.intensity ?? 0.5}
                                        onChange={(e) => onIntensityChange(region.id, parseFloat(e.target.value))}
                                        className="w-full h-1.5 appearance-none rounded-full bg-emerald-950 accent-emerald-400 cursor-pointer"
                                />
                        </div>

                        <div className="text-[11px] text-muted-foreground/50 leading-relaxed border-t border-border pt-3">
                                {PRESET_OPTIONS.find((p) => p.id === region.preset)?.description ?? "Select a preset above"}
                        </div>
                </div>
        );
}
