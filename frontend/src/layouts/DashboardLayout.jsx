import { useState, useEffect } from 'react';
import { Outlet, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  RiDashboardLine, RiSearchLine, RiArchiveLine, RiDeleteBinLine,
  RiHeartLine, RiBarChartLine, RiUserLine, RiAddLine, RiMenu3Line,
  RiCloseLine, RiLogoutBoxLine, RiMoonLine, RiSunLine, RiSparkling2Line,
  RiSettings4Line, RiNotification3Line
} from 'react-icons/ri';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

const navItems = [
  { to: '/dashboard', icon: RiDashboardLine, label: 'Insights' },
  { to: '/search', icon: RiSearchLine, label: 'Search' },
  { to: '/favorites', icon: RiHeartLine, label: 'Favorites' },
  { to: '/archive', icon: RiArchiveLine, label: 'Archive' },
  { to: '/trash', icon: RiDeleteBinLine, label: 'Trash' },
  { to: '/analytics', icon: RiBarChartLine, label: 'Analytics' },
];

export default function DashboardLayout() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  useEffect(() => {
    setMobileSidebarOpen(false);
  }, [location]);

  const SidebarContent = () => (
    <div className="flex flex-col h-full p-4">
      {/* Brand */}
      <div className="flex items-center gap-3 px-3 py-6 mb-4">
        <div className="w-10 h-10 rounded-2xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
          <RiSparkling2Line className="text-white text-xl" />
        </div>
        <AnimatePresence>
          {sidebarOpen && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="overflow-hidden whitespace-nowrap"
            >
              <h1 className="font-bold text-lg tracking-tight text-slate-900 dark:text-white">NoteFlow <span className="text-indigo-500">AI</span></h1>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Workspace</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Nav Groups */}
      <div className="flex-1 space-y-8">
        <div>
          <p className={`text-[10px] font-black text-slate-400 uppercase tracking-widest px-4 mb-4 transition-opacity duration-300 ${sidebarOpen ? 'opacity-100' : 'opacity-0'}`}>
            Main Menu
          </p>
          <div className="space-y-1">
            {navItems.map(({ to, icon: Icon, label }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-300 group ${
                    isActive 
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/25' 
                    : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                  }`
                }
              >
                <Icon className={`text-xl flex-shrink-0 transition-transform group-hover:scale-110`} />
                <AnimatePresence>
                  {sidebarOpen && (
                    <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-sm font-bold whitespace-nowrap">
                      {label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </NavLink>
            ))}
          </div>
        </div>

        <div>
          <p className={`text-[10px] font-black text-slate-400 uppercase tracking-widest px-4 mb-4 transition-opacity duration-300 ${sidebarOpen ? 'opacity-100' : 'opacity-0'}`}>
            Actions
          </p>
          <button
            onClick={() => navigate('/notes/new')}
            className="w-full flex items-center gap-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 p-4 rounded-[1.5rem] shadow-xl hover:scale-[1.02] active:scale-95 transition-all group overflow-hidden relative"
          >
            <RiAddLine className="text-xl flex-shrink-0 relative z-10" />
            {sidebarOpen && <span className="text-sm font-bold relative z-10">New Note</span>}
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>
        </div>
      </div>

      {/* Footer / User */}
      <div className="mt-auto pt-6 border-t border-slate-100 dark:border-slate-800">
        <div className="flex flex-col gap-2">
           <button onClick={toggleTheme} className="flex items-center gap-3 px-4 py-3 rounded-2xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all">
             {theme === 'dark' ? <RiSunLine className="text-xl" /> : <RiMoonLine className="text-xl" />}
             {sidebarOpen && <span className="text-sm font-bold">Theme</span>}
           </button>
           
           <div className={`p-2 rounded-3xl transition-all ${sidebarOpen ? 'bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800' : ''}`}>
              <NavLink to="/profile" className="flex items-center gap-3 p-2 rounded-2xl hover:bg-white dark:hover:bg-slate-800 transition-all group">
                <div className="w-8 h-8 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center font-black text-xs flex-shrink-0 border border-indigo-200">
                  {user?.name?.charAt(0).toUpperCase()}
                </div>
                {sidebarOpen && (
                  <div className="overflow-hidden flex-1">
                    <p className="text-xs font-bold text-slate-900 dark:text-white truncate">{user?.name}</p>
                    <p className="text-[10px] text-slate-400 truncate">{user?.email}</p>
                  </div>
                )}
              </NavLink>
              {sidebarOpen && (
                <button onClick={logout} className="w-full flex items-center gap-3 px-4 py-2 mt-2 text-rose-500 hover:bg-rose-50 rounded-xl transition-all text-xs font-bold">
                  <RiLogoutBoxLine /> Sign Out
                </button>
              )}
           </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-white dark:bg-slate-950 overflow-hidden font-sans transition-colors duration-500">
      {/* Desktop Sidebar */}
      <motion.aside
        animate={{ width: sidebarOpen ? 280 : 88 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="hidden lg:block border-r border-slate-100 dark:border-slate-900 bg-white dark:bg-slate-950 relative z-40"
      >
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="absolute -right-3 top-10 w-6 h-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-full flex items-center justify-center text-slate-400 hover:text-indigo-600 shadow-sm z-50 transition-colors"
        >
          {sidebarOpen ? <RiCloseLine size={12} /> : <RiMenu3Line size={12} />}
        </button>
        <SidebarContent />
      </motion.aside>

      {/* Main Area */}
      <div className="flex-1 flex flex-col min-w-0 relative">
        {/* Top Header */}
        <header className="h-20 flex items-center justify-between px-8 bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl border-b border-slate-100 dark:border-slate-900 z-30">
          <div className="flex items-center gap-4">
             <button onClick={() => setMobileSidebarOpen(true)} className="lg:hidden p-2 text-slate-500">
                <RiMenu3Line size={24} />
             </button>
             <h2 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">
               {location.pathname === '/dashboard' ? 'Overview' : location.pathname.split('/').pop().charAt(0).toUpperCase() + location.pathname.split('/').pop().slice(1)}
             </h2>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center bg-slate-100 dark:bg-slate-900 rounded-2xl px-4 py-2 border border-slate-200 dark:border-slate-800">
               <RiSearchLine className="text-slate-400 mr-2" />
               <input type="text" placeholder="Search anything..." className="bg-transparent border-none outline-none text-sm w-48 text-slate-900 dark:text-white" />
            </div>
            <button className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-indigo-600 transition-colors">
               <RiNotification3Line size={20} />
            </button>
            <button className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-indigo-600 transition-colors">
               <RiSettings4Line size={20} />
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-8 bg-slate-50/30 dark:bg-transparent">
          <div className="max-w-6xl mx-auto animate-fade-in">
             <Outlet />
          </div>
        </main>
      </div>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {mobileSidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[60] lg:hidden"
              onClick={() => setMobileSidebarOpen(false)}
            />
            <motion.aside
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed left-0 top-0 bottom-0 w-72 bg-white dark:bg-slate-950 z-[70] lg:hidden"
            >
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
