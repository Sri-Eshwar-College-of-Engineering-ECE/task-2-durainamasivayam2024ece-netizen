import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import NavigationBar from './components/Navbar';
import Sidebar from './components/Sidebar';
import StudentDashboard from './pages/StudentDashboard';
import InstructorDashboard from './pages/InstructorDashboard';
import AdminDashboard from './pages/AdminDashboard';
import Login from './pages/Login';
import CourseDetails from './pages/CourseDetails';
import MyCourses from './pages/MyCourses';
import BrowseCourses from './pages/BrowseCourses';
import Assignments from './pages/Assignments';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState(null);
  const [userName, setUserName] = useState('');

  useEffect(() => {
    // Check if user is logged in from localStorage
    const storedRole = localStorage.getItem('userRole');
    const storedName = localStorage.getItem('userName');
    
    if (storedRole && storedName) {
      setIsAuthenticated(true);
      setUserRole(storedRole);
      setUserName(storedName);
    }
  }, []);

  const handleLogin = (role, name) => {
    setIsAuthenticated(true);
    setUserRole(role);
    setUserName(name);
  };

  const handleLogout = () => {
    localStorage.removeItem('userRole');
    localStorage.removeItem('userName');
    setIsAuthenticated(false);
    setUserRole(null);
    setUserName('');
  };

  const getDashboardComponent = () => {
    switch(userRole) {
      case 'student':
        return <StudentDashboard />;
      case 'instructor':
        return <InstructorDashboard />;
      case 'admin':
        return <AdminDashboard />;
      default:
        return <Navigate to="/login" />;
    }
  };

  return (
    <Router>
      <div className="app">
        {!isAuthenticated ? (
          <Routes>
            <Route path="/login" element={<Login onLogin={handleLogin} />} />
            <Route path="*" element={<Navigate to="/login" />} />
          </Routes>
        ) : (
          <div className="app-container">
            <Sidebar userRole={userRole} />
            <div className="main-content">
              <NavigationBar 
                userRole={userRole} 
                userName={userName} 
                onLogout={handleLogout}
              />
              <Routes>
                <Route path="/" element={getDashboardComponent()} />
                <Route path="/my-courses" element={<MyCourses userRole={userRole} />} />
                <Route path="/browse-courses" element={<BrowseCourses />} />
                <Route path="/course/:courseId" element={<CourseDetails userRole={userRole} />} />
                <Route path="/assignments" element={<Assignments userRole={userRole} />} />
                <Route path="/progress" element={<div>Progress Page (Coming Soon)</div>} />
                <Route path="/create-course" element={<div>Create Course Page (Coming Soon)</div>} />
                <Route path="/gradebook" element={<div>Gradebook Page (Coming Soon)</div>} />
                <Route path="/analytics" element={<div>Analytics Page (Coming Soon)</div>} />
                <Route path="/users" element={<div>User Management Page (Coming Soon)</div>} />
                <Route path="/reports" element={<div>Reports Page (Coming Soon)</div>} />
                <Route path="/settings" element={<div>Settings Page (Coming Soon)</div>} />
                <Route path="/login" element={<Navigate to="/" />} />
              </Routes>
            </div>
          </div>
        )}
      </div>
    </Router>
  );
}

export default App;