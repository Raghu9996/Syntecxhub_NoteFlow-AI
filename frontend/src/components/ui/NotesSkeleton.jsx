export default function NotesSkeleton({ viewMode = 'grid', count = 8 }) {
  if (viewMode === 'list') {
    return (
      <div className="space-y-2">
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className="glass rounded-xl px-5 py-4 border border-dark-400 flex items-center gap-4">
            <div className="flex-1 space-y-2">
              <div className="skeleton h-4 rounded-lg w-3/4" />
              <div className="skeleton h-3 rounded-lg w-1/2" />
            </div>
            <div className="skeleton h-5 w-16 rounded-full" />
            <div className="skeleton h-3 w-12 rounded" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="glass rounded-2xl p-5 border border-dark-400" style={{ animationDelay: `${i * 0.05}s` }}>
          <div className="flex items-center justify-between mb-4">
            <div className="skeleton h-5 w-16 rounded-full" />
            <div className="skeleton h-5 w-5 rounded-md" />
          </div>
          <div className="skeleton h-5 w-4/5 rounded-lg mb-2" />
          <div className="skeleton h-5 w-3/5 rounded-lg mb-4" />
          <div className="space-y-2 mb-4">
            <div className="skeleton h-3 w-full rounded" />
            <div className="skeleton h-3 w-5/6 rounded" />
            <div className="skeleton h-3 w-4/6 rounded" />
          </div>
          <div className="flex gap-1.5 mb-4">
            <div className="skeleton h-5 w-12 rounded-full" />
            <div className="skeleton h-5 w-16 rounded-full" />
          </div>
          <div className="flex justify-between pt-3 border-t border-dark-500">
            <div className="skeleton h-3 w-16 rounded" />
            <div className="skeleton h-3 w-10 rounded" />
          </div>
        </div>
      ))}
    </div>
  );
}
