import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeContext, useThemeProvider } from './hooks/useTheme';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { Home } from './pages/Home';
import { About } from './pages/About';

function AppContent() {
  const themeContext = useThemeProvider();

  return (
    <ThemeContext.Provider value={themeContext}>
      <Router>
        <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<div className="pt-20 p-8 text-center">Services page coming soon...</div>} />
              <Route path="/portfolio" element={<div className="pt-20 p-8 text-center">Portfolio page coming soon...</div>} />
              <Route path="/contact" element={<div className="pt-20 p-8 text-center">Contact page coming soon...</div>} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </ThemeContext.Provider>
  );
}

function App() {
  return <AppContent />;
}

export default App;