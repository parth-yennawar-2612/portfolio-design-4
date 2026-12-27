import React from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { AtelierProvider } from './context/AtelierContext';
import { AtelierShell } from './components/AtelierShell';
import { AtelierIndexPage } from './pages/AtelierIndexPage';
import { WorksArchivePage } from './pages/WorksArchivePage';
import { CaseStudyPage } from './pages/CaseStudyPage';
import { DossierPage } from './pages/DossierPage';
import { DispatchPage } from './pages/DispatchPage';

const AnimatedRoutes: React.FC = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<AtelierIndexPage />} />
        <Route path="/initiatives" element={<WorksArchivePage />} />
        <Route path="/works" element={<WorksArchivePage />} />
        <Route path="/initiatives/:slug" element={<CaseStudyPage />} />
        <Route path="/works/:slug" element={<CaseStudyPage />} />
        <Route path="/profile" element={<DossierPage />} />
        <Route path="/about" element={<DossierPage />} />
        <Route path="/dossier" element={<DossierPage />} />
        <Route path="/office" element={<DispatchPage />} />
        <Route path="/contact" element={<DispatchPage />} />
        <Route path="/dispatch" element={<DispatchPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
};

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AtelierProvider>
        <BrowserRouter>
          <AtelierShell>
            <AnimatedRoutes />
          </AtelierShell>
        </BrowserRouter>
      </AtelierProvider>
    </MotionConfig>
  );
}

export default App;
