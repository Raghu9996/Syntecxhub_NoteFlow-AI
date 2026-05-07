import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { RiSparkling2Line, RiCheckLine, RiArrowRightLine } from 'react-icons/ri';

const plans = [
  {
    name: 'Free', price: '$0', period: 'forever',
    description: 'Perfect for personal use and trying out NoteFlow.',
    features: ['50 notes', '5 categories', 'Basic search', 'Markdown editor', 'Mobile app', 'Dark/light mode'],
    cta: 'Start Free', href: '/register', highlight: false,
  },
  {
    name: 'Pro', price: '$9', period: 'per month',
    description: 'For power users who need unlimited everything.',
    features: ['Unlimited notes', 'All categories', 'Full-text search', 'AI features (Gemini)', 'Analytics dashboard', 'File attachments', 'Priority support', 'Export (MD/PDF/JSON)', 'Custom note colors', 'Keyboard shortcuts'],
    cta: 'Start Pro', href: '/register', highlight: true,
  },
  {
    name: 'Team', price: '$29', period: 'per month',
    description: 'For teams that want to think and build together.',
    features: ['Everything in Pro', 'Up to 10 members', 'Shared workspaces', 'Team analytics', 'Admin controls', 'SSO (SAML)', 'Audit logs', 'Priority support', 'SLA guarantee', 'Onboarding call'],
    cta: 'Contact Sales', href: '/register', highlight: false,
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-[var(--bg-color)] text-[var(--text-primary)]">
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

      <section className="pt-32 pb-8 px-4 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-mesh opacity-40 pointer-events-none" />
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="relative max-w-2xl mx-auto">
          <span className="badge-purple inline-flex mb-4 px-4 py-2">Simple Pricing</span>
          <h1 className="font-display text-5xl sm:text-6xl text-[var(--text-primary)] mb-4">
            Start free.<br /><span className="gradient-text italic">Grow as you go.</span>
          </h1>
          <p className="text-[var(--text-secondary)] text-lg font-medium">No surprise fees. Cancel anytime.</p>
        </motion.div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6">
          {plans.map(({ name, price, period, description, features, cta, href, highlight }, i) => (
            <motion.div key={name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative rounded-2xl p-7 border flex flex-col ${
                highlight
                  ? 'bg-gradient-to-b from-brand-600/20 to-dark-800 border-brand-600/50 shadow-brand'
                  : 'glass border-dark-400'
              }`}>
              {highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="badge bg-brand-600 text-white border-brand-600 px-3 py-1 text-xs font-semibold">Most Popular</span>
                </div>
              )}
              <div className="mb-5">
                <h3 className="text-[var(--text-primary)] font-bold text-lg mb-1">{name}</h3>
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="font-display text-4xl text-[var(--text-primary)]">{price}</span>
                  <span className="text-[var(--text-secondary)] text-sm font-medium">/{period}</span>
                </div>
                <p className="text-[var(--text-secondary)] text-xs leading-relaxed font-medium">{description}</p>
              </div>
              <ul className="space-y-2.5 flex-1 mb-7">
                {features.map(f => (
                  <li key={f} className="flex items-center gap-2.5 text-[var(--text-secondary)] text-sm font-medium">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${highlight ? 'bg-brand-600/10' : 'bg-[var(--input-bg)] shadow-sm'}`}>
                      <RiCheckLine className={`text-xs ${highlight ? 'text-brand-500' : 'text-emerald-500'}`} />
                    </div>
                    {f}
                  </li>
                ))}
              </ul>
              <Link to={href}
                className={`flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm transition-all ${
                  highlight ? 'btn-primary' : 'btn-secondary'
                }`}>
                {cta} <RiArrowRightLine />
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="pb-20 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-display text-3xl text-[var(--text-primary)] mb-3">Have questions?</h2>
          <p className="text-[var(--text-secondary)] mb-6 font-medium">We're happy to help. Reach out anytime.</p>
          <a href="mailto:hello@noteflow.ai" className="btn-secondary inline-flex items-center gap-2">
            Contact us
          </a>
        </div>
      </section>
    </div>
  );
}
