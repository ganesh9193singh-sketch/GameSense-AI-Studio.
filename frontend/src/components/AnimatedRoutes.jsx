import { Route, Routes, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { HomePage } from '../pages/HomePage.jsx';
import { ExplorePage } from '../pages/ExplorePage.jsx';
import { RecommendationsPage } from '../pages/RecommendationsPage.jsx';
import { SimilarPage } from '../pages/SimilarPage.jsx';
import { AnalyzerPage } from '../pages/AnalyzerPage.jsx';
import { InsightsPage } from '../pages/InsightsPage.jsx';
import { HubPage } from '../pages/HubPage.jsx';
import { AboutPage } from '../pages/AboutPage.jsx';

export function ScrollToTop() {
  let { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'instant',
    });
  }, [pathname]);
  return null;
}
export function AnimatedRoutes() {
  let e = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.main
        key={e.pathname}
        initial={{
          opacity: 0,
          y: 8,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        exit={{
          opacity: 0,
          y: -4,
        }}
        transition={{
          duration: 0.2,
          ease: 'easeOut',
        }}
        style={{
          minHeight: 'calc(100vh - 180px)',
        }}
      >
        <Routes location={e}>
          <Route path="/" element={<HomePage />} />
          <Route path="/explore" element={<ExplorePage />} />
          <Route path="/recommendations" element={<RecommendationsPage />} />
          <Route path="/similar" element={<SimilarPage />} />
          <Route path="/analyzer" element={<AnalyzerPage />} />
          <Route path="/insights" element={<InsightsPage />} />
          <Route path="/hub" element={<HubPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </motion.main>
    </AnimatePresence>
  );
}
