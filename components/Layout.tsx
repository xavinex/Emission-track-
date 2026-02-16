import React, { useState } from 'react';
import { useAppState } from '../state/store';
import { UserRole } from '../types';
import { LogOut, LayoutDashboard, Database, Activity, ShieldCheck, Map, Users, FileBarChart, Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const NavItem: React.FC<{ to: string; icon: any; label: string; active: boolean; onClick?: () => void }> = ({ to, icon: Icon, label, active, onClick }) => (
  <Link 
    to={to} 
    onClick={onClick}
    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${active ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-200' : 'text-slate-600 hover:bg-slate-100'}`}
  >
    <Icon size={20} />
    <span className="font-semibold text-sm">{label}</span>
  </Link>
);

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { currentUser, logout } = useAppState();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  if (!currentUser) return <>{children}</>;

  const canAccess = (roles: UserRole[]) => roles.includes(currentUser.role);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Mobile Top Bar */}
      <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-white border-b border-slate-200 z-[60] flex items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center text-white font-bold">P</div>
          <h1 className="font-bold text-slate-900 text-sm">Pak-EmissionTrack</h1>
        </div>
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Backdrop */}
      {isMenuOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 lg:hidden"
          onClick={closeMenu}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-72 bg-white border-r border-slate-200 flex flex-col transform transition-transform duration-300 ease-in-out
        ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 lg:z-30
      `}>
        <div className="p-6 border-b border-slate-100 hidden lg:block">
          <div className="flex items-center gap-3 mb-1">
            <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-emerald-100">P</div>
            <div>
              <h1 className="font-bold text-slate-900 leading-tight">Pak-EmissionTrack</h1>
              <p className="text-[10px] text-slate-400 uppercase tracking-widest font-black">National Inventory</p>
            </div>
          </div>
        </div>

        {/* Mobile Header in Sidebar */}
        <div className="p-6 border-b border-slate-100 lg:hidden flex justify-between items-center">
           <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Navigation</span>
           <button onClick={closeMenu} className="text-slate-400 hover:text-slate-600"><X size={20}/></button>
        </div>

        <nav className="flex-1 p-4 flex flex-col gap-1 overflow-y-auto">
          <NavItem to="/" icon={LayoutDashboard} label="Dashboard" active={location.pathname === '/'} onClick={closeMenu} />
          
          {canAccess([UserRole.FOCAL_PERSON, UserRole.ADMIN]) && (
            <NavItem to="/upload" icon={Database} label="Data Ingestion" active={location.pathname === '/upload'} onClick={closeMenu} />
          )}

          {canAccess([UserRole.TECHNICAL_REVIEWER, UserRole.ADMIN]) && (
            <NavItem to="/review" icon={ShieldCheck} label="Quality Assurance" active={location.pathname === '/review'} onClick={closeMenu} />
          )}

          {canAccess([UserRole.INVENTORY_MANAGER, UserRole.ADMIN]) && (
            <NavItem to="/runs" icon={Activity} label="Inventory Runs" active={location.pathname === '/runs'} onClick={closeMenu} />
          )}

          {canAccess([UserRole.ADMIN]) && (
            <NavItem to="/master-data" icon={Users} label="Master Data" active={location.pathname === '/master-data'} onClick={closeMenu} />
          )}

          <NavItem to="/gis" icon={Map} label="GIS Explorer" active={location.pathname === '/gis'} onClick={closeMenu} />
          <NavItem to="/reports" icon={FileBarChart} label="Reports" active={location.pathname === '/reports'} onClick={closeMenu} />
        </nav>

        <div className="p-4 border-t border-slate-100">
          <div className="bg-slate-50 rounded-2xl p-4 mb-3 border border-slate-100">
            <p className="text-xs font-bold text-slate-900 truncate">{currentUser.name}</p>
            <p className="text-[10px] text-slate-500 uppercase font-black tracking-tighter mt-0.5">{currentUser.role.replace('_', ' ')}</p>
          </div>
          <button 
            onClick={() => { logout(); closeMenu(); }}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 text-red-600 hover:bg-red-50 rounded-xl transition-all text-sm font-bold border border-transparent hover:border-red-100"
          >
            <LogOut size={18} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 lg:ml-72 p-4 md:p-8 pt-24 lg:pt-8 w-full overflow-x-hidden">
        <div className="max-w-6xl mx-auto w-full">
          {children}
        </div>
      </main>
    </div>
  );
};