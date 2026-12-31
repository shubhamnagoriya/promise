import { useCallback, useRef, useState } from 'react';

export type ScreenId =
  | 'portal'
  | 'new-year'
  | 'investigation'
  | 'evidence'
  | 'chaos-1'
  | 'chaos-2'
  | 'chaos-3'
  | 'chaos-4'
  | 'chaos-5'
  | 'verdict'
  | 'rejection'
  | 'accepted'
  | 'closed';

const CHAOS_LEVELS: readonly number[] = [1, 2, 3, 4, 5];

function getChaosLevelFromScreen(screen: ScreenId): number | null {
  if (!screen.startsWith('chaos-')) return null;
  const parsed = Number(screen.replace('chaos-', ''));
  return Number.isInteger(parsed) && parsed >= 1 && parsed <= 5 ? parsed : null;
}

export function useNavigation() {
  const [currentScreen, setCurrentScreen] = useState<ScreenId>('portal');
  const [visitedChaosLevels, setVisitedChaosLevels] = useState<number[]>([]);
  const [rejectionCount, setRejectionCount] = useState<number>(0);
  const [isTransitioning, setIsTransitioning] = useState<boolean>(false);
  const lockTimerRef = useRef<number | null>(null);

  const allChaosVisited = CHAOS_LEVELS.every((lvl) => visitedChaosLevels.includes(lvl));

  const navigateTo = useCallback(
    (target: ScreenId) => {
      if (isTransitioning) return;

      // Guard: Final verdict remains locked until all 5 chaos levels have been viewed
      let resolvedTarget = target;
      if (target === 'verdict' && !CHAOS_LEVELS.every((lvl) => visitedChaosLevels.includes(lvl))) {
        const nextUnvisited = CHAOS_LEVELS.find((lvl) => !visitedChaosLevels.includes(lvl)) ?? 1;
        resolvedTarget = `chaos-${nextUnvisited}` as ScreenId;
      }

      setIsTransitioning(true);
      if (lockTimerRef.current) {
        window.clearTimeout(lockTimerRef.current);
      }

      const chaosLevel = getChaosLevelFromScreen(resolvedTarget);
      if (chaosLevel !== null) {
        setVisitedChaosLevels((prev) =>
          prev.includes(chaosLevel) ? prev : [...prev, chaosLevel].sort((a, b) => a - b),
        );
      }

      if (resolvedTarget === 'rejection') {
        setRejectionCount((prev) => prev + 1);
      }

      setCurrentScreen(resolvedTarget);

      lockTimerRef.current = window.setTimeout(() => {
        setIsTransitioning(false);
      }, 400);
    },
    [isTransitioning, visitedChaosLevels],
  );

  const restart = useCallback(() => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setVisitedChaosLevels([]);
    setRejectionCount(0);
    setCurrentScreen('portal');
    window.setTimeout(() => {
      setIsTransitioning(false);
    }, 400);
  }, [isTransitioning]);

  return {
    currentScreen,
    visitedChaosLevels,
    allChaosVisited,
    rejectionCount,
    isTransitioning,
    navigateTo,
    restart,
  };
}
