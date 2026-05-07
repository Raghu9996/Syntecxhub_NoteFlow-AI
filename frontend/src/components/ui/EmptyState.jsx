import { motion } from 'framer-motion';

export default function EmptyState({ icon, title, description, action }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center py-20 text-center"
    >
      <div className="mb-4 opacity-60">{icon}</div>
      <h3 className="text-[var(--text-primary)] font-semibold text-lg mb-2">{title}</h3>
      <p className="text-[var(--text-secondary)] text-sm max-w-xs mb-6 leading-relaxed">{description}</p>
      {action && action}
    </motion.div>
  );
}
