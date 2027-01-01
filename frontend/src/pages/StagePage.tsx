import { useTimerSocket } from '../hooks/useTimerSocket';
import { useServiceCountdownTicker } from '../hooks/useServiceCountdownTicker';
import { useTheme } from '../theme/ThemeProvider';
import { useFullscreen } from '../hooks/useFullscreen';
import { useCleanMode } from '../hooks/useCleanMode';
import { TimerReadout } from '../components/TimerReadout';
import { ServiceStartCountdown } from '../components/ServiceStartCountdown';
import { ConnectionBadge } from '../components/ConnectionBadge';
import { IconButton } from '../components/ui/IconButton';

// The stage/confidence monitor facing the platform. Plain, theme-following display - no
// seasonal background (that's the Audience page's job, see AudiencePage.tsx).
export function StagePage() {
  const { state, connected } = useTimerSocket();
  const countdown = useServiceCountdownTicker(
    state?.service_countdown?.enabled ?? false,
    state?.service_countdown?.resolved_target_timestamp ?? null
  );
  const { theme, toggleTheme } = useTheme();
  const { containerRef, isFullscreen, fullscreenSupported, toggleFullscreen } = useFullscreen();
  const clean = useCleanMode();

  return (
    <div
      ref={containerRef}
      className="w-full min-h-screen h-[100dvh] overflow-hidden flex flex-col items-center justify-center relative bg-canvas text-content"
    >
      {/* Connection Badge - Top Left (hidden in clean mode, e.g. an OBS Browser Source others see) */}
      {!clean && (
        <div className="absolute top-4 left-4">
          <ConnectionBadge wsConnected={connected} />
        </div>
      )}

      {/* Fullscreen Button - Top Right (hidden when fullscreen, unsupported, or clean) */}
      {!clean && !isFullscreen && fullscreenSupported && (
        <IconButton onClick={toggleFullscreen} className="absolute top-4 right-4" title="Press 'F' or click to toggle fullscreen">
          ⛶
        </IconButton>
      )}

      {/* Timer Display */}
      <div className="w-full flex-1 flex items-center justify-center min-w-0 px-4">
        {!connected && !state && (
          <div className="text-center">
            <div className="text-2xl mb-4">Connecting...</div>
            <div className="text-sm animate-pulse text-content-secondary">
              {connected ? 'Connected' : 'Disconnected - Retrying'}
            </div>
          </div>
        )}
        {state && state.status === 'idle' && countdown.active ? (
          <ServiceStartCountdown remaining={countdown.remaining} />
        ) : (
          state && <TimerReadout state={state} large={true} />
        )}
      </div>

      {/* Theme Toggle (hidden in fullscreen or clean mode) */}
      {!clean && !isFullscreen && (
        <IconButton
          onClick={toggleTheme}
          className="absolute bottom-4 left-4"
          title="Toggle dark/light mode"
        >
          {theme === 'light' ? '🌙' : '☀️'}
        </IconButton>
      )}

      {/* ESC to Exit Fullscreen - Bottom Right (only in fullscreen, hidden in clean mode) */}
      {!clean && isFullscreen && (
        <div className="absolute bottom-4 right-4 text-content-muted text-xs">
          Press ESC to exit fullscreen
        </div>
      )}
    </div>
  );
}
