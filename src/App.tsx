import { Suspense, lazy, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { ScreenShell } from './components/ScreenShell';
import { CONTENT } from './data/content';
import { useNavigation, type ScreenId } from './hooks/useNavigation';
import { useSound } from './hooks/useSound';
import { PortalScreen } from './screens/PortalScreen';

const NewYearScreen = lazy(() =>
  import('./screens/NewYearScreen').then((m) => ({ default: m.NewYearScreen })),
);
const InvestigationScreen = lazy(() =>
  import('./screens/InvestigationScreen').then((m) => ({
    default: m.InvestigationScreen,
  })),
);
const EvidenceScreen = lazy(() =>
  import('./screens/EvidenceScreen').then((m) => ({ default: m.EvidenceScreen })),
);
const ChaosScreen = lazy(() =>
  import('./screens/ChaosScreen').then((m) => ({ default: m.ChaosScreen })),
);
const VerdictScreen = lazy(() =>
  import('./screens/VerdictScreen').then((m) => ({ default: m.VerdictScreen })),
);
const RejectionScreen = lazy(() =>
  import('./screens/RejectionScreen').then((m) => ({ default: m.RejectionScreen })),
);
const AcceptedScreen = lazy(() =>
  import('./screens/AcceptedScreen').then((m) => ({ default: m.AcceptedScreen })),
);
const ClosedScreen = lazy(() =>
  import('./screens/ClosedScreen').then((m) => ({ default: m.ClosedScreen })),
);

const SCREEN_TOASTS: Partial<Record<ScreenId, string>> = {
  evidence: 'Evidence successfully recovered.',
  'chaos-2': 'Travel commitment database updated.',
  'chaos-3': 'Chai break exceeded.',
  'chaos-5': 'Investigation budget depleted.',
  rejection: 'Indore visit status: Still loading.',
};

function ScreenLoadingFallback() {
  return (
    <div className="flex min-h-[260px] items-center justify-center rounded-xl border-2 border-[#141413] bg-[#FAF6EE] p-8 font-mono text-xs uppercase tracking-widest text-[#4A0E17] shadow-dossier">
      Loading Ministry Dossier...
    </div>
  );
}

export function App() {
  const {
    currentScreen,
    visitedChaosLevels,
    rejectionCount,
    navigateTo,
    restart,
  } = useNavigation();
  const { isMuted, toggleMute, playSound, preloadForScreen } = useSound();
  const [hiddenToastFor, setHiddenToastFor] = useState<string | null>(null);

  const activeToast = SCREEN_TOASTS[currentScreen] ?? null;
  const toastMessage =
    activeToast && hiddenToastFor !== `${currentScreen}:${rejectionCount}`
      ? activeToast
      : null;

  useEffect(() => {
    preloadForScreen(currentScreen);

    if (!activeToast) return;
    const key = `${currentScreen}:${rejectionCount}`;
    const timer = window.setTimeout(() => {
      setHiddenToastFor(key);
    }, 2600);
    return () => window.clearTimeout(timer);
  }, [currentScreen, rejectionCount, activeToast, preloadForScreen]);

  const currentChaosLevel = currentScreen.startsWith('chaos-')
    ? Number(currentScreen.replace('chaos-', ''))
    : 0;

  const renderScreen = () => {
    switch (currentScreen) {
      case 'portal':
        return (
          <PortalScreen
            key="portal"
            onNext={() => navigateTo('new-year')}
            playSound={playSound}
          />
        );
      case 'new-year':
        return (
          <NewYearScreen
            key="new-year"
            onNext={() => navigateTo('investigation')}
            playSound={playSound}
          />
        );
      case 'investigation':
        return (
          <InvestigationScreen
            key="investigation"
            onNext={() => navigateTo('evidence')}
            playSound={playSound}
          />
        );
      case 'evidence':
        return (
          <EvidenceScreen
            key="evidence"
            onNext={() => navigateTo('chaos-1')}
            playSound={playSound}
          />
        );
      case 'chaos-1':
      case 'chaos-2':
      case 'chaos-3':
      case 'chaos-4':
      case 'chaos-5': {
        const levelData = CONTENT.chaosLevels[currentChaosLevel - 1];
        const nextScreen: ScreenId =
          currentChaosLevel < 5
            ? (`chaos-${currentChaosLevel + 1}` as ScreenId)
            : 'verdict';
        return (
          <ChaosScreen
            key={currentScreen}
            levelData={levelData}
            visitedLevels={visitedChaosLevels}
            onNext={() => navigateTo(nextScreen)}
            playSound={playSound}
          />
        );
      }
      case 'verdict':
        return (
          <VerdictScreen
            key="verdict"
            onAccept={() => navigateTo('accepted')}
            onReject={() => navigateTo('rejection')}
            playSound={playSound}
          />
        );
      case 'rejection':
        return (
          <RejectionScreen
            key="rejection"
            rejectionCount={rejectionCount}
            onReconsider={() => navigateTo('verdict')}
            onCloseCase={() => navigateTo('closed')}
            playSound={playSound}
          />
        );
      case 'accepted':
        return (
          <AcceptedScreen
            key="accepted"
            onComplete={() => navigateTo('closed')}
            playSound={playSound}
          />
        );
      case 'closed':
        return (
          <ClosedScreen
            key="closed"
            onRestart={restart}
            playSound={playSound}
          />
        );
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <ScreenShell
        isMuted={isMuted}
        onToggleMute={toggleMute}
        chaosIntensity={currentChaosLevel}
        toastMessage={toastMessage}
      >
        <Suspense fallback={<ScreenLoadingFallback />}>
          <AnimatePresence mode="wait">{renderScreen()}</AnimatePresence>
        </Suspense>
      </ScreenShell>
    </MotionConfig>
  );
}

export default App;
