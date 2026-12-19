import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Upload, SlidersHorizontal } from 'lucide-react';
import BottomNav from '../components/BottomNav';

export default function Experience() {
  const navigate = useNavigate();
  const [tab, setTab] = useState('MACHINES');
  const [machines, setMachines] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem('userToken');
    if (!token) {
      navigate('/login');
      return;
    }
    axios
      .get(`${import.meta.env.VITE_API_URL}/user/machines`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setMachines(res.data))
      .catch(() => {});
  }, [navigate]);

  return (
    <div className="min-h-screen flex justify-center bg-gray-100">
      <div className="w-full max-w-[430px] min-h-screen bg-[#f9f9f9] pb-24 flex flex-col">
        <div className="bg-white flex justify-between items-center px-5 py-4 border-b border-gray-200">
          <h1 className="text-xl font-bold">MY EXPERIENCE</h1>
          <Upload size={20} />
        </div>

        <div className="p-4">
          <div className="grid grid-cols-2 bg-white rounded-md overflow-hidden shadow-sm">
            <button
              onClick={() => setTab('MACHINES')}
              className={`py-3 text-sm font-bold ${
                tab === 'MACHINES' ? 'border-b-2 border-black text-black' : 'text-gray-400'
              }`}
            >
              MACHINES
            </button>
            <button
              onClick={() => setTab('HISTORY')}
              className={`py-3 text-sm font-bold ${
                tab === 'HISTORY' ? 'border-b-2 border-black text-black' : 'text-gray-400'
              }`}
            >
              HISTORY
            </button>
          </div>

          <div className="bg-white rounded-md py-3 text-center mt-3 shadow-sm text-sm font-bold text-gray-500">
            TOTAL WORK: <span className="text-black">{machines.length} DAYS</span>
          </div>

          <div className="flex justify-end items-center gap-2 mt-4 text-sm font-semibold text-gray-700">
            <span>FILTER</span>
            <SlidersHorizontal size={16} />
          </div>

          {machines.length === 0 ? (
            <p className="text-center text-gray-500 text-sm mt-12">
              WE CANNOT FIND ANY MACHINES
            </p>
          ) : (
            <div className="mt-4 space-y-3">
              {machines.map((m) => (
                <div key={m._id} className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                  <p className="font-bold text-sm">{m.make} - {m.model}</p>
                  <p className="text-xs text-gray-600">Category: {m.category}</p>
                  {m.serialNumber && <p className="text-xs text-gray-500">Serial: {m.serialNumber}</p>}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 w-full max-w-[430px] flex justify-center">
          <button
            onClick={() => navigate('/add-machine')}
            className="bg-[#fff200] text-black font-bold px-8 py-3 rounded-full shadow-md text-sm"
          >
            ADD MACHINE
          </button>
        </div>

        <BottomNav />
      </div>
    </div>
  );
}
