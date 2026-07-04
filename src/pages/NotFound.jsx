import React from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-govBackground flex flex-col justify-center items-center py-12 px-4 sm:px-6 lg:px-8 text-center">
      
      {/* 404 block */}
      <div className="max-w-md w-full bg-white rounded-lg shadow-xl border border-govBorder p-8 space-y-6">
        
        <AlertCircle className="w-16 h-16 text-govDanger mx-auto animate-bounce" />
        
        <div className="space-y-2">
          <h1 className="text-3xl font-black text-govPrimary leading-tight">404 - Error</h1>
          <h2 className="text-sm font-bold text-govSecondary uppercase tracking-wide">
            Request Page Not Found / पृष्ठ नहीं मिला
          </h2>
          <p className="text-xs text-govTextSecondary leading-relaxed">
            The resource path you are attempting to access does not exist on the node server, or has been relocated to another block.
          </p>
        </div>

        <div className="border-t border-gray-100 pt-4">
          <Link
            to="/"
            className="w-full bg-govPrimary hover:bg-govSecondary text-white font-bold py-2.5 rounded transition shadow-md flex items-center justify-center space-x-2 focus:outline-none uppercase text-xs"
          >
            <Home className="w-4 h-4 text-govAccent" />
            <span>Return to Homepage</span>
          </Link>
        </div>
      </div>

    </div>
  );
}
