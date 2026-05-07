import { useState, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RiSearchLine, RiCloseLine, RiLoader4Line } from 'react-icons/ri';
import api from '../../api/axios';
import NoteCard from '../../components/notes/NoteCard';
import EmptyState from '../../components/ui/EmptyState';

const useDebounce = (fn, delay) => {
  const timer = useRef(null);
  return useCallback((...args) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => fn(...args), delay);
  }, [fn, delay]);
};

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [total, setTotal] = useState(0);

  const search = useCallback(async (q) => {
    if (!q.trim() || q.length < 2) {
      setResults([]);
      setSearched(false);
      return;
    }
    setLoading(true);
    setSearched(true);
    try {
      const { data } = await api.get('/search', { params: { q, limit: 20 } });
      setResults(data.data);
      setTotal(data.total);
    } catch {
      setResults([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const debouncedSearch = useDebounce(search, 400);

  const handleChange = (e) => {
    const val = e.target.value;
    setQuery(val);
    debouncedSearch(val);
  };

  const clear = () => {
    setQuery('');
    setResults([]);
    setSearched(false);
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="font-display text-3xl text-[var(--text-primary)] mb-6 tracking-tight">Search Notes</h1>

        {/* Search input */}
        <div className="relative">
          <RiSearchLine className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-secondary)] text-xl" />
          <input
            type="text"
            value={query}
            onChange={handleChange}
            placeholder="Search by title, content, tags, or category..."
            autoFocus
            className="w-full bg-[var(--input-bg)] border border-[var(--border-color)] focus:border-brand-500 rounded-2xl pl-12 pr-12 py-4 text-[var(--text-primary)] placeholder-[var(--text-secondary)] focus:outline-none focus:ring-1 focus:ring-brand-500 transition-all text-base shadow-sm"
          />
          <div className="absolute right-4 top-1/2 -translate-y-1/2">
            {loading ? (
              <RiLoader4Line className="text-brand-400 text-xl animate-spin" />
            ) : query ? (
              <button onClick={clear} className="text-[var(--text-secondary)] hover:text-brand-600 transition-colors">
                <RiCloseLine className="text-xl" />
              </button>
            ) : null}
          </div>
        </div>

        {/* Search hints */}
        {!searched && (
          <div className="mt-4 flex flex-wrap gap-2">
            {['work', 'ideas', 'todo', 'research', 'journal'].map(hint => (
              <button key={hint} onClick={() => { setQuery(hint); search(hint); }}
                className="text-[10px] font-bold uppercase tracking-wider px-4 py-2 bg-[var(--input-bg)] border border-[var(--border-color)] text-[var(--text-secondary)] hover:text-brand-600 hover:border-brand-600/40 rounded-full transition-all shadow-sm">
                {hint}
              </button>
            ))}
          </div>
        )}
      </motion.div>

      {/* Results */}
      <AnimatePresence mode="wait">
        {searched && !loading && (
          <motion.div key="results" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {results.length > 0 ? (
              <>
                <p className="text-[var(--text-secondary)] text-sm mb-5 font-medium">
                  Found <span className="text-[var(--text-primary)] font-bold">{total}</span> result{total !== 1 ? 's' : ''} for
                  <span className="text-brand-600 font-bold"> "{query}"</span>
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {results.map(note => <NoteCard key={note._id} note={note} viewMode="grid" />)}
                </div>
              </>
            ) : (
              <EmptyState
                icon={<RiSearchLine className="text-5xl text-dark-400" />}
                title="No results found"
                description={`No notes match "${query}". Try different keywords.`}
              />
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
