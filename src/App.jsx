import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './components/Layout/MainLayout';
import Home from './pages/Home';
import Markets from './pages/Markets';
import News from './pages/News';
import Timeline from './pages/Timeline';
import Alerts from './pages/Alerts';
import Sources from './pages/Sources';
import Admin from './pages/Admin';
import Settings from './pages/Settings';
import { PreferencesProvider } from './context/PreferencesContext';

const App = () => {
  return (
    <PreferencesProvider>
      <Router>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Home />} />
            <Route path="markets" element={<Markets />} />
            <Route path="news" element={<News />} />
            <Route path="timeline" element={<Timeline />} />
            <Route path="alerts" element={<Alerts />} />
            <Route path="sources" element={<Sources />} />
            <Route path="admin" element={<Admin />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Routes>
      </Router>
    </PreferencesProvider>
  );
};

export default App;
