import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import ToastContainer from './components/ui/ToastContainer';

// Layouts
import MainLayout from './layouts/MainLayout';
import DashboardLayout from './layouts/DashboardLayout';

// Pages
import Landing from './pages/Landing';
import CitizenDashboard from './pages/CitizenDashboard';
import PanchayatDashboard from './pages/PanchayatDashboard';
import DistrictDashboard from './pages/DistrictDashboard';
import ProjectDetails from './pages/ProjectDetails';
import ComplaintPortal from './pages/ComplaintPortal';
import Analytics from './pages/Analytics';
import Auth from './pages/Auth';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <AppProvider>
      <Router>
        <Routes>
          
          {/* Public Website views (MainLayout) */}
          <Route path="/" element={<MainLayout><Landing /></MainLayout>} />
          <Route path="/auth" element={<MainLayout><Auth /></MainLayout>} />
          
          {/* Dashboard views (DashboardLayout) */}
          <Route path="/dashboard/citizen" element={<DashboardLayout><CitizenDashboard /></DashboardLayout>} />
          <Route path="/dashboard/panchayat" element={<DashboardLayout><PanchayatDashboard /></DashboardLayout>} />
          <Route path="/dashboard/district" element={<DashboardLayout><DistrictDashboard /></DashboardLayout>} />
          
          <Route path="/project/:id" element={<DashboardLayout><ProjectDetails /></DashboardLayout>} />
          <Route path="/complaints" element={<DashboardLayout><ComplaintPortal /></DashboardLayout>} />
          <Route path="/analytics" element={<DashboardLayout><Analytics /></DashboardLayout>} />

          {/* 404 handler */}
          <Route path="*" element={<MainLayout><NotFound /></MainLayout>} />

        </Routes>

        {/* Global Floating Toast Alert Manager */}
        <ToastContainer />
      </Router>
    </AppProvider>
  );
}
