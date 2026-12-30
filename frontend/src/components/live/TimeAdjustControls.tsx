import { useServiceData } from '../../contexts/ServiceDataContext';
import { useTimerControls } from '../../hooks/useTimerControls';
import { Button } from '../ui/Button';

export function TimeAdjustControls() {
  const { state } = useServiceData();
  const controls = useTimerControls(state);

  return (
    <div className="space-y-1.5">
      <p className="text-xs font-medium text-content-secondary">Adjust running segment</p>
      <div className="grid grid-cols-4 gap-2">
        <Button onClick={() => controls.addSeconds(60)} variant="secondary" size="sm">
          +1m
        </Button>
        <Button onClick={() => controls.addSeconds(300)} variant="secondary" size="sm">
          +5m
        </Button>
        <Button onClick={() => controls.subtractSeconds(60)} variant="secondary" size="sm">
          -1m
        </Button>
        <Button onClick={() => controls.subtractSeconds(300)} variant="secondary" size="sm">
          -5m
        </Button>
      </div>
    </div>
  );
}
