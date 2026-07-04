import React from 'react';
import { useApp } from '../../context/AppContext';
import { CheckCircle, AlertTriangle, AlertCircle, Info, X } from 'lucide-react';

export default function ToastContainer() {
  const { toasts, removeToast } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col space-y-2 max-w-sm w-full">
      {toasts.map((toast) => {
        let borderClass = 'border-blue-500';
        let bgClass = 'bg-white';
        let Icon = Info;
        let iconColor = 'text-blue-500';

        if (toast.type === 'success') {
          borderClass = 'border-emerald-600';
          Icon = CheckCircle;
          iconColor = 'text-emerald-600';
        } else if (toast.type === 'warning') {
          borderClass = 'border-amber-500';
          Icon = AlertTriangle;
          iconColor = 'text-amber-500';
        } else if (toast.type === 'danger') {
          borderClass = 'border-red-600';
          Icon = AlertCircle;
          iconColor = 'text-red-600';
        }

        return (
          <div
            key={toast.id}
            className={`flex items-start p-4 rounded-lg shadow-lg border-l-4 ${borderClass} ${bgClass} transition-all duration-300 transform translate-y-0 scale-100 animate-slide-in`}
            role="alert"
          >
            <Icon className={`w-5 h-5 shrink-0 mr-3 ${iconColor}`} />
            <div className="flex-1 text-xs font-semibold text-govTextPrimary">
              {toast.message}
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="ml-3 shrink-0 text-gray-400 hover:text-gray-600 focus:outline-none"
              aria-label="Close notification"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
