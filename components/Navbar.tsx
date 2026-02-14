import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { currentUser, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path: string) => location.pathname === path ? 'text-royal-blue bg-white shadow-sm' : 'text-slate-500 hover:text-royal-blue hover:bg-white';

  const handleLogout = async () => {
      await logout();
      navigate('/');
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b-2 border-slate-100 bg-white/95 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0 flex items-center gap-3 cursor-pointer group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-royal-blue to-indigo-600 flex items-center justify-center text-white font-bold text-2xl shadow-lg transform group-hover:rotate-12 transition-transform">
              <span className="material-icons-round">sports_esports</span>
            </div>
            <span className="font-display font-bold text-2xl tracking-tight text-slate-900 group-hover:text-royal-blue transition-colors">
              Rakyat<span className="text-royal-blue">Quest</span>
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-2 bg-slate-50 p-1.5 rounded-2xl border border-slate-100">
            <Link to="/quest" className={`px-4 py-2 text-sm font-bold rounded-xl transition-all ${isActive('/quest')}`}>
              New Quest
            </Link>
            <Link to="/dashboard" className={`px-4 py-2 text-sm font-bold rounded-xl transition-all ${isActive('/dashboard')}`}>
              Dashboard
            </Link>
          </div>

          {/* User Profile / Auth Buttons */}
          <div className="flex items-center space-x-4">
            {currentUser ? (
                <>
                    <div className="flex items-center gap-2 group relative">
                        <div className="hidden sm:flex items-center text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-100">
                            <span className="material-icons-round text-sm mr-1">bolt</span> Lvl 1
                        </div>
                        <div className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden cursor-pointer shadow-sm relative">
                            <img 
                            alt={currentUser.displayName || "User"} 
                            className="w-full h-full object-cover" 
                            src={currentUser.photoURL || `https://api.dicebear.com/7.x/avataaars/svg?seed=${currentUser.email}`} 
                            />
                        </div>
                        
                        {/* Hover Dropdown for logout */}
                        <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-xl shadow-xl border border-slate-100 p-2 opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-all">
                             <div className="px-3 py-2 border-b border-slate-50 mb-1">
                                 <p className="text-xs text-slate-400 font-bold uppercase">Signed in as</p>
                                 <p className="text-sm font-bold text-slate-800 truncate">{currentUser.displayName || "Citizen"}</p>
                             </div>
                             <Link to="/profile" className="w-full text-left px-3 py-2 text-sm font-bold text-slate-600 hover:bg-slate-50 rounded-lg transition-colors flex items-center gap-2">
                                 <span className="material-icons-round text-sm">badge</span> My Profile
                             </Link>
                             <button onClick={handleLogout} className="w-full text-left px-3 py-2 text-sm font-bold text-red-500 hover:bg-red-50 rounded-lg transition-colors flex items-center gap-2">
                                 <span className="material-icons-round text-sm">logout</span> Logout
                             </button>
                        </div>
                    </div>
                </>
            ) : (
                <div className="flex items-center gap-3">
                    <Link to="/login" className="text-sm font-bold text-slate-500 hover:text-royal-blue transition-colors">
                        Login
                    </Link>
                    <Link to="/signup" className="hidden sm:inline-flex px-4 py-2 bg-royal-blue text-white text-sm font-bold rounded-xl shadow-lg shadow-blue-200 hover:bg-blue-600 transition-colors">
                        Join Now
                    </Link>
                </div>
            )}

            {/* Mobile Menu Button */}
             <button 
                className="md:hidden p-2 text-slate-500 hover:text-royal-blue"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
             >
                <span className="material-icons-round">menu</span>
             </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 p-4 absolute w-full shadow-lg z-50">
           <div className="flex flex-col space-y-2">
              <Link to="/quest" onClick={() => setMobileMenuOpen(false)} className="px-4 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50 rounded-xl">New Quest</Link>
              <Link to="/dashboard" onClick={() => setMobileMenuOpen(false)} className="px-4 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50 rounded-xl">Dashboard</Link>
              {!currentUser && (
                  <div className="pt-2 border-t border-slate-100 mt-2 flex flex-col gap-2">
                      <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="px-4 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50 rounded-xl text-center">Login</Link>
                      <Link to="/signup" onClick={() => setMobileMenuOpen(false)} className="px-4 py-3 text-sm font-bold text-white bg-royal-blue rounded-xl text-center shadow-lg">Join Now</Link>
                  </div>
              )}
              {currentUser && (
                  <>
                    <Link to="/profile" onClick={() => setMobileMenuOpen(false)} className="px-4 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50 rounded-xl flex items-center gap-2">
                       <span className="material-icons-round">badge</span> My Profile
                   </Link>
                   <button onClick={() => { handleLogout(); setMobileMenuOpen(false); }} className="w-full text-left px-4 py-3 text-sm font-bold text-red-500 hover:bg-red-50 rounded-xl flex items-center gap-2">
                       <span className="material-icons-round">logout</span> Logout
                   </button>
                  </>
              )}
           </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;