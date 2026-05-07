import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  RiSparkling2Line, RiArrowRightLine, RiBrainLine, RiSearchLine,
  RiBarChartLine, RiShieldLine, RiStarFill,
  RiCloseLine, RiMenu3Line, RiSunLine, RiMoonLine,
  RiGridLine, RiHeartLine, RiArchiveLine, RiFileTextLine,
  RiMagicLine, RiStackLine, RiShieldFlashLine, RiPulseLine, RiCheckLine
} from 'react-icons/ri';
import { useState, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';

const fadeUp = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } } };
const stagger = { visible: { transition: { staggerChildren: 0.1 } } };

export default function LandingPage() {
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  return (
    <div ref={containerRef} className="min-h-screen bg-[var(--bg-color)] text-[var(--text-primary)] selection:bg-indigo-500/30 selection:text-indigo-900 transition-colors duration-700">
      
      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-500/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/5 blur-[120px] rounded-full" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] contrast-150 brightness-150" />
      </div>

      {/* Navbar */}
      <nav className="fixed top-0 inset-x-0 z-50 p-6 flex justify-center">
        <motion.div 
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="w-full max-w-5xl glass-premium rounded-full px-6 py-2.5 flex items-center justify-between border border-white/20 shadow-2xl backdrop-blur-2xl"
        >
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/20 group-hover:rotate-6 transition-transform">
              <RiSparkling2Line className="text-white text-lg" />
            </div>
            <span className="font-bold text-xl tracking-tight text-slate-900 dark:text-white">NoteFlow <span className="text-indigo-500 italic">AI</span></span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {['Features', 'Pricing', 'About'].map((item) => (
              <Link key={item} to="#" className="text-slate-500 hover:text-slate-900 dark:hover:text-white text-sm font-semibold transition-colors">
                {item}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button onClick={toggleTheme} className="p-2 text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
              {theme === 'dark' ? <RiSunLine /> : <RiMoonLine />}
            </button>
            <Link to="/login" className="hidden sm:block text-sm font-bold text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white px-2">Sign In</Link>
            <Link to="/register" className="bg-slate-900 text-white dark:bg-white dark:text-slate-900 px-6 py-2.5 rounded-full text-sm font-bold shadow-xl hover:scale-105 active:scale-95 transition-all">
              Get Started
            </Link>
          </div>
        </motion.div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-44 pb-20 px-6 overflow-hidden">
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-xs font-bold mb-8 dark:bg-indigo-500/10 dark:border-indigo-500/20">
              <RiMagicLine className="animate-pulse" />
              <span>THE FUTURE OF NOTE-TAKING IS HERE</span>
            </motion.div>

            <motion.h1 variants={fadeUp} className="font-display text-7xl md:text-8xl lg:text-9xl text-slate-900 dark:text-white leading-[0.85] mb-8 tracking-tighter text-balance">
              Think faster.<br />
              <span className="text-indigo-500 italic font-medium">Write smarter.</span>
            </motion.h1>

            <motion.p variants={fadeUp} className="text-xl md:text-2xl text-slate-500 dark:text-slate-400 max-w-2xl mx-auto mb-12 leading-relaxed font-medium text-balance">
              The AI-powered neural interface for your notes. Capture, organize, and summarize ideas at the speed of thought.
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/register" className="w-full sm:w-auto bg-indigo-600 text-white px-10 py-5 rounded-2xl text-lg font-bold shadow-2xl shadow-indigo-500/30 hover:bg-indigo-500 hover:-translate-y-1 transition-all flex items-center justify-center gap-2">
                Get Started Free <RiArrowRightLine />
              </Link>
              <Link to="#" className="w-full sm:w-auto bg-white text-slate-900 border border-slate-200 px-10 py-5 rounded-2xl text-lg font-bold hover:bg-slate-50 transition-all flex items-center justify-center gap-2 dark:bg-slate-800 dark:text-white dark:border-slate-700">
                Book a Demo
              </Link>
            </motion.div>
          </motion.div>

          {/* App Preview Mockup */}
          <motion.div 
            style={{ y }}
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1, ease: "easeOut" }}
            className="mt-24 relative"
          >
            <div className="relative z-10 glass-premium rounded-[3rem] p-3 shadow-2xl border-white/20">
              <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] overflow-hidden border border-slate-100 dark:border-slate-800 shadow-inner">
                {/* Browser UI */}
                <div className="flex items-center gap-2 px-6 py-4 bg-slate-50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-amber-400" />
                    <div className="w-3 h-3 rounded-full bg-emerald-400" />
                  </div>
                </div>
                <div className="aspect-[16/10] relative group">
                  <img 
                    src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=2000" 
                    alt="App Dashboard" 
                    className="w-full h-full object-cover opacity-20 dark:opacity-40 grayscale group-hover:grayscale-0 transition-all duration-1000"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-3/4 h-3/4 bg-white/10 backdrop-blur-md rounded-3xl border border-white/20 shadow-2xl flex flex-col p-8">
                       <div className="flex gap-4 mb-6">
                          <div className="w-1/3 h-4 bg-slate-200 dark:bg-slate-700 rounded-full animate-pulse" />
                          <div className="w-1/4 h-4 bg-slate-200 dark:bg-slate-700 rounded-full animate-pulse" />
                       </div>
                       <div className="grid grid-cols-2 gap-4">
                          {[1,2,3,4].map(i => (
                            <div key={i} className="h-24 bg-white/50 dark:bg-slate-800/50 rounded-2xl border border-white/20 p-4">
                               <div className="w-1/2 h-2 bg-indigo-500/20 rounded-full mb-3" />
                               <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full mb-1" />
                               <div className="w-3/4 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full" />
                            </div>
                          ))}
                       </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Ambient Shadow */}
            <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-[80%] h-20 bg-indigo-500/20 blur-[80px] -z-10" />
          </motion.div>
        </div>
      </section>

      {/* Features Grid (Bento Style) */}
      <section className="py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 dark:text-white mb-4 text-balance">
              Powerful tools for <span className="text-indigo-500 italic">limitless</span> creativity.
            </h2>
            <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
              Everything you need to capture, organize, and scale your thoughts without friction.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
            {/* Large Card */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="md:col-span-4 bg-white dark:bg-slate-900 rounded-[2.5rem] p-10 border border-slate-100 dark:border-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-none flex flex-col justify-between overflow-hidden relative group"
            >
              <div className="relative z-10">
                <div className="w-14 h-14 bg-indigo-100 dark:bg-indigo-500/20 text-indigo-600 rounded-2xl flex items-center justify-center mb-8 shadow-sm group-hover:scale-110 transition-transform">
                  <RiBrainLine className="text-2xl" />
                </div>
                <h3 className="text-3xl font-bold mb-4 text-slate-900 dark:text-white tracking-tight">AI Intelligence</h3>
                <p className="text-slate-500 dark:text-slate-400 max-w-sm leading-relaxed font-medium">
                  Gemini AI integration that understands your context. Auto-summaries, title generation, and intelligent tagging at your fingertips.
                </p>
              </div>
              <div className="absolute bottom-[-10%] right-[-5%] w-64 h-64 bg-indigo-500/5 rounded-full group-hover:scale-150 transition-transform duration-1000" />
            </motion.div>

            {/* Small Card 1 */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="md:col-span-2 bg-indigo-600 text-white rounded-[2.5rem] p-10 shadow-2xl shadow-indigo-500/30 flex flex-col justify-between overflow-hidden relative group"
            >
              <RiSearchLine className="text-4xl opacity-50 absolute top-10 right-10 group-hover:rotate-12 transition-transform" />
              <div>
                <h3 className="text-2xl font-bold mb-4 tracking-tight">Lightning Search</h3>
                <p className="text-indigo-100 text-sm leading-relaxed font-medium">
                  Search across thousands of notes instantly with relevance ranking.
                </p>
              </div>
            </motion.div>

            {/* Small Card 2 */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="md:col-span-2 bg-slate-900 dark:bg-white rounded-[2.5rem] p-10 text-white dark:text-slate-900 flex flex-col justify-between group"
            >
              <RiPulseLine className="text-4xl text-indigo-500 mb-8 group-hover:scale-110 transition-transform" />
              <div>
                <h3 className="text-2xl font-bold mb-4 tracking-tight">Analytics</h3>
                <p className="opacity-60 text-sm leading-relaxed font-medium">
                  Track your productivity trends and category breakdowns visually.
                </p>
              </div>
            </motion.div>

            {/* Medium Card */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="md:col-span-4 bg-slate-50 dark:bg-slate-800 rounded-[2.5rem] p-10 border border-slate-200 dark:border-slate-700 flex flex-col md:flex-row items-center gap-10 overflow-hidden group"
            >
              <div className="flex-1">
                <div className="w-14 h-14 bg-white dark:bg-slate-900 text-slate-900 dark:text-white rounded-2xl flex items-center justify-center mb-8 shadow-sm group-hover:-rotate-3 transition-transform">
                  <RiShieldFlashLine className="text-2xl text-emerald-500" />
                </div>
                <h3 className="text-3xl font-bold mb-4 text-slate-900 dark:text-white tracking-tight">Fortified Security</h3>
                <p className="text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
                  Military-grade encryption for your thoughts. JWT auth and bcrypt hashing keep your data strictly private.
                </p>
              </div>
              <div className="w-48 h-48 bg-white dark:bg-slate-900 rounded-full border-[10px] border-slate-100 dark:border-slate-800 flex items-center justify-center group-hover:scale-110 transition-transform duration-700">
                <RiShieldLine className="text-6xl text-emerald-500 opacity-20" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-20 px-6 border-y border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-transparent">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-10">TRUSTED BY MODERN TEAMS</p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-30 grayscale hover:grayscale-0 transition-all">
             <RiMagicLine className="text-4xl" />
             <RiStackLine className="text-4xl" />
             <RiBrainLine className="text-4xl" />
             <RiSparkling2Line className="text-4xl" />
             <RiShieldLine className="text-4xl" />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-40 px-6 relative">
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-slate-900 rounded-[4rem] p-16 md:p-24 text-white shadow-[0_40px_100px_-20px_rgba(99,102,241,0.3)] relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/20 blur-[100px] rounded-full -mr-48 -mt-48 group-hover:bg-indigo-500/30 transition-colors" />
            
            <div className="relative z-10">
              <h2 className="font-display text-6xl md:text-8xl mb-8 tracking-tighter text-balance">
                Your brain on <span className="text-indigo-400 italic">superpowers.</span>
              </h2>
              <p className="text-xl text-slate-400 mb-12 max-w-xl mx-auto font-medium">
                Join 10,000+ creators who use NoteFlow to turn chaos into clarity.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link to="/register" className="w-full sm:w-auto bg-indigo-500 text-white px-12 py-5 rounded-2xl text-xl font-bold hover:bg-indigo-400 hover:scale-105 active:scale-95 transition-all shadow-xl shadow-indigo-500/20">
                  Start Your Free Flow
                </Link>
                <div className="flex items-center gap-1 text-slate-500 text-sm font-medium">
                  <RiCheckLine className="text-indigo-500" /> No credit card required
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="pb-20 px-6 border-t border-slate-100 dark:border-slate-800 pt-20">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
                <RiSparkling2Line className="text-white" />
              </div>
              <span className="font-bold text-lg text-slate-900 dark:text-white">NoteFlow AI</span>
            </Link>
            <p className="text-slate-500 text-sm max-w-xs leading-relaxed font-medium">
              Building the future of personal knowledge management with artificial intelligence.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-slate-900 dark:text-white mb-6">Product</h4>
            <ul className="space-y-4 text-sm text-slate-500 font-medium">
              <li><Link to="#" className="hover:text-indigo-500">Features</Link></li>
              <li><Link to="#" className="hover:text-indigo-500">Integrations</Link></li>
              <li><Link to="#" className="hover:text-indigo-500">Pricing</Link></li>
              <li><Link to="#" className="hover:text-indigo-500">Changelog</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-slate-900 dark:text-white mb-6">Company</h4>
            <ul className="space-y-4 text-sm text-slate-500 font-medium">
              <li><Link to="#" className="hover:text-indigo-500">About Us</Link></li>
              <li><Link to="#" className="hover:text-indigo-500">Privacy Policy</Link></li>
              <li><Link to="#" className="hover:text-indigo-500">Terms of Service</Link></li>
              <li><Link to="#" className="hover:text-indigo-500">Contact</Link></li>
            </ul>
          </div>
        </div>
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 pt-10 border-t border-slate-100 dark:border-slate-800">
           <p className="text-xs text-slate-400 font-medium">© 2025 NoteFlow AI Inc. Made with ❤️ for AIIMS project.</p>
           <div className="flex gap-6 opacity-40">
              <RiStarFill className="hover:text-indigo-500 cursor-pointer" />
              <RiBrainLine className="hover:text-indigo-500 cursor-pointer" />
              <RiShieldLine className="hover:text-indigo-500 cursor-pointer" />
           </div>
        </div>
      </footer>
    </div>
  );
}
