import { useEffect, useState } from 'react';
import { LoginPage } from './components/LoginPage';
import { Dashboard } from './components/Dashboard';
import { UploadReport } from './components/UploadReport';
import { ReportViewer } from './components/ReportViewer';
import { AddVitals } from './components/AddVitals';
import { Timeline } from './components/Timeline';
import { Settings } from './components/Settings';
import { Layout } from './components/Layout';
import { GeminiChatbox } from './components/GeminiChatbox';

type Page = 'login' | 'dashboard' | 'upload' | 'report' | 'vitals' | 'timeline' | 'settings';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('login');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [selectedReport, setSelectedReport] = useState<any>(null);
  const [user, setUser] = useState<any>(null);
  const API_URL = import.meta.env.VITE_API_URL;

  // ✅ Auto-check login on reload
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      verifyToken(token);
    }
  }, []);

  const verifyToken = async (token: string) => {
    try {
      const res = await fetch(`${API_URL}/auth/profile`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();

      if (data.success) {
        setUser(data.user);
        setIsLoggedIn(true);
        setCurrentPage('dashboard');
        console.log('✅ Profile loaded:', data.user);
      } else {
        console.log('❌ Invalid token');
        localStorage.removeItem('token');
      }
    } catch (err) {
      console.error('Error verifying token:', err);
    }
  };

  const handleLogin = async () => {
    const token = localStorage.getItem('token');
    if (token) {
      await verifyToken(token);
    } else {
      setIsLoggedIn(true);
      setCurrentPage('dashboard');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsLoggedIn(false);
    setUser(null);
    setCurrentPage('login');
  };

  const handleNavigate = (page: Page) => {
    if (page === 'login') {
      handleLogout();
    } else {
      setCurrentPage(page);
    }
  };

  const handleViewReport = (report: any) => {
    setSelectedReport(report);
    setCurrentPage('report');
  };

  if (!isLoggedIn) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <>
      <Layout currentPage={currentPage} onNavigate={handleNavigate} user={user}>
        {currentPage === 'dashboard' && (
          <Dashboard onNavigate={handleNavigate} onViewReport={handleViewReport} user={user} />
        )}
        {currentPage === 'upload' && <UploadReport onNavigate={handleNavigate} />}
        {currentPage === 'report' && (
          <ReportViewer report={selectedReport} onNavigate={handleNavigate} />
        )}
        {currentPage === 'vitals' && <AddVitals onNavigate={handleNavigate} />}
        {currentPage === 'timeline' && (
          <Timeline onNavigate={handleNavigate} onViewReport={handleViewReport} />
        )}
        {currentPage === 'settings' && <Settings onNavigate={handleNavigate} />}
      </Layout>

      {/* Global Gemini AI Chatbox */}
      <GeminiChatbox />
    </>
  );
}
