import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import {
  RiUserLine, RiLockLine, RiShieldLine, RiSaveLine, RiLoader4Line,
  RiDeleteBinLine, RiCamera2Line,
} from 'react-icons/ri';
import { useAuth } from '../../context/AuthContext';
import api from '../../api/axios';
import toast from 'react-hot-toast';

export default function ProfilePage() {
  const { user, updateUser, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const profileForm = useForm({
    defaultValues: { name: user?.name || '', bio: user?.bio || '' },
  });
  const passwordForm = useForm();
  const deleteForm = useForm();

  const saveProfile = async (data) => {
    setSaving(true);
    try {
      const res = await api.put('/profile', data);
      updateUser(res.data.data);
      toast.success('Profile updated!');
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  const updatePassword = async (data) => {
    if (data.newPassword !== data.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    setSaving(true);
    try {
      await api.put('/profile/password', { currentPassword: data.currentPassword, newPassword: data.newPassword });
      toast.success('Password updated!');
      passwordForm.reset();
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to update password');
    } finally {
      setSaving(false);
    }
  };

  const deleteAccount = async ({ password }) => {
    if (!confirm('This will permanently delete your account and all notes. This cannot be undone.')) return;
    setDeleting(true);
    try {
      await api.delete('/profile', { data: { password } });
      toast.success('Account deleted');
      logout();
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to delete account');
    } finally {
      setDeleting(false);
    }
  };

  const tabs = [
    { id: 'profile', label: 'Profile', icon: RiUserLine },
    { id: 'security', label: 'Security', icon: RiLockLine },
    { id: 'danger', label: 'Danger Zone', icon: RiShieldLine },
  ];

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="font-display text-4xl text-[var(--text-primary)] mb-1">Account Settings</h1>
        <p className="text-[var(--text-secondary)] text-sm font-medium uppercase tracking-wider">Manage your digital workspace</p>
      </motion.div>

      {/* Avatar area */}
      <div className="card mb-8 flex items-center gap-6">
        <div className="relative">
          <div className="w-24 h-24 rounded-[2rem] bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center text-white text-4xl font-bold shadow-glow">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <button className="absolute -bottom-2 -right-2 w-10 h-10 bg-[var(--card-bg)] border border-[var(--border-color)] rounded-full flex items-center justify-center text-[var(--text-secondary)] hover:text-brand-500 hover:shadow-glow transition-all duration-300 shadow-sm">
            <RiCamera2Line className="text-lg" />
          </button>
        </div>
        <div>
          <h2 className="text-[var(--text-primary)] font-bold text-2xl tracking-tight">{user?.name}</h2>
          <p className="text-[var(--text-secondary)] text-sm mb-3 font-medium opacity-80">{user?.email}</p>
          <div className="flex items-center gap-2">
            <span className="badge-purple font-bold">Free Plan</span>
            {user?.isEmailVerified && <span className="badge-green font-bold">✓ Verified</span>}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-[var(--input-bg)] border border-[var(--border-color)] rounded-2xl p-1.5 mb-8 shadow-sm">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button key={id} onClick={() => setActiveTab(id)}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
              activeTab === id ? 'bg-brand-600 text-white shadow-glow scale-[1.02]' : 'text-[var(--text-secondary)] hover:text-brand-500 hover:bg-brand-600/5'
            }`}>
            <Icon className="text-lg" /> <span className="hidden sm:block">{label}</span>
          </button>
        ))}
      </div>

      {/* Profile Tab */}
      {activeTab === 'profile' && (
        <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="card">
          <h3 className="text-[var(--text-primary)] font-bold text-lg mb-6 flex items-center gap-2">
            <RiUserLine className="text-brand-500" /> Personal Information
          </h3>
          <form onSubmit={profileForm.handleSubmit(saveProfile)} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-[var(--text-secondary)] mb-2">Full Name</label>
                <input className="input-field" placeholder="Your name"
                  {...profileForm.register('name', { required: 'Name is required' })} />
                {profileForm.formState.errors.name && <p className="text-rose-400 text-xs mt-1">{profileForm.formState.errors.name.message}</p>}
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-[var(--text-secondary)] mb-2">Email Address</label>
                <input className="input-field opacity-60 cursor-not-allowed" value={user?.email} disabled />
              </div>
            </div>
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-[var(--text-secondary)] mb-2">Bio</label>
              <textarea className="input-field resize-none h-28" placeholder="Tell us about yourself..."
                {...profileForm.register('bio')} />
            </div>
            <div className="pt-2 border-t border-[var(--border-color)]">
              <button type="submit" disabled={saving} className="btn-primary w-full sm:w-auto">
                {saving ? <RiLoader4Line className="animate-spin text-xl" /> : <RiSaveLine className="text-xl" />}
                {saving ? 'Saving...' : 'Update Profile'}
              </button>
            </div>
          </form>
        </motion.div>
      )}

      {/* Security Tab */}
      {activeTab === 'security' && (
        <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="card">
          <h3 className="text-[var(--text-primary)] font-bold text-lg mb-6 flex items-center gap-2">
            <RiLockLine className="text-brand-500" /> Change Password
          </h3>
          <form onSubmit={passwordForm.handleSubmit(updatePassword)} className="space-y-4">
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-[var(--text-secondary)] mb-2">Current Password</label>
              <input type="password" className="input-field" placeholder="••••••••"
                {...passwordForm.register('currentPassword', { required: 'Required' })} />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-[var(--text-secondary)] mb-2">New Password</label>
                <input type="password" className="input-field" placeholder="Min. 8 chars"
                  {...passwordForm.register('newPassword', { required: 'Required', minLength: { value: 8, message: 'Min. 8 characters' } })} />
                {passwordForm.formState.errors.newPassword && <p className="text-rose-400 text-xs mt-1">{passwordForm.formState.errors.newPassword.message}</p>}
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-[var(--text-secondary)] mb-2">Confirm New Password</label>
                <input type="password" className="input-field" placeholder="Confirm"
                  {...passwordForm.register('confirmPassword', { required: 'Required' })} />
              </div>
            </div>
            <div className="pt-2">
              <button type="submit" disabled={saving} className="btn-primary w-full sm:w-auto">
                {saving ? <RiLoader4Line className="animate-spin text-xl" /> : <RiLockLine className="text-xl" />}
                Update Password
              </button>
            </div>
          </form>
        </motion.div>
      )}

      {/* Danger Zone Tab */}
      {activeTab === 'danger' && (
        <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="card !border-rose-500/20 !bg-rose-500/5">
          <div className="flex items-center gap-2 mb-4">
            <RiShieldLine className="text-rose-500 text-2xl" />
            <h3 className="text-rose-500 font-bold text-lg">Danger Zone</h3>
          </div>
          <p className="text-[var(--text-secondary)] text-sm mb-8 leading-relaxed">
            These actions are permanent and cannot be undone. Please be certain before proceeding.
          </p>
          <div className="p-8 bg-rose-600/5 rounded-[2rem] border border-rose-500/20 shadow-sm relative overflow-hidden">
            <div className="relative z-10">
              <h4 className="text-[var(--text-primary)] font-bold mb-1 text-base">Delete Account</h4>
              <p className="text-[var(--text-secondary)] text-sm mb-8 leading-relaxed max-w-lg">This will permanently delete your profile, all your notes, and all associated metadata. This action cannot be undone.</p>
              <form onSubmit={deleteForm.handleSubmit(deleteAccount)} className="flex flex-col sm:flex-row gap-4">
                <input type="password" className="input-field flex-1 !bg-[var(--card-bg)] border-rose-500/10 focus:border-rose-500" placeholder="Enter password to confirm"
                  {...deleteForm.register('password', { required: 'Required' })} />
                <button type="submit" disabled={deleting}
                  className="flex items-center justify-center gap-3 bg-rose-600 hover:bg-rose-500 text-white font-bold px-8 py-4 rounded-2xl text-sm transition-all shadow-lg shadow-rose-500/20 disabled:opacity-60 active:scale-95">
                  {deleting ? <RiLoader4Line className="animate-spin text-xl" /> : <RiDeleteBinLine className="text-xl" />}
                  Delete Permanently
                </button>
              </form>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
