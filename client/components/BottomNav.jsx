import clsx from 'clsx';

const NAV_ITEMS = [
  { id: 'tasks', label: 'Home', icon: '⬡' },
  { id: 'replies', label: 'Replies', icon: '💬' },
  { id: 'todos', label: 'Tasks', icon: '✓' },
  { id: 'insights', label: 'Insights', icon: '✦' },
];

export default function BottomNav({ activeTab, setActiveTab }) {
  return (
    <nav className="bottom-nav fixed bottom-0 left-0 right-0 sm:hidden z-50"
      style={{
        background: 'rgba(15,23,42,0.96)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderTop: '1px solid rgba(255,255,255,0.08)',
      }}
    >
      <div className="flex justify-around items-center px-2 pt-2 pb-2">
        {NAV_ITEMS.map((item) => {
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={clsx(
                'flex flex-col items-center gap-0.5 px-4 py-1.5 rounded-xl transition-all',
                active ? 'text-brand-blue' : 'text-text-muted'
              )}
            >
              <span className="text-xl leading-none">{item.icon}</span>
              <span className="text-[10px] font-semibold">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
