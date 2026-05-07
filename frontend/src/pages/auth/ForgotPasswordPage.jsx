import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { RiSparkling2Line, RiArrowLeftLine } from 'react-icons/ri';
import api from '../../api/axios';
import toast from 'react-hot-toast';

export function ForgotPasswordPage() {
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async ({ email }) => {
    setLoading(true);
    try {
      await api.post('/auth/forgot-password', { email });
      setSent(true);
      toast.success('Reset email sent!');
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to send email');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-dark-900 flex items-center justify-center p-4">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
        <div className="flex justify-center mb-8">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center">
              <RiSparkling2Line className="text-white" />
            </div>
            <span className="font-display text-xl text-white">NoteFlow AI</span>
          </Link>
        </div>

        <div className="glass rounded-2xl p-8 border border-dark-400">
          {sent ? (
            <div className="text-center">
              <div className="w-16 h-16 bg-emerald-500/20 border border-emerald-500/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📧</span>
              </div>
              <h2 className="font-display text-2xl text-white mb-2">Check your email</h2>
              <p className="text-dark-100 text-sm mb-6">We've sent a password reset link to your email address.</p>
              <Link to="/login" className="btn-secondary inline-flex items-center gap-2">
                <RiArrowLeftLine /> Back to Login
              </Link>
            </div>
          ) : (
            <>
              <h1 className="font-display text-2xl text-white mb-2">Forgot password?</h1>
              <p className="text-dark-100 text-sm mb-6">Enter your email and we'll send a reset link.</p>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-dark-100 mb-2">Email address</label>
                  <input type="email" placeholder="you@example.com" className={`input-field ${errors.email ? 'border-rose-500' : ''}`}
                    {...register('email', { required: 'Email is required', pattern: { value: /^\S+@\S+$/i, message: 'Invalid email' } })} />
                  {errors.email && <p className="text-rose-400 text-xs mt-1">{errors.email.message}</p>}
                </div>
                <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-60">
                  {loading ? 'Sending...' : 'Send Reset Link'}
                </button>
              </form>
              <Link to="/login" className="mt-4 flex items-center justify-center gap-2 text-dark-200 hover:text-white text-sm transition-colors">
                <RiArrowLeftLine /> Back to Login
              </Link>
            </>
          )}
        </div>
      </motion.div>
    </div>
  );
}

export default ForgotPasswordPage;
