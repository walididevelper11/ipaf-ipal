import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Plus, ArrowRight, AlertCircle } from 'lucide-react';
import BottomNav from '../components/BottomNav';

export default function MyTraining() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('userToken');
    if (!token) {
      navigate('/login');
      return;
    }

    axios
      .get(`${import.meta.env.VITE_API_URL}/user/me`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setUser(res.data))
      .catch(() => {
        localStorage.removeItem('userToken');
        navigate('/login');
      });
  }, [navigate]);

  const isExpired = (dateStr) => {
    if (!dateStr) return false;
    const parts = dateStr.split('/');
    if (parts.length !== 3) return false;
    const day = Number(parts[0]);
    const month = Number(parts[1]) - 1;
    const year = Number(parts[2]);
    const expiry = new Date(year, month, day, 23, 59, 59, 999);
    if (Number.isNaN(expiry.getTime())) return false;
    return expiry < new Date();
  };

  if (!user) return null;

  const expired = isExpired(user.expiryDate);

  const baseCard = {
    role: 'OPERATOR',
    typesShort: user.typesShort || '3a, 3b',
    certificateNo: user.certificateNo,
    dateAssessed: user.dateAssessed,
    expiryDate: user.expiryDate,
  };

  const cardsToShow = expired
    ? [
        { ...baseCard, id: 'active-card', expired: false },
        { ...baseCard, id: 'expired-card', expired: true },
      ]
    : [{ ...baseCard, id: 'active-card', expired: false }];

  return (
    <div className="min-h-screen flex justify-center bg-gray-100">
      <div className="w-full max-w-[430px] min-h-screen bg-white pb-20">
        <div className="flex justify-between items-center px-5 py-4 border-b border-gray-200">
          <h1 className="text-xl font-bold text-[#1a1a1a]">MY TRAINING</h1>
          <Plus size={24} className="text-gray-700" />
        </div>

        <div className="p-4 space-y-4">
          {cardsToShow.map((item) => (
            <div
              key={item.id}
              className={`rounded-xl p-5 ipaf-stripes-light relative shadow-sm select-none ${
                item.expired ? 'opacity-65' : ''
              }`}
            >
              {item.expired && (
                <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
                  <span className="bg-[#e64a2e] text-white px-5 py-1.5 rounded-full text-xs font-extrabold flex items-center gap-1.5 shadow-md">
                    <AlertCircle size={14} /> EXPIRED
                  </span>
                </div>
              )}

              <div className="flex justify-between items-start mb-4">
                <span className="text-lg font-extrabold text-black">
                  {item.role}
                </span>
              <img
  src="/images/ipaf.jpeg"
  alt="IPAF"
  className="h-12 w-auto shrink-0 object-contain mix-blend-multiply"
/>

              </div>

              <div className="grid grid-cols-2 gap-y-4 text-black">
                <div>
                  <p className="text-[11px] font-semibold text-gray-800">
                    CATEGORY
                  </p>
                  <p className="text-base font-bold">{item.typesShort}</p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold text-gray-800">
                    NUMBER
                  </p>
                  <p className="text-base font-bold">{item.certificateNo}</p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold text-gray-800">
                    ASSESSED
                  </p>
                  <p className="text-base font-bold">{item.dateAssessed}</p>
                </div>
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-[11px] font-semibold text-gray-800">
                      EXPIRY DATE
                    </p>
                    <p
                      className={`text-base font-bold ${
                        item.expired ? 'text-[#e06a4d]' : 'text-black'
                      }`}
                    >
                      {item.expiryDate}
                    </p>
                  </div>
                  <ArrowRight size={20} />
                </div>
              </div>
            </div>
          ))}
        </div>

        <BottomNav />
      </div>
    </div>
  );
}
