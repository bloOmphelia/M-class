import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import LandingPage from './pages/LandingPage';
import Login from './auth/Login';
import Register from './auth/Register';
import PrivateRoute from './auth/PrivateRoute';
import AdminDashboard from './admin/AdminDashboard';
import ClassManagement from './admin/ClassManagement';
import Task from './admin/Task';
import Dashboard from './user/Dashboard';
import ClassList from './user/ClassList';
import ClassDetail from './user/ClassDetail';
import Footer from './components/Footer';
import About from './pages/About';
import Contact from './pages/Contact';
import Navbar from './components/Navbar';
import Aos from 'aos';
import 'aos/dist/aos.css';

function AppContent() {
  const location = useLocation();
  const isAuthPage = ['/', '/login', '/register', '/about', '/contact'].includes(location.pathname);

  if (isAuthPage) {
    return (
      <div className="min-h-screen flex flex-col bg-white">
        <Navbar />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 bg-gray-100 relative">
        <Routes>
          <Route
            path="/admin"
            element={
              <PrivateRoute roleRequired="guru">
                <AdminDashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/admin/classes"
            element={
              <PrivateRoute roleRequired="guru">
                <ClassManagement />
              </PrivateRoute>
            }
          />
          <Route
            path="/tasks/:classId"
            element={
              <PrivateRoute roleRequired="guru">
                <Task />
              </PrivateRoute>
            }
          />
          <Route
            path="/dashboard"
            element={
              <PrivateRoute roleRequired="murid">
                <Dashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/classes"
            element={
              <PrivateRoute roleRequired="murid">
                <ClassList />
              </PrivateRoute>
            }
          />
          <Route
            path="/classes/:id"
            element={
              <PrivateRoute roleRequired="murid">
                <ClassDetail />
              </PrivateRoute>
            }
          />
        </Routes>
      </div>
    </div>
  );
}

function App() {
  useEffect(() => {
    Aos.init({
      duration: 800, 
      once: true, 
    });
  }, []);

  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
