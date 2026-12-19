import { useNavigate } from 'react-router-dom';
import {
  User,
  AlertTriangle,
  HelpCircle,
  MessageSquare,
  ThumbsUp,
  Info,
  Link2,
  Upload,
  ArrowRight,
} from 'lucide-react';
import BottomNav from '../components/BottomNav';

export default function More() {
  const navigate = useNavigate();
  const userData = JSON.parse(localStorage.getItem('userData') || '{}');

  const handleExportData = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      profile: userData,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `epal-data-${userData.certificateNo || 'user'}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const items = [
    {
      icon: User,
      title: 'VIEW, EDIT, DELETE MY PROFILE',
      sub: `IPAF ID: ${userData.ipafId || '1011 0265 7126 126'}`,
      url: 'https://www.ipaf.org/en/pal-card',
    },
    {
      icon: AlertTriangle,
      title: 'IPAF ACCIDENT REPORTING',
      sub: 'REPORT AN ACCIDENT OR NEAR MISS',
      url: 'https://www.ipaf.org/en/accident-reporting',
    },
    {
      icon: HelpCircle,
      title: 'FAQ',
      sub: 'GET HELP WITH EPAL AND MORE',
      url: 'https://www.ipaf.org/en/epal',
    },
    {
      icon: MessageSquare,
      title: 'SUPPORT',
      sub: 'GET IN TOUCH WITH IPAF',
      url: 'https://www.ipaf.org/en/contact-us',
    },
    {
      icon: ThumbsUp,
      title: 'FEEDBACK',
      sub: 'SHARE YOUR IDEAS AND FEEDBACK ON EPAL',
      url: 'https://www.ipaf.org/en',
    },
    {
      icon: Info,
      title: 'ADVERTS',
      sub: 'WHY AM I SEEING ADVERTS IN EPAL?',
      url: 'https://www.ipaf.org/en/privacy-policy',
    },
    {
      icon: Link2,
      title: 'LINK ACCOUNT',
      sub: '',
      url: 'https://www.ipaf.org/en/login',
    },
    {
      icon: Upload,
      title: 'EXPORT MY DATA',
      sub: '',
      action: handleExportData,
    },
  ];

  const handleLogout = () => {
    localStorage.removeItem('userToken');
    localStorage.removeItem('userData');
    navigate('/');
  };

  return (
    <div className="min-h-screen flex justify-center bg-gray-100">
      <div className="w-full max-w-[430px] min-h-screen bg-white pb-20">
        <div className="px-5 py-4 border-b border-gray-200">
          <h1 className="text-xl font-bold">MORE</h1>
        </div>

        <div className="p-4 space-y-3">
          {items.map((item, i) => {
            const Icon = item.icon;
            if (item.action) {
              return (
                <button
                  key={i}
                  type="button"
                  onClick={item.action}
                  className="w-full text-left ipaf-stripes-light rounded-xl p-4 flex items-center justify-between gap-3 active:scale-[0.99] transition-transform"
                >
                  <div className="flex items-center gap-3">
                    <Icon size={26} className="text-black shrink-0" />
                    <div>
                      <p className="text-[11px] font-bold text-black">{item.title}</p>
                      {item.sub && (
                        <p className="text-xs font-extrabold text-black">{item.sub}</p>
                      )}
                    </div>
                  </div>
                  <ArrowRight size={20} className="text-black shrink-0" />
                </button>
              );
            }

            return (
              <a
                key={i}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-left ipaf-stripes-light rounded-xl p-4 flex items-center justify-between gap-3 active:scale-[0.99] transition-transform"
              >
                <div className="flex items-center gap-3">
                  <Icon size={26} className="text-black shrink-0" />
                  <div>
                    <p className="text-[11px] font-bold text-black">{item.title}</p>
                    {item.sub && (
                      <p className="text-xs font-extrabold text-black">{item.sub}</p>
                    )}
                  </div>
                </div>
                <ArrowRight size={20} className="text-black shrink-0" />
              </a>
            );
          })}

          <div className="pt-4 pb-2 text-center space-y-4">
            <p className="text-sm text-gray-500 font-medium">
              Version: 3.2.4 (26092113)
            </p>
            <p className="text-sm text-gray-700">
              View{' '}
              <a
                href="https://www.ipaf.org/en/privacy-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="underline text-[#1d6fa5]"
              >
                Privacy Notice
              </a>{' '}
              and{' '}
              <a
                href="https://www.ipaf.org/en/terms-of-use"
                target="_blank"
                rel="noopener noreferrer"
                className="underline text-[#1d6fa5]"
              >
                Terms of Use
              </a>
            </p>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="w-full border border-black rounded-full py-3.5 font-bold text-sm mt-2 hover:bg-gray-100"
          >
            LOG OUT
          </button>
        </div>

        <BottomNav />
      </div>
    </div>
  );
}
