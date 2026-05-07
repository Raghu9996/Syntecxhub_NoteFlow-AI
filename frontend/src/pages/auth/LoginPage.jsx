import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { RiSparkling2Line, RiEyeLine, RiEyeOffLine, RiArrowRightLine } from 'react-icons/ri';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async ({ email, password }) => {
    setLoading(true);
    try {
      await login(email, password);
      toast.success('Welcome back!');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-dark-900 flex">
      {/* Left panel - decorative */}
      <div className="hidden lg:flex flex-1 bg-gradient-to-br from-dark-800 to-dark-900 border-r border-dark-400 items-center justify-center relative overflow-hidden p-12">
        <div className="absolute inset-0 bg-gradient-mesh opacity-60" />
        <div className="relative text-center max-w-md">
          <Link to="/" className="flex items-center justify-center gap-3 mb-10">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center shadow-glow">
              <RiSparkling2Line className="text-white text-2xl" />
            </div>
            <span className="font-display text-2xl text-[var(--text-primary)]">NoteFlow <span className="text-brand-400">AI</span></span>
          </Link>
          <h2 className="font-display text-4xl text-[var(--text-primary)] mb-4">Your ideas deserve a<br /><span className="gradient-text italic">beautiful home.</span></h2>
          <p className="text-dark-100 leading-relaxed">Join thousands of creators, researchers, and professionals who organize their world with NoteFlow AI.</p>
          <div className="mt-10 grid grid-cols-3 gap-4">
            {[['47K+', 'Users'], ['2M+', 'Notes'], ['99.9%', 'Uptime']].map(([num, label]) => (
              <div key={label} className="glass rounded-xl p-4">
                <p className="text-xl font-bold text-white">{num}</p>
                <p className="text-xs text-dark-200">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel - form */}
      <div className="flex-1 lg:max-w-lg flex items-center justify-center p-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
          <div className="mb-8">
            <Link to="/" className="flex items-center gap-2 lg:hidden mb-8">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center">
                <RiSparkling2Line className="text-white text-sm" />
              </div>
              <span className="font-display text-[var(--text-primary)]">NoteFlow AI</span>
            </Link>
            <h1 className="font-display text-3xl text-[var(--text-primary)] mb-2">Sign in to your account</h1>
            <p className="text-dark-100">Sign in to continue your workflow</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-dark-100 mb-2">Email address</label>
              <input
                type="email"
                placeholder="you@example.com"
                className={`input-field ${errors.email ? 'border-rose-500' : ''}`}
                {...register('email', {
                  required: 'Email is required',
                  pattern: { value: /^\S+@\S+$/i, message: 'Invalid email' },
                })}
              />
              {errors.email && <p className="text-rose-400 text-xs mt-1">{errors.email.message}</p>}
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium text-dark-100">Password</label>
                <Link to="/forgot-password" className="text-xs text-brand-400 hover:text-brand-300">Forgot password?</Link>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  className={`input-field pr-12 ${errors.password ? 'border-rose-500' : ''}`}
                  {...register('password', { required: 'Password is required' })}
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-dark-200 hover:text-white transition-colors">
                  {showPassword ? <RiEyeOffLine /> : <RiEyeLine />}
                </button>
              </div>
              {errors.password && <p className="text-rose-400 text-xs mt-1">{errors.password.message}</p>}
            </div>

            <button type="submit" disabled={loading}
              className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed">
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>Sign In <RiArrowRightLine /></>
              )}
            </button>
          </form>

          {/* Demo credentials */}
          <div className="mt-4 p-3 bg-brand-600/10 border border-brand-600/20 rounded-xl">
            <p className="text-xs text-brand-400 font-medium mb-1">Demo credentials:</p>
            <p className="text-xs text-dark-100 font-mono">demo@noteflow.ai / Demo@1234</p>
          </div>

          <p className="mt-6 text-center text-sm text-dark-200">
            Don't have an account?{' '}
            <Link to="/register" className="text-brand-400 hover:text-brand-300 font-medium">Create one free</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
