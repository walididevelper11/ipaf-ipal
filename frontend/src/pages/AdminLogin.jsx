import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function AdminLogin() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await axios.post(`${import.meta.env.VITE_API_URL}/auth/admin-login`, {
        username,
        password,
      });
      localStorage.setItem('adminToken', res.data.token);
      navigate('/admin');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid admin credentials');
    }
  };

  return (
    <div className="min-h-screen bg-[#1a1a1a] flex items-center justify-center p-4">
      <div className="bg-white rounded-xl max-w-sm w-full p-6 shadow-xl">
        <div className="flex justify-center mb-4">
          <img src="/images/ipaf.jpeg" alt="IPAF" className="h-12" />
        </div>
        <h1 className="text-xl font-bold text-center mb-1">Admin Panel Login</h1>
        <p className="text-xs text-gray-500 text-center mb-5">Enter admin username & password</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Username</label>
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="admin"
              className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-black"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-black"
            />
          </div>

          {error && <p className="text-red-600 text-xs font-semibold">{error}</p>}

          <button
            type="submit"
            className="w-full bg-[#fff200] hover:bg-yellow-400 text-black font-bold py-2.5 rounded-lg text-sm"
          >
            LOGIN TO ADMIN
          </button>
        </form>
      </div>
    </div>
  );
}
