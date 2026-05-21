import type { Span } from "dnd-timeline";
import { useCallback, useMemo } from "react";
import type { MotionRegion } from "../../../types";

interface UseTimelineMotionActionsParams {
        timeline: {
                videoDuration: number;
                totalMs: number;
                currentTimeMs: number;
        };
        regions: {
                motion: MotionRegion[];
                clip: { startMs: number; endMs: number }[];
        };
        onMotionAdded: (span: Span) => void;
}

export function useTimelineMotionActions({
        timeline,
        regions,
        onMotionAdded,
}: UseTimelineMotionActionsParams) {
        const { videoDuration, totalMs, currentTimeMs } = timeline;
        const { motion: motionRegions, clip: clipRegions } = regions;
        const defaultRegionDurationMs = useMemo(() => Math.min(2000, totalMs), [totalMs]);

        const canPlaceMotionAtMs = useCallback(
                (startMs: number) => {
                        if (!videoDuration || videoDuration === 0 || totalMs === 0) return false;
                        const defaultDuration = Math.min(defaultRegionDurationMs, totalMs);
                        if (defaultDuration <= 0) return false;

                        const startPos = Math.max(0, Math.min(startMs, totalMs));
                        const sorted = [...motionRegions].sort((a, b) => a.startMs - b.startMs);
                        const isOverlapping = sorted.some(
                                (r) => startPos >= r.startMs && startPos < r.endMs,
                        );
                        if (isOverlapping) return false;

                        const nextRegion = sorted.find((r) => r.startMs > startPos);
                        const activeClip =
                                clipRegions.length === 0
                                        ? { startMs: 0, endMs: totalMs }
                                        : clipRegions.find((c) => startPos >= c.startMs && startPos < c.endMs);
                        if (!activeClip) return false;

                        const gapToNextClipEdge = activeClip.endMs - startPos;
                        const gapToNextRegion = nextRegion ? nextRegion.startMs - startPos : gapToNextClipEdge;
                        const available = Math.min(gapToNextClipEdge, gapToNextRegion);
                        return available >= defaultDuration;
                },
                [videoDuration, totalMs, defaultRegionDurationMs, clipRegions, motionRegions],
        );

        const addMotionAtMs = useCallback(
                (startMs: number) => {
                        if (!videoDuration || videoDuration === 0 || totalMs === 0) return;
                        const defaultDuration = Math.min(defaultRegionDurationMs, totalMs);
                        if (defaultDuration <= 0) return;
                        const startPos = Math.max(0, Math.min(startMs, totalMs));
                        onMotionAdded({ start: startPos, end: startPos + defaultDuration });
                },
                [videoDuration, totalMs, defaultRegionDurationMs, onMotionAdded],
        );

        const handleAddMotion = useCallback(() => {
                addMotionAtMs(currentTimeMs);
        }, [currentTimeMs, addMotionAtMs]);

        return { canPlaceMotionAtMs, addMotionAtMs, handleAddMotion, defaultRegionDurationMs };
}
