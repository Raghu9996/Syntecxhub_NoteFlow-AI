import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../api/axios';
import NoteEditor from '../../components/notes/NoteEditor';
import NotesSkeleton from '../../components/ui/NotesSkeleton';
import toast from 'react-hot-toast';

export default function EditNote() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNote = async () => {
      try {
        const { data } = await api.get(`/notes/${id}`);
        setNote(data.data);
      } catch (err) {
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
      <div className="p-6">
        <div className="max-w-4xl mx-auto">
          <div className="skeleton h-10 w-48 rounded-xl mb-8" />
          <div className="skeleton h-14 w-3/4 rounded-xl mb-6" />
          <div className="space-y-3">
            {[1,2,3,4,5].map(i => <div key={i} className="skeleton h-5 rounded-lg" style={{ width: `${Math.random()*40+60}%` }} />)}
          </div>
        </div>
      </div>
    );
  }

  return <NoteEditor mode="edit" initialData={note} />;
}
