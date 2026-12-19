import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft } from 'lucide-react';

export default function AddMachine() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    make: '',
    model: '',
    category: '',
    serialNumber: '',
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('userToken');
    await axios.post(`${import.meta.env.VITE_API_URL}/user/machines`, form, {
      headers: { Authorization: `Bearer ${token}` },
    });
    navigate('/experience');
  };

  return (
    <div className="min-h-screen flex justify-center bg-gray-100">
      <div className="w-full max-w-[430px] min-h-screen bg-[#f9f9f9]">
        <div className="bg-white flex items-center gap-3 px-4 py-4 border-b border-gray-200">
          <button onClick={() => navigate('/experience')}>
            <ArrowLeft size={22} />
          </button>
          <h1 className="text-lg font-bold">ADD MACHINE</h1>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <p className="text-sm font-bold">REQUIRED</p>

          <div>
            <label className="block text-xs text-gray-500 mb-1">MAKE</label>
            <input
              type="text"
              required
              value={form.make}
              onChange={(e) => setForm({ ...form, make: e.target.value })}
              className="w-full bg-white p-3 border border-gray-200 rounded outline-none"
            />
          </div>

          <div>
            <label className="block text-xs text-gray-500 mb-1">MODEL</label>
            <input
              type="text"
              required
              value={form.model}
              onChange={(e) => setForm({ ...form, model: e.target.value })}
              className="w-full bg-white p-3 border border-gray-200 rounded outline-none"
            />
          </div>

          <div>
            <label className="block text-xs text-gray-500 mb-1">CATEGORY</label>
            <input
              type="text"
              required
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="w-full bg-white p-3 border border-gray-200 rounded outline-none"
            />
          </div>

          <p className="text-sm font-bold pt-2">
            OPTIONAL <span className="text-xs font-semibold text-gray-600">(REQUIRED FOR PRE-USE CHECK)</span>
          </p>

          <div>
            <label className="block text-xs text-gray-500 mb-1">SERIAL/FLEET NUMBER</label>
            <input
              type="text"
              value={form.serialNumber}
              onChange={(e) => setForm({ ...form, serialNumber: e.target.value })}
              className="w-full bg-white p-3 border border-gray-200 rounded outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#fff200] text-black font-bold py-3.5 rounded-full text-sm mt-4"
          >
            ADD MACHINE
          </button>

          <p className="text-center text-xs underline text-gray-700 pt-2">
            CONTACT SUPPORT
          </p>
        </form>
      </div>
    </div>
  );
}
