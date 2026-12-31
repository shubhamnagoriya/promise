import { Suspense, lazy, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { ScreenShell } from './components/ScreenShell';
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
const MandateScreen = lazy(() =>
  import('./screens/MandateScreen').then((m) => ({ default: m.MandateScreen })),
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
  mandate: 'National demand logged.',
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
            onNext={() => navigateTo('mandate')}
            playSound={playSound}
          />
        );
      case 'mandate':
        return (
          <MandateScreen
            key="mandate"
            onNext={() => navigateTo('verdict')}
            playSound={playSound}
          />
        );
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
