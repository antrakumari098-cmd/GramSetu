import React, { useState } from 'react';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import Footer from '../components/Footer';
import { useApp } from '../context/AppContext';
import { ChevronRight, Home, ShieldCheck } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export default function DashboardLayout({ children }) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const { currentUser } = useApp();
  const location = useLocation();

  // Simple Breadcrumb parser
  const getBreadcrumbs = () => {
    const paths = location.pathname.split('/').filter(Boolean);
    return (
      <div className="flex items-center space-x-1.5 text-[11px] font-semibold text-govTextSecondary py-2.5 px-4 md:px-8 border-b border-govBorder bg-white">
        <Link to="/" className="hover:text-govPrimary flex items-center space-x-1">
          <Home className="w-3 h-3 text-govSecondary" />
          <span>Home</span>
        </Link>
        <ChevronRight className="w-3 h-3 text-gray-400" />
        <span className="capitalize">{currentUser} Dashboard</span>
        {paths.length > 2 && (
          <>
            <ChevronRight className="w-3 h-3 text-gray-400" />
            <span className="capitalize text-govPrimary">{paths[paths.length - 1].replace('-', ' ')}</span>
          </>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-govBackground">
      {/* Top Banner & Header */}
      <Header />
      
      {/* Breadcrumb strip */}
      {getBreadcrumbs()}

      {/* Main Body with Sidebar and Content Viewport */}
      <div className="flex-1 flex overflow-hidden">
        <Sidebar collapsed={sidebarCollapsed} setCollapsed={setSidebarCollapsed} />
        
        {/* Scrollable page body */}
        <main className="flex-1 overflow-y-auto px-4 py-6 md:px-8 max-w-7xl mx-auto w-full flex flex-col">
          {/* Dashboard Header Alert Info */}
          <div className="bg-blue-50 border-l-4 border-govPrimary p-3 rounded-md mb-6 flex justify-between items-center text-xs text-govPrimary font-medium shadow-sm">
            <div className="flex items-center space-x-2">
              <ShieldCheck className="w-4 h-4 text-govAccent shrink-0" />
              <span>
                You are viewing the platform as a <strong className="capitalize">{currentUser}</strong>. 
                Use the profile dropdown in the top-right to simulate other roles instantly.
              </span>
            </div>
          </div>
          
          <div className="flex-1">
            {children}
          </div>
        </main>
      </div>
      <Footer />
    </div>
  );
}
