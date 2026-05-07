import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  RiPushpin2Line, RiPushpin2Fill, RiHeartLine, RiHeartFill,
  RiArchiveLine, RiDeleteBinLine, RiMoreLine, RiEditLine, RiEyeLine,
  RiTimeLine, RiFileTextLine,
} from 'react-icons/ri';
import { useNotes } from '../../context/NotesContext';

const categoryColors = {
  Work: 'bg-indigo-500/10 text-indigo-500 border-indigo-500/20',
  Personal: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
  Ideas: 'bg-amber-500/10 text-amber-500 border-amber-500/20',
  Research: 'bg-purple-500/10 text-purple-500 border-purple-500/20',
  Todo: 'bg-rose-500/10 text-rose-500 border-rose-500/20',
  Study: 'bg-cyan-500/10 text-cyan-500 border-cyan-500/20',
  Journal: 'bg-orange-500/10 text-orange-500 border-orange-500/20',
  General: 'bg-slate-100 text-slate-500 border-slate-200',
};

const formatDate = (date) => {
  const d = new Date(date);
  const now = new Date();
  const diff = now - d;
  if (diff < 60000) return 'just now';
  if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
  if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};

export default function NoteCard({ note, viewMode = 'grid' }) {
  const { togglePin, toggleFavorite, archiveNote, deleteNote } = useNotes();
  const [menuOpen, setMenuOpen] = useState(false);

  if (viewMode === 'list') {
    return (
      <motion.div
        layout
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        className="bg-white dark:bg-slate-900/50 rounded-2xl px-6 py-4 border border-slate-100 dark:border-slate-800 hover:border-indigo-500/30 transition-all duration-300 group flex items-center gap-6"
      >
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-1">
            {note.isPinned && <RiPushpin2Fill className="text-indigo-500 text-xs flex-shrink-0" />}
            <Link to={`/notes/${note._id}`} className="text-slate-900 dark:text-white font-bold hover:text-indigo-500 transition-colors truncate text-sm">
              {note.title}
            </Link>
          </div>
          <p className="text-slate-500 dark:text-slate-400 text-xs truncate font-medium">{note.excerpt || 'No content'}</p>
        </div>
        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border ${categoryColors[note.category]} hidden sm:inline-flex`}>
          {note.category}
        </span>
        <span className="text-slate-400 text-[10px] font-bold flex-shrink-0">{formatDate(note.updatedAt)}</span>
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-all">
          <button onClick={() => togglePin(note._id)} className="p-2 rounded-xl hover:bg-indigo-50 text-slate-400 hover:text-indigo-600 transition-all">
            {note.isPinned ? <RiPushpin2Fill /> : <RiPushpin2Line />}
          </button>
          <button onClick={() => toggleFavorite(note._id)} className="p-2 rounded-xl hover:bg-rose-50 text-slate-400 hover:text-rose-500 transition-all">
            {note.isFavorite ? <RiHeartFill className="text-rose-500" /> : <RiHeartLine />}
          </button>
          <button onClick={() => deleteNote(note._id)} className="p-2 rounded-xl hover:bg-rose-50 text-slate-400 hover:text-rose-500 transition-all">
            <RiDeleteBinLine />
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white dark:bg-slate-900 rounded-[2rem] p-6 border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-2xl hover:shadow-indigo-500/10 hover:-translate-y-1.5 transition-all duration-500 group relative"
      onMouseLeave={() => setMenuOpen(false)}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
           <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${categoryColors[note.category]}`}>
             {note.category}
           </span>
           {note.isPinned && <RiPushpin2Fill className="text-indigo-500 text-sm" />}
        </div>
        
        <div className="relative">
          <button onClick={() => setMenuOpen(!menuOpen)} className="w-8 h-8 rounded-xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-400 hover:text-indigo-600 transition-all">
            <RiMoreLine />
          </button>
          <AnimatePresence>
            {menuOpen && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} className="absolute right-0 top-10 z-20 w-48 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl shadow-2xl py-2">
                 <Link to={`/notes/${note._id}/edit`} className="flex items-center gap-3 px-4 py-2 text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all"><RiEditLine /> Edit Note</Link>
                 <button onClick={() => archiveNote(note._id)} className="w-full flex items-center gap-3 px-4 py-2 text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all"><RiArchiveLine /> Archive</button>
                 <button onClick={() => deleteNote(note._id)} className="w-full flex items-center gap-3 px-4 py-2 text-xs font-bold text-rose-500 hover:bg-rose-50 transition-all"><RiDeleteBinLine /> Delete</button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Image if any */}
      {note.coverImage && (
        <div className="mb-5 rounded-2xl overflow-hidden h-40 border border-slate-100 dark:border-slate-800">
           <img src={note.coverImage} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
        </div>
      )}

      {/* Content */}
      <Link to={`/notes/${note._id}`}>
        <h3 className="text-slate-900 dark:text-white font-bold text-base leading-tight mb-3 group-hover:text-indigo-500 transition-colors line-clamp-2">
          {note.title}
        </h3>
      </Link>
      <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed mb-6 line-clamp-3 font-medium">
        {note.excerpt || 'No additional content provided for this note...'}
      </p>

      {/* Footer */}
      <div className="flex items-center justify-between pt-5 border-t border-slate-50 dark:border-slate-800">
         <div className="flex items-center gap-2 text-slate-400 text-[10px] font-bold uppercase">
            <RiTimeLine /> {formatDate(note.updatedAt)}
         </div>
         <button onClick={() => toggleFavorite(note._id)} className={`p-2 rounded-xl transition-all ${note.isFavorite ? 'bg-rose-50 text-rose-500 shadow-sm' : 'hover:bg-rose-50 text-slate-300 hover:text-rose-500'}`}>
            {note.isFavorite ? <RiHeartFill /> : <RiHeartLine />}
         </button>
      </div>
    </motion.div>
  );
}
