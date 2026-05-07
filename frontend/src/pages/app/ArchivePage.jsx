import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RiArchiveLine, RiDeleteBinLine, RiHeartLine, RiRefreshLine, RiDeleteBin2Line } from 'react-icons/ri';
import api from '../../api/axios';
import NoteCard from '../../components/notes/NoteCard';
import EmptyState from '../../components/ui/EmptyState';
import NotesSkeleton from '../../components/ui/NotesSkeleton';
import toast from 'react-hot-toast';

function PageWrapper({ title, icon: Icon, iconClass, children, loading, count }) {
  return (
    <div className="p-6 max-w-7xl mx-auto">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${iconClass}`}>
            <Icon className="text-xl" />
          </div>
          <div>
            <h1 className="font-display text-3xl text-[var(--text-primary)] tracking-tight">{title}</h1>
            {!loading && <p className="text-[var(--text-secondary)] text-sm font-medium">{count} note{count !== 1 ? 's' : ''}</p>}
          </div>
        </div>
      </motion.div>
      {loading ? <NotesSkeleton /> : children}
    </div>
  );
}

export function ArchivePage() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/notes/archived').then(({ data }) => setNotes(data.data)).finally(() => setLoading(false));
  }, []);

  const unarchive = async (id) => {
    await api.put(`/notes/${id}/archive`);
    setNotes(n => n.filter(note => note._id !== id));
    toast.success('Note unarchived');
  };

  return (
    <PageWrapper title="Archive" icon={RiArchiveLine} iconClass="bg-blue-500/15 text-blue-400" loading={loading} count={notes.length}>
      {notes.length === 0 ? (
        <EmptyState icon={<RiArchiveLine className="text-5xl text-[var(--text-secondary)]" />} title="No archived notes" description="Notes you archive will appear here." />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          <AnimatePresence>
            {notes.map(note => (
              <div key={note._id} className="relative group">
                <NoteCard note={note} viewMode="grid" />
                <button onClick={() => unarchive(note._id)}
                  className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity bg-[var(--card-bg)] border border-[var(--border-color)] hover:border-brand-600 text-[var(--text-primary)] hover:text-brand-600 rounded-lg p-2 text-xs flex items-center gap-2 z-10 shadow-lg">
                  <RiRefreshLine /> Restore
                </button>
              </div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </PageWrapper>
  );
}

export function TrashPage() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/notes/trash').then(({ data }) => setNotes(data.data)).finally(() => setLoading(false));
  }, []);

  const restore = async (id) => {
    await api.put(`/notes/${id}/restore`);
    setNotes(n => n.filter(note => note._id !== id));
    toast.success('Note restored');
  };

  const permanentDelete = async (id) => {
    if (!confirm('Permanently delete this note? This cannot be undone.')) return;
    await api.delete(`/notes/${id}/permanent`);
    setNotes(n => n.filter(note => note._id !== id));
    toast.success('Note permanently deleted');
  };

  return (
    <PageWrapper title="Trash" icon={RiDeleteBinLine} iconClass="bg-rose-500/15 text-rose-400" loading={loading} count={notes.length}>
      {notes.length === 0 ? (
        <EmptyState icon={<RiDeleteBinLine className="text-5xl text-[var(--text-secondary)]" />} title="Trash is empty" description="Deleted notes will appear here. They're automatically purged after 30 days." />
      ) : (
        <>
          <div className="mb-4 p-3 bg-rose-500/10 border border-rose-500/20 rounded-xl">
            <p className="text-rose-400 text-xs">⚠️ Notes in trash are automatically deleted after 30 days.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            <AnimatePresence>
              {notes.map(note => (
                <div key={note._id} className="relative group opacity-75 hover:opacity-100 transition-opacity">
                  <NoteCard note={note} viewMode="grid" />
                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1 z-10">
                    <button onClick={() => restore(note._id)}
                      className="bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg p-1.5 text-xs flex items-center gap-1">
                      <RiRefreshLine />
                    </button>
                    <button onClick={() => permanentDelete(note._id)}
                      className="bg-rose-600 hover:bg-rose-500 text-white rounded-lg p-1.5 text-xs flex items-center gap-1">
                      <RiDeleteBin2Line />
                    </button>
                  </div>
                </div>
              ))}
            </AnimatePresence>
          </div>
        </>
      )}
    </PageWrapper>
  );
}

export function FavoritesPage() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/notes/favorites').then(({ data }) => setNotes(data.data)).finally(() => setLoading(false));
  }, []);

  return (
    <PageWrapper title="Favorites" icon={RiHeartLine} iconClass="bg-rose-500/15 text-rose-400" loading={loading} count={notes.length}>
      {notes.length === 0 ? (
        <EmptyState icon={<RiHeartLine className="text-5xl text-[var(--text-secondary)]" />} title="No favorites yet" description="Heart a note to add it to your favorites collection." />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {notes.map(note => <NoteCard key={note._id} note={note} viewMode="grid" />)}
        </div>
      )}
    </PageWrapper>
  );
}

export default ArchivePage;
