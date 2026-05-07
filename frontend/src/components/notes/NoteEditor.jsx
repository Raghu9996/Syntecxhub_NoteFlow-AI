import { useState, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  RiSave3Line, RiArrowLeftLine, RiSparkling2Line, RiAddLine,
  RiCloseLine, RiPushpin2Line, RiPushpin2Fill, RiHeartLine, RiHeartFill,
  RiMagicLine, RiLoader4Line, RiImage2Line, RiPriceTag3Line,
} from 'react-icons/ri';
import { useNotes } from '../../context/NotesContext';
import api from '../../api/axios';
import toast from 'react-hot-toast';

const CATEGORIES = ['General', 'Work', 'Personal', 'Ideas', 'Research', 'Todo', 'Journal', 'Study'];
const NOTE_COLORS = [
  '#1e1e2e', '#1a1a2e', '#16213e', '#0f3460', '#1b1b2f',
  '#2d1b69', '#1a1a1a', '#162032', '#1e2d1e', '#2d1e1e',
];

export default function NoteEditor({ initialData = null, mode = 'create' }) {
  const navigate = useNavigate();
  const { createNote, updateNote } = useNotes();
  const textareaRef = useRef(null);

  const [title, setTitle] = useState(initialData?.title || '');
  const [content, setContent] = useState(initialData?.content || '');
  const [category, setCategory] = useState(initialData?.category || 'General');
  const [tags, setTags] = useState(initialData?.tags || []);
  const [tagInput, setTagInput] = useState('');
  const [color, setColor] = useState(initialData?.color || '#1e1e2e');
  const [isPinned, setIsPinned] = useState(initialData?.isPinned || false);
  const [isFavorite, setIsFavorite] = useState(initialData?.isFavorite || false);
  const [saving, setSaving] = useState(false);
  const [aiLoading, setAiLoading] = useState(null);
  const [aiPanel, setAiPanel] = useState(false);
  const [aiSummary, setAiSummary] = useState(initialData?.aiSummary || '');
  const [wordCount, setWordCount] = useState(content.split(/\s+/).filter(Boolean).length);

  const handleContentChange = (e) => {
    const val = e.target.value;
    setContent(val);
    setWordCount(val.split(/\s+/).filter(Boolean).length);
  };

  const addTag = () => {
    const tag = tagInput.trim().toLowerCase().replace(/[^a-z0-9-]/g, '');
    if (tag && !tags.includes(tag) && tags.length < 10) {
      setTags([...tags, tag]);
      setTagInput('');
    }
  };

  const removeTag = (t) => setTags(tags.filter(tag => tag !== t));

  const handleSave = async () => {
    if (!title.trim()) { toast.error('Please add a title'); return; }
    setSaving(true);
    try {
      const data = { title, content, category, tags, color, isPinned, isFavorite, aiSummary };
      if (mode === 'create') {
        const note = await createNote(data);
        navigate(`/notes/${note._id}`);
      } else {
        await updateNote(initialData._id, data);
        navigate(`/notes/${initialData._id}`);
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to save note');
    } finally {
      setSaving(false);
    }
  };

  const callAI = useCallback(async (type) => {
    if (!content && !title) { toast.error('Add some content first'); return; }
    setAiLoading(type);
    try {
      if (type === 'summarize') {
        const { data } = await api.post('/ai/summarize', { content });
        setAiSummary(data.data.summary);
        toast.success('Summary generated!');
      } else if (type === 'title') {
        const { data } = await api.post('/ai/title', { content });
        setTitle(data.data.title);
        toast.success('Title generated!');
      } else if (type === 'tags') {
        const { data } = await api.post('/ai/tags', { title, content });
        const newTags = [...new Set([...tags, ...data.data.tags])].slice(0, 10);
        setTags(newTags);
        toast.success('Tags generated!');
      } else if (type === 'grammar') {
        const { data } = await api.post('/ai/grammar', { content });
        setContent(data.data.corrected);
        toast.success('Grammar fixed!');
      } else if (type === 'suggest') {
        const { data } = await api.post('/ai/suggest', { title, content });
        setContent(prev => prev + '\n\n' + data.data.suggestions);
        toast.success('Suggestions added!');
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || 'AI feature unavailable');
    } finally {
      setAiLoading(null);
    }
  }, [content, title, tags]);

  const insertMarkdown = (prefix, suffix = '') => {
    const textarea = textareaRef.current;
    if (!textarea) return;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selected = content.substring(start, end);
    const newContent = content.substring(0, start) + prefix + selected + suffix + content.substring(end);
    setContent(newContent);
    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start + prefix.length, end + prefix.length);
    }, 0);
  };

  const toolbarButtons = [
    { label: 'B', title: 'Bold', action: () => insertMarkdown('**', '**'), class: 'font-bold' },
    { label: 'I', title: 'Italic', action: () => insertMarkdown('_', '_'), class: 'italic' },
    { label: 'H1', title: 'Heading', action: () => insertMarkdown('# '), class: 'text-xs' },
    { label: '—', title: 'Divider', action: () => setContent(c => c + '\n\n---\n\n'), class: '' },
    { label: '• ', title: 'List', action: () => insertMarkdown('- '), class: '' },
    { label: '`', title: 'Code', action: () => insertMarkdown('`', '`'), class: 'font-mono' },
    { label: '> ', title: 'Quote', action: () => insertMarkdown('> '), class: '' },
  ];

  return (
    <div className="min-h-screen flex flex-col transition-colors duration-300" style={{ backgroundColor: color === '#1e1e2e' ? 'var(--bg-color)' : color }}>
      {/* Top Bar */}
      <div className="sticky top-0 z-10 glass border-b border-[var(--border-color)] px-4 py-3">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-3">
          <button onClick={() => navigate(-1)} className="btn-ghost flex items-center gap-2 text-sm">
            <RiArrowLeftLine /> Back
          </button>

          <div className="flex items-center gap-2">
            <span className="text-[var(--text-secondary)] text-xs hidden sm:block font-mono">{wordCount} words</span>

            {/* Markdown Toolbar */}
            <div className="hidden md:flex items-center gap-0.5 bg-[var(--input-bg)] border border-[var(--border-color)] rounded-lg p-0.5">
              {toolbarButtons.map(btn => (
                <button key={btn.title} title={btn.title} onClick={btn.action}
                  className={`w-7 h-7 rounded-md text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--border-color)] transition-all text-xs ${btn.class}`}>
                  {btn.label}
                </button>
              ))}
            </div>

            <button onClick={() => setIsPinned(!isPinned)}
              className={`p-2 rounded-lg transition-all text-sm ${isPinned ? 'text-brand-400 bg-brand-600/15' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--border-color)]'}`}>
              {isPinned ? <RiPushpin2Fill /> : <RiPushpin2Line />}
            </button>
            <button onClick={() => setIsFavorite(!isFavorite)}
              className={`p-2 rounded-lg transition-all text-sm ${isFavorite ? 'text-rose-400 bg-rose-500/15' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--border-color)]'}`}>
              {isFavorite ? <RiHeartFill /> : <RiHeartLine />}
            </button>
            <button onClick={() => setAiPanel(!aiPanel)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${aiPanel ? 'bg-brand-600 text-white' : 'bg-[var(--input-bg)] text-brand-400 hover:bg-brand-600/10 border border-brand-600/30'}`}>
              <RiSparkling2Line /> AI
            </button>
            <button onClick={handleSave} disabled={saving}
              className="btn-primary flex items-center gap-2 text-sm py-2 disabled:opacity-60">
              {saving ? <RiLoader4Line className="animate-spin" /> : <RiSave3Line />}
              {saving ? 'Saving...' : 'Save'}
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 flex max-w-4xl mx-auto w-full">
        {/* Main editor */}
        <div className="flex-1 p-6 sm:p-10">
          {/* Category + Color */}
          <div className="flex items-center gap-3 mb-6 flex-wrap">
            <select value={category} onChange={e => setCategory(e.target.value)}
              className="bg-[var(--input-bg)] border border-[var(--border-color)] text-[var(--text-primary)] text-xs rounded-lg px-3 py-1.5 focus:outline-none focus:border-brand-500 shadow-sm">
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            <div className="flex items-center gap-1">
              {NOTE_COLORS.map(c => (
                <button key={c} onClick={() => setColor(c)} title={`Background: ${c}`}
                  className={`w-5 h-5 rounded-full border-2 transition-all ${color === c ? 'border-white scale-125' : 'border-transparent hover:scale-110'}`}
                  style={{ backgroundColor: c }} />
              ))}
            </div>
          </div>

          {/* Title */}
          <input
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="Untitled Note..."
            className="w-full bg-transparent text-[var(--text-primary)] font-display text-3xl sm:text-4xl placeholder-[var(--text-secondary)] opacity-60 focus:opacity-100 focus:outline-none mb-6 border-none resize-none"
          />

          {/* Tags */}
          <div className="flex items-center flex-wrap gap-2 mb-6">
            <RiPriceTag3Line className="text-[var(--text-secondary)] text-sm" />
            {tags.map(tag => (
              <span key={tag} className="inline-flex items-center gap-1 px-2.5 py-1 bg-brand-600/15 text-brand-400 border border-brand-600/30 rounded-full text-xs">
                #{tag}
                <button onClick={() => removeTag(tag)} className="hover:text-rose-400 transition-colors ml-0.5">
                  <RiCloseLine className="text-xs" />
                </button>
              </span>
            ))}
            <input
              value={tagInput}
              onChange={e => setTagInput(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); addTag(); } }}
              placeholder="Add tag..."
              className="bg-transparent text-xs text-[var(--text-primary)] placeholder-[var(--text-secondary)] focus:outline-none w-24 border-b border-[var(--border-color)] focus:border-brand-500 pb-0.5 transition-colors"
            />
            {tagInput && (
              <button onClick={addTag} className="w-5 h-5 bg-brand-600 rounded-full flex items-center justify-center">
                <RiAddLine className="text-white text-xs" />
              </button>
            )}
          </div>

          {/* Content */}
          <textarea
            ref={textareaRef}
            value={content}
            onChange={handleContentChange}
            placeholder="Start writing... (Markdown supported)"
            className="w-full bg-transparent text-[var(--text-secondary)] text-base leading-8 placeholder-[var(--text-secondary)] opacity-50 focus:opacity-100 focus:outline-none resize-none min-h-[calc(100vh-380px)] font-sans"
          />

          {/* AI Summary display */}
          {aiSummary && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              className="mt-6 p-4 bg-brand-600/10 border border-brand-600/25 rounded-xl">
              <div className="flex items-center gap-2 mb-2">
                <RiSparkling2Line className="text-brand-400 text-sm" />
                <span className="text-brand-400 text-xs font-semibold uppercase tracking-wider">AI Summary</span>
              </div>
              <p className="text-[var(--text-secondary)] text-sm leading-relaxed">{aiSummary}</p>
            </motion.div>
          )}
        </div>

        {/* AI Panel */}
        <AnimatePresence>
          {aiPanel && (
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 260, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ type: 'tween', duration: 0.25 }}
              className="overflow-hidden border-l border-[var(--border-color)] flex-shrink-0"
            >
              <div className="w-[260px] p-5 h-full">
                <div className="flex items-center gap-2 mb-5">
                  <div className="w-7 h-7 bg-gradient-to-br from-brand-500 to-purple-600 rounded-lg flex items-center justify-center">
                    <RiSparkling2Line className="text-white text-sm" />
                  </div>
                  <h3 className="text-[var(--text-primary)] font-semibold text-sm">AI Assistant</h3>
                </div>

                <div className="space-y-2">
                  {[
                    { type: 'summarize', label: 'Summarize Note', desc: 'Get a concise summary', icon: '📝' },
                    { type: 'title', label: 'Generate Title', desc: 'AI-crafted title', icon: '✨' },
                    { type: 'tags', label: 'Auto-Tag', desc: 'Smart tag suggestions', icon: '🏷️' },
                    { type: 'grammar', label: 'Fix Grammar', desc: 'Polish your writing', icon: '✅' },
                    { type: 'suggest', label: 'Get Suggestions', desc: 'Expand your ideas', icon: '💡' },
                  ].map(({ type, label, desc, icon }) => (
                    <button key={type} onClick={() => callAI(type)} disabled={!!aiLoading}
                      className="w-full text-left p-3 rounded-xl bg-[var(--input-bg)] border border-[var(--border-color)] hover:border-brand-600/50 hover:bg-brand-600/10 transition-all disabled:opacity-50 group">
                      <div className="flex items-center gap-2.5">
                        <span className="text-lg">{icon}</span>
                        <div className="flex-1 min-w-0">
                          <p className="text-[var(--text-primary)] text-xs font-medium">{label}</p>
                          <p className="text-[var(--text-secondary)] text-xs">{desc}</p>
                        </div>
                        {aiLoading === type && <RiLoader4Line className="text-brand-400 animate-spin flex-shrink-0" />}
                      </div>
                    </button>
                  ))}
                </div>

                <div className="mt-5 p-3 bg-[var(--input-bg)] rounded-xl border border-[var(--border-color)]">
                  <p className="text-[var(--text-secondary)] text-xs leading-relaxed">
                    Powered by <span className="text-brand-400 font-medium">Gemini AI</span>. Results may vary. Always review AI suggestions.
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
