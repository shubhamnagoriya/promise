import { useCallback, useRef, useState } from 'react';

export type ScreenId =
  | 'portal'
  | 'new-year'
  | 'investigation'
  | 'evidence'
  | 'mandate'
  | 'verdict'
  | 'rejection'
  | 'accepted'
  | 'closed';

export function useNavigation() {
  const [currentScreen, setCurrentScreen] = useState<ScreenId>('portal');
  const [rejectionCount, setRejectionCount] = useState<number>(0);
  const [isTransitioning, setIsTransitioning] = useState<boolean>(false);
  const lockTimerRef = useRef<number | null>(null);

  const navigateTo = useCallback(
    (target: ScreenId) => {
      if (isTransitioning) return;

      setIsTransitioning(true);
      if (lockTimerRef.current) {
        window.clearTimeout(lockTimerRef.current);
      }

      if (target === 'rejection') {
        setRejectionCount((prev) => prev + 1);
      }

      setCurrentScreen(target);

      lockTimerRef.current = window.setTimeout(() => {
        setIsTransitioning(false);
      }, 400);
    },
    [isTransitioning],
  );

  const restart = useCallback(() => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setRejectionCount(0);
    setCurrentScreen('portal');
    window.setTimeout(() => {
      setIsTransitioning(false);
    }, 400);
  }, [isTransitioning]);

  return {
    currentScreen,
    rejectionCount,
    isTransitioning,
    navigateTo,
    restart,
  };
}
