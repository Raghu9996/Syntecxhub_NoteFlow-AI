import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  RiSparkling2Line, RiBrainLine, RiSearchLine, RiBarChartLine, RiShieldLine,
  RiMarkdownLine, RiPriceTag3Line, RiArchiveLine, RiDeviceLine, RiArrowRightLine,
  RiPushpin2Line, RiHeartLine, RiPaletteLine, RiKeyboardLine,
} from 'react-icons/ri';

const features = [
  { icon: RiBrainLine, title: 'Gemini AI Integration', desc: 'Summarize notes, generate titles, auto-tag, fix grammar, and get smart content suggestions — all powered by Google Gemini.', gradient: 'from-purple-500 to-brand-600', badge: 'AI' },
  { icon: RiSearchLine, title: 'Instant Full-Text Search', desc: 'MongoDB text indexes with relevance scoring. Search across title, content, tags, and categories with debounced real-time results.', gradient: 'from-blue-500 to-cyan-500', badge: 'Core' },
  { icon: RiBarChartLine, title: 'Analytics Dashboard', desc: 'Beautiful Recharts visualizations: monthly activity, category pie charts, productivity trends, and top tags cloud.', gradient: 'from-emerald-500 to-teal-500', badge: 'Insights' },
  { icon: RiShieldLine, title: 'Enterprise Security', desc: 'JWT + bcrypt auth, rate limiting, Helmet.js, mongo sanitize, CORS protection, and cookie-based sessions.', gradient: 'from-amber-500 to-orange-500', badge: 'Security' },
  { icon: RiMarkdownLine, title: 'Markdown Editor', desc: 'Write with full Markdown support — headings, bold, italic, code blocks, blockquotes, lists, and links.', gradient: 'from-rose-500 to-pink-500', badge: 'Editor' },
  { icon: RiPriceTag3Line, title: 'Smart Organization', desc: '8 categories, unlimited custom tags, pin important notes, mark favorites, archive, and soft-delete with trash.', gradient: 'from-indigo-500 to-purple-500', badge: 'Organize' },
  { icon: RiArchiveLine, title: 'Archive & Trash', desc: 'Non-destructive workflow: archive unused notes and restore deleted ones. Auto-purge after 30 days.', gradient: 'from-slate-500 to-gray-500', badge: 'Safety' },
  { icon: RiDeviceLine, title: 'Fully Responsive', desc: 'Mobile-first design built with Tailwind CSS. Works beautifully on phones, tablets, and desktops.', gradient: 'from-cyan-500 to-blue-500', badge: 'UI/UX' },
  { icon: RiPushpin2Line, title: 'Pin & Priority', desc: 'Pinned notes always surface at the top of your dashboard. Never lose sight of what matters most.', gradient: 'from-amber-400 to-yellow-500', badge: 'Core' },
  { icon: RiHeartLine, title: 'Favorites Collection', desc: 'Heart any note to save it to your favorites — perfect for frequently referenced notes and references.', gradient: 'from-rose-400 to-red-500', badge: 'Core' },
  { icon: RiPaletteLine, title: 'Note Backgrounds', desc: 'Customize each note with 10 beautiful dark background colors to visually separate your content types.', gradient: 'from-violet-500 to-purple-600', badge: 'Design' },
  { icon: RiKeyboardLine, title: 'Keyboard Shortcuts', desc: 'Markdown toolbar buttons for rapid formatting. Power users can format content without leaving the keyboard.', gradient: 'from-teal-500 to-emerald-500', badge: 'Power' },
];

export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-[var(--bg-color)] text-[var(--text-primary)]">
      {/* Nav */}
      <nav className="fixed top-0 inset-x-0 z-50 glass border-b border-dark-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center shadow-brand">
              <RiSparkling2Line className="text-white" />
            </div>
            <span className="font-display text-xl text-[var(--text-primary)]">NoteFlow <span className="text-brand-400">AI</span></span>
          </Link>
          <div className="flex items-center gap-3">
            <Link to="/login" className="btn-ghost text-sm">Sign In</Link>
            <Link to="/register" className="btn-primary text-sm py-2">Get Started</Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-16 px-4 text-center">
        <div className="absolute inset-0 bg-gradient-mesh opacity-40 pointer-events-none" />
        <div className="relative max-w-3xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="badge-purple inline-flex items-center gap-2 mb-4 px-4 py-2">
              <RiSparkling2Line /> All Features
            </span>
            <h1 className="font-display text-6xl sm:text-7xl text-[var(--text-primary)] mb-6 leading-tight tracking-tight">
              Everything you need.<br /><span className="gradient-text italic text-glow">Nothing you don't.</span>
            </h1>
            <p className="text-[var(--text-secondary)] text-xl max-w-xl mx-auto font-medium leading-relaxed">
              A comprehensive suite of tools designed for how serious people actually work.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Feature grid */}
      <section className="pb-20 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map(({ icon: Icon, title, desc, gradient, badge }, i) => (
            <motion.div key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              className="card !p-8 group hover:bg-[var(--sidebar-bg)] transition-all duration-500">
              <div className="flex items-start justify-between mb-8">
                <div className={`w-14 h-14 rounded-[1.5rem] bg-gradient-to-br ${gradient} flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg`}>
                  <Icon className="text-white text-2xl" />
                </div>
                <span className="badge bg-[var(--input-bg)] text-[var(--text-secondary)] border border-[var(--border-color)] text-[10px] font-bold uppercase tracking-widest">{badge}</span>
              </div>
              <h3 className="text-[var(--text-primary)] font-bold mb-3 text-xl tracking-tight">{title}</h3>
              <p className="text-[var(--text-secondary)] text-sm leading-relaxed font-medium">{desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="pb-20 px-4">
        <div className="max-w-2xl mx-auto text-center glass rounded-3xl p-10 border border-brand-600/30">
          <div className="absolute inset-0 bg-gradient-to-br from-brand-600/10 to-purple-600/10 rounded-3xl pointer-events-none" />
          <h2 className="font-display text-3xl text-[var(--text-primary)] mb-3 relative">Start building your<br /><span className="gradient-text italic">knowledge base</span></h2>
          <p className="text-[var(--text-secondary)] mb-6 relative font-medium">Free to start. No credit card required.</p>
          <Link to="/register" className="btn-primary inline-flex items-center gap-2 relative">
            Get Started Free <RiArrowRightLine />
          </Link>
        </div>
      </section>
    </div>
  );
}
