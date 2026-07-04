import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { ShieldCheck, User, Users, Lock, Award, Eye, EyeOff } from 'lucide-react';

export default function Auth() {
  const { changeRole } = useApp();
  const navigate = useNavigate();

  // Local Form state
  const [formMode, setFormMode] = useState("login"); // login | register | forgot
  const [selectedRole, setSelectedRole] = useState("citizen"); // citizen | panchayat | district
  const [showPassword, setShowPassword] = useState(false);
  const [credentials, setCredentials] = useState({
    username: "",
    password: "",
    fullName: "",
    village: "Rampur"
  });

  const handleAuthSubmit = (e) => {
    e.preventDefault();
    
    // In a production app, we would authenticate. Here, we bind the role and route to dashboard.
    changeRole(selectedRole);
    navigate(`/dashboard/${selectedRole}`);
  };

  return (
    <div className="min-h-screen bg-govBackground flex flex-col justify-center items-center py-12 px-4 sm:px-6 lg:px-8">
      
      {/* Tricolor Ribbon on Auth Card top */}
      <div className="max-w-md w-full bg-white rounded-lg shadow-xl border border-govBorder overflow-hidden">
        
        {/* Flag line header */}
        <div className="w-full h-1 flex">
          <div className="flex-1 bg-[#F4A300]"></div>
          <div className="flex-1 bg-white"></div>
          <div className="flex-1 bg-[#2E7D32]"></div>
        </div>

        {/* Card Header branding */}
        <div className="p-6 text-center border-b border-gray-100 bg-[#F8FAFC]">
          <div className="w-12 h-12 bg-govPrimary rounded-md flex justify-center items-center text-white font-bold mx-auto mb-3 border border-govAccent">
            <span className="text-sm font-serif">GS</span>
          </div>
          <h2 className="text-xl font-black text-govPrimary tracking-tight">GramSetu Gateway</h2>
          <span className="text-[10px] text-govTextSecondary uppercase tracking-widest block mt-0.5">
            e-Gov Blockchain Authentication
          </span>
        </div>

        <div className="p-6 space-y-6">
          {/* Form navigation */}
          {formMode === "login" && (
            <form onSubmit={handleAuthSubmit} className="space-y-4 text-xs">
              
              {/* Role selector panels */}
              <div>
                <label className="block text-[10px] font-bold text-govTextSecondary uppercase mb-2 text-center">
                  Select User Access Role
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: "citizen", name: "Citizen" },
                    { id: "panchayat", name: "Panchayat" },
                    { id: "district", name: "District" }
                  ].map((r) => (
                    <button
                      type="button"
                      key={r.id}
                      onClick={() => setSelectedRole(r.id)}
                      className={`py-2 px-1 border rounded font-semibold text-center cursor-pointer transition ${
                        selectedRole === r.id 
                          ? 'bg-govPrimary text-white border-govPrimary shadow-sm' 
                          : 'bg-white text-govTextPrimary border-govBorder hover:bg-gray-50'
                      }`}
                    >
                      {r.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Username */}
              <div>
                <label className="block text-[10px] font-bold text-govTextSecondary uppercase mb-1">
                  Nodal Username / Mobile Number
                </label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    placeholder={selectedRole === 'citizen' ? "Citizen Mobile / Email" : "Officer Identity Key"}
                    value={credentials.username}
                    onChange={(e) => setCredentials({...credentials, username: e.target.value})}
                    className="w-full bg-govBackground border border-govBorder rounded p-2.5 pl-8 text-xs font-semibold focus:outline-none"
                  />
                  <User className="w-4 h-4 text-govSecondary absolute left-2.5 top-3" />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-[10px] font-bold text-govTextSecondary uppercase mb-1">
                  Access Password / PIN
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    placeholder="••••••••"
                    value={credentials.password}
                    onChange={(e) => setCredentials({...credentials, password: e.target.value})}
                    className="w-full bg-govBackground border border-govBorder rounded p-2.5 pl-8 text-xs font-semibold focus:outline-none"
                  />
                  <Lock className="w-4 h-4 text-govSecondary absolute left-2.5 top-3" />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-2.5 top-3 text-gray-400 hover:text-gray-650 focus:outline-none"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex justify-between items-center text-[10px]">
                <button
                  type="button"
                  onClick={() => setFormMode("forgot")}
                  className="text-govPrimary hover:underline font-semibold focus:outline-none cursor-pointer"
                >
                  Forgot Nodal PIN?
                </button>
                <button
                  type="button"
                  onClick={() => setFormMode("register")}
                  className="text-govPrimary hover:underline font-semibold focus:outline-none cursor-pointer"
                >
                  Register New Node
                </button>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full bg-govPrimary hover:bg-govSecondary text-white font-bold py-2.5 rounded transition shadow-md focus:outline-none uppercase tracking-wide text-xs"
                >
                  Confirm & Access Dashboard
                </button>
              </div>

            </form>
          )}

          {formMode === "register" && (
            <form onSubmit={handleAuthSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block text-[10px] font-bold text-govTextSecondary uppercase mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Sudha Devi"
                  value={credentials.fullName}
                  onChange={(e) => setCredentials({...credentials, fullName: e.target.value})}
                  className="w-full bg-govBackground border border-govBorder rounded p-2.5 text-xs font-semibold focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-govTextSecondary uppercase mb-1">Mobile Number (Binds with Aadhaar/DigiLocker)</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. +91 9988776655"
                  className="w-full bg-govBackground border border-govBorder rounded p-2.5 text-xs font-semibold focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-govTextSecondary uppercase mb-1">Village/Gram Panchayat Link</label>
                <select
                  value={credentials.village}
                  onChange={(e) => setCredentials({...credentials, village: e.target.value})}
                  className="w-full bg-govBackground border border-govBorder rounded p-2.5 text-xs font-semibold focus:outline-none"
                >
                  <option value="Rampur">Rampur</option>
                  <option value="Shampur">Shampur</option>
                  <option value="Bhimpur">Bhimpur</option>
                  <option value="Gopalpur">Gopalpur</option>
                </select>
              </div>

              <div className="flex justify-between items-center text-[10px]">
                <button
                  type="button"
                  onClick={() => setFormMode("login")}
                  className="text-govPrimary hover:underline font-semibold focus:outline-none"
                >
                  Already have access? Login
                </button>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full bg-govPrimary hover:bg-govSecondary text-white font-bold py-2.5 rounded transition shadow-md focus:outline-none uppercase tracking-wide text-xs"
                >
                  Register Node Account
                </button>
              </div>
            </form>
          )}

          {formMode === "forgot" && (
            <div className="space-y-4 text-xs">
              <p className="text-govTextSecondary leading-relaxed">
                Contact your District Block Development Officer (BDO) to trigger a cryptographic credential reset key.
              </p>
              
              <div className="bg-gray-50 border border-govBorder p-3 rounded text-[10px] text-govTextSecondary font-mono space-y-1">
                <div>Support Phone: +91-11-23072244</div>
                <div>Webmaster: master-ledger@nic.in</div>
              </div>

              <button
                onClick={() => setFormMode("login")}
                className="w-full bg-govPrimary hover:bg-govSecondary text-white font-bold py-2 rounded focus:outline-none uppercase text-[10px]"
              >
                Return to Access Port
              </button>
            </div>
          )}

        </div>
      </div>

    </div>
  );
}
