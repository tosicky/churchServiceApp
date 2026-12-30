import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './theme/ThemeProvider';
import { ControllerPage } from './pages/ControllerPage';
import { AudiencePage } from './pages/AudiencePage';
import { StagePage } from './pages/StagePage';

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<ControllerPage />} />
          {/* Old bookmarked/QR'd URL - keep working, just redirect to the audience screen */}
          <Route path="/display" element={<Navigate to="/display/audience" replace />} />
          <Route path="/display/audience" element={<AudiencePage />} />
          <Route path="/display/stage" element={<StagePage />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
