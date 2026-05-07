import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AreaChart, Area, PieChart, Pie, Cell, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import { RiBarChartLine, RiFileTextLine, RiPushpin2Fill, RiHeartLine, RiArchiveLine, RiDeleteBinLine, RiMagicLine, RiPulseLine } from 'react-icons/ri';
import api from '../../api/axios';

const COLORS = ['#6366f1', '#8b5cf6', '#06b6d4', '#10b981', '#f59e0b', '#f43f5e', '#ec4899', '#3b82f6'];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-4 rounded-2xl shadow-2xl backdrop-blur-xl">
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">{label}</p>
        {payload.map((p, i) => (
          <div key={i} className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color }} />
            <p className="text-sm font-bold text-slate-900 dark:text-white">{p.name}: {p.value}</p>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function AnalyticsPage() {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/analytics')
      .then(({ data }) => setAnalytics(data.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="p-10 max-w-7xl mx-auto space-y-10 animate-pulse">
        <div className="h-12 w-64 bg-slate-100 dark:bg-slate-800 rounded-2xl" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[1,2,3,4].map(i => <div key={i} className="h-32 bg-slate-100 dark:bg-slate-800 rounded-[2rem]" />)}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {[1,2,3,4].map(i => <div key={i} className="h-80 bg-slate-100 dark:bg-slate-800 rounded-[2.5rem]" />)}
        </div>
      </div>
    );
  }

  if (!analytics) return null;

  const { overview, notesByCategory, monthlyActivity, topTags, recentActivity, productivityTrend } = analytics;

  const overviewCards = [
    { label: 'Total Records', value: overview.total, icon: RiFileTextLine, color: 'text-indigo-600', bg: 'bg-indigo-50 dark:bg-indigo-500/10' },
    { label: 'Pinned Insights', value: overview.pinned, icon: RiPushpin2Fill, color: 'text-amber-600', bg: 'bg-amber-50 dark:bg-amber-500/10' },
    { label: 'Saved Favorites', value: overview.favorites, icon: RiHeartLine, color: 'text-rose-600', bg: 'bg-rose-50 dark:bg-rose-500/10' },
    { label: 'Cloud Storage', value: (overview.totalViews || 0).toLocaleString(), icon: RiMagicLine, color: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-500/10' },
  ];

  return (
    <div className="space-y-12 pb-20">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
         <p className="text-[10px] font-black text-indigo-500 uppercase tracking-[0.3em] mb-3">AI Intelligence Insights</p>
         <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">Workspace Analytics</h1>
      </motion.div>

      {/* Stats Bento Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {overviewCards.map(({ label, value, icon: Icon, color, bg }, i) => (
          <motion.div 
            key={label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm group hover:shadow-xl hover:shadow-indigo-500/5 transition-all"
          >
            <div className={`w-14 h-14 ${bg} rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110`}>
               <Icon className={`${color} text-2xl`} />
            </div>
            <p className="text-3xl font-black text-slate-900 dark:text-white mb-1">{value}</p>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{label}</p>
          </motion.div>
        ))}
      </div>

      {/* Primary Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white dark:bg-slate-900 p-10 rounded-[3rem] border border-slate-100 dark:border-slate-800 shadow-sm">
           <div className="flex items-center justify-between mb-10">
              <div>
                 <h3 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">Activity Velocity</h3>
                 <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">14-Day creation trend</p>
              </div>
              <RiPulseLine className="text-indigo-500 text-2xl" />
           </div>
           <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={productivityTrend}>
                 <defs>
                    <linearGradient id="colorNotes" x1="0" y1="0" x2="0" y2="1">
                       <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                       <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                    </linearGradient>
                 </defs>
                 <XAxis dataKey="date" tick={{ fill: '#94a3b8', fontSize: 10 }} axisLine={false} tickLine={false} />
                 <YAxis tick={{ fill: '#94a3b8', fontSize: 10 }} axisLine={false} tickLine={false} />
                 <Tooltip content={<CustomTooltip />} />
                 <Area type="monotone" dataKey="notes" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorNotes)" />
              </AreaChart>
           </ResponsiveContainer>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white dark:bg-slate-900 p-10 rounded-[3rem] border border-slate-100 dark:border-slate-800 shadow-sm">
           <div className="flex items-center justify-between mb-10">
              <div>
                 <h3 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">Top Categories</h3>
                 <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Neural net distribution</p>
              </div>
              <RiBarChartLine className="text-indigo-500 text-2xl" />
           </div>
           <div className="flex flex-col md:flex-row items-center gap-10">
              <ResponsiveContainer width="100%" height={250}>
                 <PieChart>
                    <Pie data={notesByCategory} dataKey="count" nameKey="category" cx="50%" cy="50%" innerRadius={60} outerRadius={100} strokeWidth={0} paddingAngle={5}>
                       {notesByCategory.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                 </PieChart>
              </ResponsiveContainer>
              <div className="w-full md:w-48 space-y-3">
                 {notesByCategory.slice(0, 5).map(({ category, count }, i) => (
                    <div key={category} className="flex items-center justify-between">
                       <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                          <span className="text-xs font-bold text-slate-500">{category}</span>
                       </div>
                       <span className="text-xs font-black text-slate-900 dark:text-white">{count}</span>
                    </div>
                 ))}
              </div>
           </div>
        </motion.div>
      </div>

      {/* Secondary Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         {/* Top Tags Bar Chart */}
         <div className="bg-white dark:bg-slate-900 p-10 rounded-[3rem] border border-slate-100 dark:border-slate-800 shadow-sm">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight mb-8">Frequent Labels</h3>
            <div className="space-y-6">
               {topTags.slice(0, 6).map(({ tag, count }, i) => (
                  <div key={tag} className="space-y-2">
                     <div className="flex justify-between items-center px-1">
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">#{tag}</span>
                        <span className="text-[10px] font-black text-indigo-500">{count} NOTES</span>
                     </div>
                     <div className="h-2 bg-slate-50 dark:bg-slate-800 rounded-full overflow-hidden border border-slate-100 dark:border-slate-800">
                        <motion.div 
                           initial={{ width: 0 }}
                           whileInView={{ width: `${(count / topTags[0].count) * 100}%` }}
                           transition={{ duration: 1, ease: "easeOut" }}
                           className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-500"
                        />
                     </div>
                  </div>
               ))}
            </div>
         </div>

         {/* Recent Interaction Log */}
         <div className="bg-white dark:bg-slate-900 p-10 rounded-[3rem] border border-slate-100 dark:border-slate-800 shadow-sm">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight mb-8">Interaction Stream</h3>
            <div className="space-y-4">
               {recentActivity.slice(0, 5).map((note, i) => (
                  <Link to={`/notes/${note._id}`} key={note._id} className="flex items-center gap-5 p-4 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800 border border-transparent hover:border-slate-100 dark:hover:border-slate-800 transition-all group">
                     <div className="w-10 h-10 bg-indigo-50 dark:bg-indigo-500/10 rounded-xl flex items-center justify-center text-indigo-600 font-black text-xs group-hover:scale-110 transition-transform">
                        {i + 1}
                     </div>
                     <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-slate-900 dark:text-white truncate">{note.title}</p>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{note.category}</p>
                     </div>
                     <div className="text-right flex-shrink-0">
                        <p className="text-[10px] font-black text-slate-900 dark:text-white uppercase">{note.wordCount || 0}w</p>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Verified</p>
                     </div>
                  </Link>
               ))}
            </div>
         </div>
      </div>
    </div>
  );
}
