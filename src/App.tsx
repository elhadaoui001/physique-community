import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ClassFeedPage from './pages/ClassFeedPage';
import AdminPage from './pages/AdminPage';
import authService from './services/authService';
import { LanguageProvider } from './context/LanguageContext';

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    const path = window.location.pathname.toLowerCase();
    if (path === '/1ac' || path === '/2ac' || path === '/admin') {
      return path;
    }
    return '/';
  });

  const [isTeacherAuthenticated, setIsTeacherAuthenticated] = useState<boolean>(() =>
    authService.isAuthenticated()
  );

  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname.toLowerCase();
      if (path === '/1ac' || path === '/2ac' || path === '/admin') {
        setCurrentPath(path);
      } else {
        setCurrentPath('/');
      }
    };

    window.addEventListener('popstate', handlePopState);
    const unsubscribeAuth = authService.onAuthStateChanged((user) => {
      setIsTeacherAuthenticated(!!user);
    });

    return () => {
      window.removeEventListener('popstate', handlePopState);
      unsubscribeAuth();
    };
  }, []);

  const navigateTo = (path: string) => {
    const normalized = path.toLowerCase();
    if (normalized !== window.location.pathname.toLowerCase()) {
      window.history.pushState({}, '', normalized);
    }
    setCurrentPath(normalized);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-[#FAF9F6] text-slate-800 flex flex-col font-sans">
        {/* Persistent Dynamic Header */}
        <Header currentPath={currentPath} onNavigate={navigateTo} />

        {/* Main Content Routed View */}
        <div className="flex-1 w-full bg-[#FAF9F6]">
          {currentPath === '/' && <HomePage onNavigate={navigateTo} />}
          {currentPath === '/1ac' && <ClassFeedPage classLevel="1AC" onNavigate={navigateTo} />}
          {currentPath === '/2ac' && <ClassFeedPage classLevel="2AC" onNavigate={navigateTo} />}
          {currentPath === '/admin' && <AdminPage onNavigate={navigateTo} />}
        </div>

        {/* Global Footer */}
        <Footer onNavigate={navigateTo} />
      </div>
    </LanguageProvider>
  );
}