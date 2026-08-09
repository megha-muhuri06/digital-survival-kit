import React, { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { ProgressProvider } from './context/ProgressContext';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { HomePage } from './pages/HomePage';
import { LearnPage } from './pages/LearnPage';
import { PracticePage } from './pages/PracticePage';
import { CheckPage } from './pages/CheckPage';
import { ProgressPage } from './pages/ProgressPage';
import { AboutPage } from './pages/AboutPage';
import './styles/global.css';
import './styles/components.css';

export function App() {
  const [activePage, setActivePage] = useState('home');

  return (
    <ThemeProvider>
      <ProgressProvider>
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
          <Navbar activePage={activePage} setActivePage={setActivePage} />

          <main style={{ flex: 1 }}>
            {activePage === 'home' && <HomePage setActivePage={setActivePage} />}
            {activePage === 'learn' && <LearnPage />}
            {activePage === 'practice' && <PracticePage />}
            {activePage === 'check' && <CheckPage />}
            {activePage === 'progress' && <ProgressPage setActivePage={setActivePage} />}
            {activePage === 'about' && <AboutPage />}
          </main>

          <Footer setActivePage={setActivePage} />
        </div>
      </ProgressProvider>
    </ThemeProvider>
  );
}

export default App;
