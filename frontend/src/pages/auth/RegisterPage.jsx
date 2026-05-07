import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { RiSparkling2Line, RiEyeLine, RiEyeOffLine, RiArrowRightLine, RiCheckLine } from 'react-icons/ri';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

const perks = ['50 free notes to start', 'AI summaries & tagging', 'Analytics dashboard', 'Secure & private'];

export default function RegisterPage() {
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const password = watch('password');

  const onSubmit = async ({ name, email, password }) => {
    setLoading(true);
    try {
      await registerUser(name, email, password);
      toast.success('Account created! Welcome to NoteFlow AI 🎉');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-dark-900 flex">
      {/* Left panel */}
      <div className="hidden lg:flex flex-1 bg-gradient-to-br from-dark-800 to-dark-900 border-r border-dark-400 items-center justify-center relative overflow-hidden p-12">
        <div className="absolute inset-0 bg-gradient-mesh opacity-60" />
        <div className="relative max-w-md">
          <Link to="/" className="flex items-center gap-3 mb-10">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center shadow-glow">
              <RiSparkling2Line className="text-white text-2xl" />
            </div>
            <span className="font-display text-2xl text-[var(--text-primary)]">NoteFlow <span className="text-brand-400">AI</span></span>
          </Link>
          <h2 className="font-display text-4xl text-[var(--text-primary)] mb-6">Start capturing your<br /><span className="gradient-text italic">best ideas.</span></h2>
          <ul className="space-y-3">
            {perks.map(perk => (
              <li key={perk} className="flex items-center gap-3 text-dark-100">
                <div className="w-5 h-5 rounded-full bg-brand-600/20 border border-brand-600/40 flex items-center justify-center flex-shrink-0">
                  <RiCheckLine className="text-brand-400 text-xs" />
                </div>
                {perk}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 lg:max-w-lg flex items-center justify-center p-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
          <div className="mb-8">
            <Link to="/" className="flex items-center gap-2 lg:hidden mb-8">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center">
                <RiSparkling2Line className="text-white text-sm" />
              </div>
              <span className="font-display text-[var(--text-primary)]">NoteFlow AI</span>
            </Link>
            <h1 className="font-display text-3xl text-[var(--text-primary)] mb-2">Create your account</h1>
            <p className="text-dark-100">Free forever. No credit card required.</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-dark-100 mb-2">Full name</label>
              <input type="text" placeholder="Your name" className={`input-field ${errors.name ? 'border-rose-500' : ''}`}
                {...register('name', { required: 'Name is required', minLength: { value: 2, message: 'Name too short' } })} />
              {errors.name && <p className="text-rose-400 text-xs mt-1">{errors.name.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-dark-100 mb-2">Email address</label>
              <input type="email" placeholder="you@example.com" className={`input-field ${errors.email ? 'border-rose-500' : ''}`}
                {...register('email', { required: 'Email is required', pattern: { value: /^\S+@\S+$/i, message: 'Invalid email' } })} />
              {errors.email && <p className="text-rose-400 text-xs mt-1">{errors.email.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-dark-100 mb-2">Password</label>
              <div className="relative">
                <input type={showPassword ? 'text' : 'password'} placeholder="Min. 8 characters"
                  className={`input-field pr-12 ${errors.password ? 'border-rose-500' : ''}`}
                  {...register('password', { required: 'Password is required', minLength: { value: 8, message: 'Min. 8 characters' } })} />
                <button type="button" onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-dark-200 hover:text-white transition-colors">
                  {showPassword ? <RiEyeOffLine /> : <RiEyeLine />}
                </button>
              </div>
              {errors.password && <p className="text-rose-400 text-xs mt-1">{errors.password.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-dark-100 mb-2">Confirm password</label>
              <input type="password" placeholder="Confirm your password"
                className={`input-field ${errors.confirmPassword ? 'border-rose-500' : ''}`}
                {...register('confirmPassword', {
                  required: 'Please confirm your password',
                  validate: v => v === password || 'Passwords do not match',
                })} />
              {errors.confirmPassword && <p className="text-rose-400 text-xs mt-1">{errors.confirmPassword.message}</p>}
            </div>

            <button type="submit" disabled={loading}
              className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed mt-2">
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>Create Account <RiArrowRightLine /></>
              )}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-dark-200">
            Already have an account?{' '}
            <Link to="/login" className="text-brand-400 hover:text-brand-300 font-medium">Sign in</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
