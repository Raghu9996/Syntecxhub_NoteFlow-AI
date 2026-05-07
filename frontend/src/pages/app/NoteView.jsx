import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  RiArrowLeftLine, RiEditLine, RiDeleteBinLine, RiArchiveLine,
  RiPushpin2Fill, RiHeartFill, RiTimeLine, RiFileTextLine,
  RiSparkling2Line, RiEyeLine, RiPushpin2Line, RiHeartLine, RiShareLine
} from 'react-icons/ri';
import api from '../../api/axios';
import { useNotes } from '../../context/NotesContext';
import toast from 'react-hot-toast';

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

// Simple markdown renderer
const renderMarkdown = (content) => {
  if (!content) return '';
  return content
    .replace(/^# (.+)$/gm, '<h1 class="text-4xl font-bold mb-6 mt-10">$1</h1>')
    .replace(/^## (.+)$/gm, '<h2 class="text-2xl font-bold mb-4 mt-8">$1</h2>')
    .replace(/^### (.+)$/gm, '<h3 class="text-xl font-bold mb-3 mt-6">$1</h3>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/_(.+?)_/g, '<em>$1</em>')
    .replace(/`(.+?)`/g, '<code class="bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded text-sm font-mono">$1</code>')
    .replace(/^> (.+)$/gm, '<blockquote class="border-l-4 border-indigo-500 pl-4 italic text-slate-500 mb-6">$1</blockquote>')
    .replace(/^- (.+)$/gm, '<li class="ml-4 mb-2">$1</li>')
    .replace(/^\d+\. (.+)$/gm, '<li class="ml-4 mb-2">$1</li>')
    .replace(/\n\n/g, '</p><p class="mb-4">')
    .replace(/^(?!<[h1-6ulpbcae])(.+)$/gm, '<p class="mb-4">$1</p>');
};

export default function NoteView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { deleteNote, togglePin, toggleFavorite, archiveNote } = useNotes();
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNote = async () => {
      try {
        const { data } = await api.get(`/notes/${id}`);
        setNote(data.data);
      } catch {
        toast.error('Note not found');
        navigate('/dashboard');
      } finally {
        setLoading(false);
      }
    };
    fetchNote();
  }, [id]);

  if (loading) {
    return (
      <div className="p-10 max-w-4xl mx-auto space-y-8 animate-pulse">
        <div className="h-8 w-32 bg-slate-100 dark:bg-slate-800 rounded-2xl" />
        <div className="h-64 w-full bg-slate-100 dark:bg-slate-800 rounded-[3rem]" />
        <div className="h-16 w-3/4 bg-slate-100 dark:bg-slate-800 rounded-2xl" />
        <div className="space-y-4">
           <div className="h-4 w-full bg-slate-100 dark:bg-slate-800 rounded-full" />
           <div className="h-4 w-5/6 bg-slate-100 dark:bg-slate-800 rounded-full" />
           <div className="h-4 w-4/6 bg-slate-100 dark:bg-slate-800 rounded-full" />
        </div>
      </div>
    );
  }

  if (!note) return null;

  const handleAction = async (fn, msg) => {
    await fn(note._id);
    setNote(prev => ({ ...prev, [msg]: !prev[msg] }));
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pb-20">
      {/* Header Sticky Action Bar */}
      <div className="sticky top-0 z-40 px-6 py-4 flex justify-center">
         <div className="w-full max-w-4xl glass-premium rounded-full px-6 py-2.5 flex items-center justify-between border border-white/20 shadow-2xl backdrop-blur-3xl">
            <button onClick={() => navigate(-1)} className="p-2.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-all text-slate-500">
               <RiArrowLeftLine size={20} />
            </button>
            <div className="flex items-center gap-2">
               <button onClick={() => handleAction(togglePin, 'isPinned')} className={`p-2.5 rounded-full transition-all ${note.isPinned ? 'bg-indigo-50 text-indigo-600' : 'text-slate-400 hover:bg-slate-100'}`}>
                  {note.isPinned ? <RiPushpin2Fill size={18} /> : <RiPushpin2Line size={18} />}
               </button>
               <button onClick={() => handleAction(toggleFavorite, 'isFavorite')} className={`p-2.5 rounded-full transition-all ${note.isFavorite ? 'bg-rose-50 text-rose-500' : 'text-slate-400 hover:bg-slate-100'}`}>
                  {note.isFavorite ? <RiHeartFill size={18} /> : <RiHeartLine size={18} />}
               </button>
               <div className="h-6 w-px bg-slate-100 dark:bg-slate-800 mx-2" />
               <Link to={`/notes/${id}/edit`} className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-6 py-2 rounded-full text-xs font-black shadow-xl hover:scale-105 active:scale-95 transition-all">
                  Edit Note
               </Link>
               <button onClick={() => deleteNote(note._id).then(() => navigate('/dashboard'))} className="p-2.5 rounded-full text-slate-400 hover:text-rose-500 hover:bg-rose-50 transition-all">
                  <RiDeleteBinLine size={18} />
               </button>
            </div>
         </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 mt-12">
         {/* Cover Area */}
         {note.coverImage && (
           <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="mb-12 rounded-[3.5rem] overflow-hidden h-[400px] shadow-2xl border border-slate-100 dark:border-slate-800 relative group">
              <img src={note.coverImage} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent" />
           </motion.div>
         )}

         {/* Meta Header */}
         <div className="mb-10 text-center">
            <div className="flex items-center justify-center gap-3 mb-6">
               <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] border ${categoryColors[note.category]}`}>
                  {note.category}
               </span>
               <span className="text-slate-400 text-xs font-bold">•</span>
               <span className="text-slate-400 text-[10px] font-black uppercase tracking-widest">{new Date(note.updatedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
            </div>
            <h1 className="font-display text-5xl md:text-7xl text-slate-900 dark:text-white leading-[0.95] tracking-tighter mb-8 text-balance">
               {note.title}
            </h1>
            <div className="flex items-center justify-center gap-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">
               <span className="flex items-center gap-2"><RiFileTextLine className="text-indigo-500" /> {note.wordCount || 0} words</span>
               <span className="flex items-center gap-2"><RiTimeLine className="text-indigo-500" /> {note.readingTime || 1} min read</span>
               <span className="flex items-center gap-2"><RiEyeLine className="text-indigo-500" /> {note.viewCount || 0} views</span>
            </div>
         </div>

         {/* AI Summary Box */}
         {note.aiSummary && (
           <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="mb-16 p-10 bg-indigo-50/50 dark:bg-indigo-500/5 border border-indigo-100 dark:border-indigo-500/20 rounded-[2.5rem] relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:rotate-12 transition-transform">
                 <RiSparkling2Line size={60} className="text-indigo-600" />
              </div>
              <div className="relative z-10">
                 <div className="flex items-center gap-3 mb-4">
                    <RiSparkling2Line className="text-indigo-600 animate-pulse" />
                    <span className="text-xs font-black text-indigo-600 uppercase tracking-widest">AI Intelligence Summary</span>
                 </div>
                 <p className="text-slate-600 dark:text-slate-300 text-lg leading-relaxed font-medium">
                    {note.aiSummary}
                 </p>
              </div>
           </motion.div>
         )}

         {/* Tags */}
         {note.tags?.length > 0 && (
           <div className="flex flex-wrap gap-2 mb-12 justify-center">
              {note.tags.map(tag => (
                <span key={tag} className="text-[10px] font-bold uppercase tracking-wider px-4 py-2 bg-slate-50 dark:bg-slate-900 text-slate-500 dark:text-slate-400 rounded-xl border border-slate-100 dark:border-slate-800 hover:border-indigo-500/30 transition-all cursor-default">
                   #{tag}
                </span>
              ))}
           </div>
         )}

         {/* Note Body */}
         <div className="relative">
            <div className="absolute -left-10 top-0 bottom-0 w-px bg-slate-100 dark:bg-slate-800 hidden lg:block" />
            <div 
               className="note-content prose prose-slate dark:prose-invert max-w-none text-slate-700 dark:text-slate-300 text-lg leading-relaxed font-medium"
               dangerouslySetInnerHTML={{ __html: renderMarkdown(note.content) || '<p class="text-slate-400 italic">This note is currently empty.</p>' }}
            />
         </div>

         {/* Footer Actions */}
         <div className="mt-20 pt-10 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-6">
            <p className="text-xs font-bold text-slate-400">© AIIMS Digital Seva Portal · Patient Records</p>
            <div className="flex items-center gap-4">
               <button className="flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-indigo-600 transition-all">
                  <RiShareLine /> Share Insight
               </button>
               <button onClick={() => archiveNote(note._id).then(() => navigate('/dashboard'))} className="flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-indigo-600 transition-all">
                  <RiArchiveLine /> Archive Note
               </button>
            </div>
         </div>
      </div>
    </motion.div>
  );
}
