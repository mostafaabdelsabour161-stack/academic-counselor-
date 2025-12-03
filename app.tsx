
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import StudentList from './pages/StudentList';
import StudentDetails from './pages/StudentDetails';
import Reports from './pages/Reports';
import Settings from './pages/Settings';
import AdminUsers from './pages/AdminUsers';
import FailingStudents from './pages/FailingStudents'; // Import new page
import { User } from './types';
import { LanguageProvider } from './contexts/LanguageContext';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activePage, setActivePage] = useState('dashboard');
  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(null);
  const [user, setUser] = useState<User | undefined>(undefined);
  
  // Admin Context State
  const [adminSelectedSchoolId, setAdminSelectedSchoolId] = useState<string | null>(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');
    if (token) {
        setIsAuthenticated(true);
        if (storedUser) {
            try {
                setUser(JSON.parse(storedUser));
            } catch (e) {
                console.error("Failed to parse user");
            }
        }
    }
  }, []);

  const handleLogin = (token: string, userData?: User) => {
    localStorage.setItem('token', token);
    if (userData) {
        localStorage.setItem('user', JSON.stringify(userData));
        setUser(userData);
    }
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setIsAuthenticated(false);
    setUser(undefined);
    setAdminSelectedSchoolId(null);
    setActivePage('dashboard');
  };

  const renderContent = () => {
    // Sub-routes handling
    if (activePage === 'student_details' && selectedStudentId) {
        return <StudentDetails studentId={selectedStudentId} onBack={() => setActivePage('students')} />;
    }

    switch (activePage) {
      case 'dashboard':
        return <Dashboard 
                  adminSelectedSchoolId={adminSelectedSchoolId}
               />;
      case 'students':
        return <StudentList 
          onSelectStudent={(id) => { setSelectedStudentId(id); setActivePage('student_details'); }} 
          onBack={() => setActivePage('dashboard')}
          adminViewSchoolId={adminSelectedSchoolId}
        />;
      case 'failing_students': // New Route
        return <FailingStudents 
          onBack={() => setActivePage('dashboard')}
          adminViewSchoolId={adminSelectedSchoolId}
        />;
      case 'reports':
        return <Reports 
          onNavigate={(page) => setActivePage(page)} 
          onBack={() => setActivePage('dashboard')}
          adminViewSchoolId={adminSelectedSchoolId}
        />;
      case 'settings':
        return <Settings 
          onBack={() => setActivePage('dashboard')}
        />;
      case 'admin_users':
        return <AdminUsers />;
      default:
        return <Dashboard />;
    }
  };

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <LanguageProvider>
      <Layout 
        activePage={activePage} 
        onNavigate={(page) => { setActivePage(page); setSelectedStudentId(null); }}
        onLogout={handleLogout}
        user={user}
        adminSelectedSchoolId={adminSelectedSchoolId}
        onAdminSelectSchool={setAdminSelectedSchoolId}
      >
        {renderContent()}
      </Layout>
    </LanguageProvider>
  );
};

export default App;
