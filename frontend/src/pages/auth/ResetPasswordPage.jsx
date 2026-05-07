import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { RiSparkling2Line } from 'react-icons/ri';
import api from '../../api/axios';
import toast from 'react-hot-toast';

export default function ResetPasswordPage() {
  const { token } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const password = watch('password');

  const onSubmit = async ({ password }) => {
    setLoading(true);
    try {
      await api.put(`/auth/reset-password/${token}`, { password });
      toast.success('Password reset! Please login.');
      navigate('/login');
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Reset failed');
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
          <h1 className="font-display text-2xl text-white mb-2">Reset your password</h1>
          <p className="text-dark-100 text-sm mb-6">Enter a strong new password below.</p>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-dark-100 mb-2">New password</label>
              <input type="password" placeholder="Min. 8 characters" className={`input-field ${errors.password ? 'border-rose-500' : ''}`}
                {...register('password', { required: 'Required', minLength: { value: 8, message: 'Min. 8 characters' } })} />
              {errors.password && <p className="text-rose-400 text-xs mt-1">{errors.password.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-dark-100 mb-2">Confirm password</label>
              <input type="password" placeholder="Confirm password" className={`input-field ${errors.confirmPassword ? 'border-rose-500' : ''}`}
                {...register('confirmPassword', { required: 'Required', validate: v => v === password || 'Passwords do not match' })} />
              {errors.confirmPassword && <p className="text-rose-400 text-xs mt-1">{errors.confirmPassword.message}</p>}
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-60">
              {loading ? 'Resetting...' : 'Reset Password'}
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
