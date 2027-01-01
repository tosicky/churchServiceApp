import { useSearchParams } from 'react-router-dom';

// `?clean=1` on a display route hides operator-only chrome (fullscreen button, theme
// toggle, connection badge) - for when the page is captured by something the congregation
// or a stream actually sees, e.g. an OBS Browser Source, rather than viewed directly by
// the operator who'd want those controls.
export function useCleanMode(): boolean {
  const [searchParams] = useSearchParams();
  const value = searchParams.get('clean');
  return value === '1' || value === 'true';
}
