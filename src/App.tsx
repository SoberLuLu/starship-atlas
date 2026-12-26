import React from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'motion/react';
import { ChapterFooter, Navbar } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { StarshipPage } from './pages/StarshipPage';
import { RaptorPage } from './pages/RaptorPage';
import { StarlinkPage } from './pages/StarlinkPage';
import { MissionsPage } from './pages/MissionsPage';
import { HistoryPage } from './pages/HistoryPage';

const AnimatedRoutes: React.FC = () => {
  const location = useLocation();

  return (
    <AnimatePresence
      mode="wait"
      onExitComplete={() => {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
      }}
    >
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<HomePage />} />
        <Route path="/starship" element={<StarshipPage />} />
        <Route path="/raptor" element={<RaptorPage />} />
        <Route path="/starlink" element={<StarlinkPage />} />
        <Route path="/missions" element={<MissionsPage />} />
        <Route path="/history" element={<HistoryPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
};

const ROUTER_BASENAME = import.meta.env.BASE_URL.replace(/\/$/, '') || '/';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter basename={ROUTER_BASENAME}>
        <div className="min-h-dvh bg-[#050508] text-[#FAFAFA]">
          <Navbar />
          <main className="relative">
            <AnimatedRoutes />
          </main>
          <ChapterFooter />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
