import { useTimerSocket } from '../hooks/useTimerSocket';
import { useServiceCountdownTicker } from '../hooks/useServiceCountdownTicker';
import { useFullscreen } from '../hooks/useFullscreen';
import { useCleanMode } from '../hooks/useCleanMode';
import { getDisplayBackground } from '../lib/displayBackgrounds';
import { TimerReadout } from '../components/TimerReadout';
import { ServiceStartCountdown } from '../components/ServiceStartCountdown';
import { ConnectionBadge } from '../components/ConnectionBadge';
import { IconButton } from '../components/ui/IconButton';

// The audience-facing display (TV/projector facing the congregation). Unlike the Stage page,
// this one has no light/dark toggle - its background is a fixed seasonal theme (set from
// Setup > Settings, broadcast over the same timer socket as everything else), always dark
// enough for the fixed light text color below to stay readable regardless of theme or season.
export function AudiencePage() {
  const { state, connected } = useTimerSocket();
  const countdown = useServiceCountdownTicker(
    state?.service_countdown?.enabled ?? false,
    state?.service_countdown?.resolved_target_timestamp ?? null
  );
  const { containerRef, isFullscreen, fullscreenSupported, toggleFullscreen } = useFullscreen();
  const clean = useCleanMode();

  const background = getDisplayBackground(state?.audience_background);

  return (
    <div
      ref={containerRef}
      className={`w-full min-h-screen h-[100dvh] overflow-hidden flex flex-col items-center justify-center relative ${background.className}`}
      style={background.style}
    >
      {background.decoration}

      {/* Connection Badge - Top Left (hidden in clean mode, e.g. an OBS Browser Source the congregation/stream sees) */}
      {!clean && (
        <div className="absolute top-4 left-4 z-10">
          <ConnectionBadge wsConnected={connected} />
        </div>
      )}

      {/* Fullscreen Button - Top Right (hidden when fullscreen, unsupported, or clean) */}
      {!clean && !isFullscreen && fullscreenSupported && (
        <IconButton onClick={toggleFullscreen} className="absolute top-4 right-4 z-10" title="Press 'F' or click to toggle fullscreen">
          ⛶
        </IconButton>
      )}

      {/* Timer Display */}
      <div className="w-full flex-1 flex items-center justify-center min-w-0 px-4 z-10">
        {!connected && !state && (
          <div className="text-center">
            <div className="text-2xl mb-4">Connecting...</div>
            <div className="text-sm animate-pulse opacity-80">
              {connected ? 'Connected' : 'Disconnected - Retrying'}
            </div>
          </div>
        )}
        {state && state.status === 'idle' && countdown.active ? (
          <ServiceStartCountdown remaining={countdown.remaining} forceLight />
        ) : (
          state && <TimerReadout state={state} large={true} />
        )}
      </div>

      {/* ESC to Exit Fullscreen - Bottom Right (only in fullscreen, hidden in clean mode) */}
      {!clean && isFullscreen && (
        <div className="absolute bottom-4 right-4 text-xs opacity-70 z-10">
          Press ESC to exit fullscreen
        </div>
      )}
    </div>
  );
}
