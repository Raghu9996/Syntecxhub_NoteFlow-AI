import { createContext, useContext, useState, useCallback } from 'react';
import api from '../api/axios';
import toast from 'react-hot-toast';

const NotesContext = createContext(null);

export const NotesProvider = ({ children }) => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState({ total: 0, totalPages: 1, currentPage: 1 });

  const fetchNotes = useCallback(async (params = {}) => {
    setLoading(true);
    try {
      const { data } = await api.get('/notes', { params });
      setNotes(data.data);
      setPagination({ total: data.total, totalPages: data.totalPages, currentPage: data.currentPage });
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to load notes');
    } finally {
      setLoading(false);
    }
  }, []);

  const createNote = useCallback(async (noteData) => {
    const { data } = await api.post('/notes', noteData);
    setNotes((prev) => [data.data, ...prev]);
    toast.success('Note created!');
    return data.data;
  }, []);

  const updateNote = useCallback(async (id, noteData) => {
    const { data } = await api.put(`/notes/${id}`, noteData);
    setNotes((prev) => prev.map((n) => (n._id === id ? data.data : n)));
    toast.success('Note saved');
    return data.data;
  }, []);

  const deleteNote = useCallback(async (id) => {
    await api.delete(`/notes/${id}`);
    setNotes((prev) => prev.filter((n) => n._id !== id));
    toast.success('Note moved to trash');
  }, []);

  const togglePin = useCallback(async (id) => {
    const { data } = await api.put(`/notes/${id}/pin`);
    setNotes((prev) => prev.map((n) => (n._id === id ? data.data : n)));
  }, []);

  const toggleFavorite = useCallback(async (id) => {
    const { data } = await api.put(`/notes/${id}/favorite`);
    setNotes((prev) => prev.map((n) => (n._id === id ? data.data : n)));
  }, []);

  const archiveNote = useCallback(async (id) => {
    const { data } = await api.put(`/notes/${id}/archive`);
    setNotes((prev) => prev.filter((n) => n._id !== id));
    toast.success(data.message);
  }, []);

  return (
    <NotesContext.Provider value={{
      notes, loading, pagination,
      fetchNotes, createNote, updateNote, deleteNote,
      togglePin, toggleFavorite, archiveNote,
    }}>
      {children}
    </NotesContext.Provider>
  );
};

export const useNotes = () => {
  const ctx = useContext(NotesContext);
  if (!ctx) throw new Error('useNotes must be used within NotesProvider');
  return ctx;
};
