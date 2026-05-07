import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  RiAddLine, RiGridLine, RiListCheck, RiSparkling2Line,
  RiFileTextLine, RiPushpin2Fill, RiHeartLine,
  RiArrowRightLine, RiFilter3Line, RiLayoutGridLine, RiLayoutRowLine
} from 'react-icons/ri';
import { useNotes } from '../../context/NotesContext';
import { useAuth } from '../../context/AuthContext';
import NoteCard from '../../components/notes/NoteCard';
import NotesSkeleton from '../../components/ui/NotesSkeleton';
import EmptyState from '../../components/ui/EmptyState';

const CATEGORIES = ['All', 'General', 'Work', 'Personal', 'Ideas', 'Research', 'Todo', 'Journal', 'Study'];

export default function Dashboard() {
  const { user } = useAuth();
  const { notes, loading, pagination, fetchNotes } = useNotes();
  const [searchParams] = useSearchParams();
  const [viewMode, setViewMode] = useState('grid');
  const [activeCategory, setActiveCategory] = useState(searchParams.get('category') || 'All');
  const [page, setPage] = useState(1);

  useEffect(() => {
    const params = { page, limit: 12 };
    if (activeCategory !== 'All') params.category = activeCategory;
    fetchNotes(params);
  }, [activeCategory, page]);

  const pinnedNotes = notes.filter(n => n.isPinned);
  const regularNotes = notes.filter(n => !n.isPinned);
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  return (
    <div className="space-y-12 pb-20">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
           <p className="text-[10px] font-black text-indigo-500 uppercase tracking-[0.3em] mb-3">Workspace Dashboard</p>
           <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
             {greeting}, <span className="text-indigo-500 italic">{user?.name?.split(' ')[0]}</span>
           </h1>
           <p className="text-slate-500 dark:text-slate-400 mt-2 font-medium">You have {pagination.total} notes stored in your neural net.</p>
        </div>
        <Link to="/notes/new" className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-8 py-4 rounded-2xl font-bold shadow-2xl hover:scale-105 active:scale-95 transition-all flex items-center gap-2 self-start">
           <RiAddLine size={20} /> Create New Note
        </Link>
      </div>

      {/* Premium Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Notes', value: pagination.total, icon: RiFileTextLine, color: 'text-indigo-600', bg: 'bg-indigo-50 dark:bg-indigo-500/10' },
          { label: 'Pinned Ideas', value: pinnedNotes.length, icon: RiPushpin2Fill, color: 'text-amber-600', bg: 'bg-amber-50 dark:bg-amber-500/10' },
          { label: 'Favorites', value: notes.filter(n => n.isFavorite).length, icon: RiHeartLine, color: 'text-rose-600', bg: 'bg-rose-50 dark:bg-rose-500/10' },
          { label: 'AI Insights', value: 'Active', icon: RiSparkling2Line, color: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-500/10' },
        ].map(({ label, value, icon: Icon, color, bg }) => (
          <motion.div 
            whileHover={{ y: -5 }}
            key={label} 
            className="bg-white dark:bg-slate-900 p-6 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-sm flex items-center gap-6 group transition-all"
          >
            <div className={`w-16 h-16 ${bg} rounded-2xl flex items-center justify-center transition-transform group-hover:rotate-6`}>
               <Icon className={`${color} text-2xl`} />
            </div>
            <div>
               <p className="text-2xl font-black text-slate-900 dark:text-white leading-none mb-1">{value}</p>
               <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{label}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Filters & View Toggle */}
      <div className="flex flex-col lg:flex-row items-center justify-between gap-6 border-b border-slate-100 dark:border-slate-800 pb-8">
        <div className="flex items-center gap-4 overflow-x-auto w-full lg:w-auto pb-4 lg:pb-0 scrollbar-none">
           <RiFilter3Line className="text-slate-400 flex-shrink-0" />
           {CATEGORIES.map(cat => (
             <button
               key={cat}
               onClick={() => { setActiveCategory(cat); setPage(1); }}
               className={`px-5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                 activeCategory === cat
                 ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30'
                 : 'bg-slate-100 dark:bg-slate-900 text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-800'
               }`}
             >
               {cat}
             </button>
           ))}
        </div>

        <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-900 p-1 rounded-2xl">
           <button onClick={() => setViewMode('grid')} className={`p-2 rounded-xl transition-all ${viewMode === 'grid' ? 'bg-white dark:bg-slate-800 text-indigo-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}>
              <RiLayoutGridLine size={18} />
           </button>
           <button onClick={() => setViewMode('list')} className={`p-2 rounded-xl transition-all ${viewMode === 'list' ? 'bg-white dark:bg-slate-800 text-indigo-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}>
              <RiLayoutRowLine size={18} />
           </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="relative">
        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
               <NotesSkeleton viewMode={viewMode} />
            </motion.div>
          ) : notes.length === 0 ? (
            <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <EmptyState
                icon={<RiSparkling2Line className="text-6xl text-indigo-200 mb-6" />}
                title="Your space is quiet..."
                description="Start by capturing your first brilliant idea."
                action={<Link to="/notes/new" className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold inline-block mt-4">Create Note</Link>}
              />
            </motion.div>
          ) : (
            <motion.div key="content" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-12">
               {/* Pinned Section */}
               {pinnedNotes.length > 0 && (
                 <div>
                    <div className="flex items-center gap-3 mb-6">
                       <RiPushpin2Fill className="text-indigo-500" />
                       <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Pinned Insights</h3>
                    </div>
                    <div className={viewMode === 'grid' ? "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6" : "space-y-4"}>
                       {pinnedNotes.map(note => <NoteCard key={note._id} note={note} viewMode={viewMode} />)}
                    </div>
                 </div>
               )}

               {/* All Notes Section */}
               <div>
                  <div className="flex items-center gap-3 mb-6">
                     <RiFileTextLine className="text-slate-400" />
                     <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">
                       {pinnedNotes.length > 0 ? 'Other Notes' : 'Recent Collections'}
                     </h3>
                  </div>
                  <div className={viewMode === 'grid' ? "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6" : "space-y-4"}>
                     {regularNotes.map(note => <NoteCard key={note._id} note={note} viewMode={viewMode} />)}
                  </div>
               </div>

               {/* Pagination */}
               {pagination.totalPages > 1 && (
                 <div className="flex items-center justify-center gap-4 pt-10">
                    <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-900 text-slate-500 disabled:opacity-30 transition-all hover:bg-slate-200">
                       <RiArrowRightLine className="rotate-180" />
                    </button>
                    <span className="text-xs font-bold text-slate-400">Page {page} of {pagination.totalPages}</span>
                    <button onClick={() => setPage(p => Math.min(pagination.totalPages, p + 1))} disabled={page === pagination.totalPages} className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-900 text-slate-500 disabled:opacity-30 transition-all hover:bg-slate-200">
                       <RiArrowRightLine />
                    </button>
                 </div>
               )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
