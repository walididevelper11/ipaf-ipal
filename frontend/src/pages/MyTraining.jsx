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
    const expiry = new Date(`${parts[2]}-${parts[1]}-${parts[0]}`);
    return expiry < new Date();
  };

  if (!user) return null;

  const expired = isExpired(user.expiryDate);

  return (
    <div className="min-h-screen flex justify-center bg-gray-100">
      <div className="w-full max-w-[430px] min-h-screen bg-white pb-20">
        <div className="flex justify-between items-center px-5 py-4 border-b border-gray-200">
          <h1 className="text-xl font-bold text-[#1a1a1a]">MY TRAINING</h1>
          <Plus size={24} className="text-gray-700" />
        </div>

        <div className="p-4 space-y-4">
          <div
            className={`rounded-xl p-5 ipaf-stripes-light relative shadow-sm ${
              expired ? 'opacity-65' : ''
            }`}
          >
            {expired && (
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="bg-orange-600 text-white px-4 py-1.5 rounded-full text-xs font-bold flex items-center gap-1 shadow">
                  <AlertCircle size={14} /> EXPIRED
                </span>
              </div>
            )}

            <div className="flex justify-between items-start mb-4">
              <span className="text-lg font-extrabold text-black">OPERATOR</span>
              <img src="/images/ipaf.jpeg" alt="IPAF" className="h-7 mix-blend-multiply" />
            </div>

            <div className="grid grid-cols-2 gap-y-4 text-black">
              <div>
                <p className="text-[11px] font-semibold text-gray-800">CATEGORY</p>
                <p className="text-base font-bold">{user.typesShort}</p>
              </div>
              <div>
                <p className="text-[11px] font-semibold text-gray-800">NUMBER</p>
                <p className="text-base font-bold">{user.certificateNo}</p>
              </div>
              <div>
                <p className="text-[11px] font-semibold text-gray-800">ASSESSED</p>
                <p className="text-base font-bold">{user.dateAssessed}</p>
              </div>
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-[11px] font-semibold text-gray-800">EXPIRY DATE</p>
                  <p className="text-base font-bold">{user.expiryDate}</p>
                </div>
                <ArrowRight size={20} />
              </div>
            </div>
          </div>
        </div>

        <BottomNav />
      </div>
    </div>
  );
}
