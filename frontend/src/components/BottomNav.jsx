import { useNavigate, useLocation } from 'react-router-dom';
import { Star, CreditCard, HardHat, MoreHorizontal } from 'lucide-react';

export default function BottomNav() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const items = [
    { label: 'Experience', path: '/experience', icon: Star },
    { label: 'Training', path: '/training', icon: CreditCard },
    { label: 'Safety', path: '/safety', icon: HardHat },
    { label: 'More', path: '/more', icon: MoreHorizontal },
  ];

  return (
    <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-[#1a1a1a] text-white flex justify-around py-2 z-50 border-t border-gray-800">
      {items.map((item) => {
        const Icon = item.icon;
        const active = pathname.startsWith(item.path);
        return (
          <button
            key={item.path}
            onClick={() => navigate(item.path)}
            className={`flex flex-col items-center gap-1 text-xs ${
              active ? 'text-[#fff200]' : 'text-gray-300'
            }`}
          >
            <Icon size={20} />
            <span>{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}
