import React from 'react';
import { BrowserRouter, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/navigation/Navbar';
import Footer from './components/navigation/Footer';
import AmbientCanvas from './components/three/AmbientCanvas';
import ScrollProgress from './components/common/ScrollProgress';
import FloatingAIWidget from './components/common/FloatingAIWidget';
import AppRoutes from './app/routes';

const Shell = () => {
  const location = useLocation();
  return (
    <div className="relative min-h-screen flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors duration-300">
      <AmbientCanvas />
      <Navbar />
      <ScrollProgress />
      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 flex-1"
        >
          <AppRoutes />
        </motion.main>
      </AnimatePresence>
      <div className="relative z-10">
        <Footer />
      </div>
      <FloatingAIWidget />
    </div>
  );
};

export const App = () => (
  <BrowserRouter>
    <ThemeProvider>
      <AuthProvider>
        <Shell />
      </AuthProvider>
    </ThemeProvider>
  </BrowserRouter>
);

export default App;
