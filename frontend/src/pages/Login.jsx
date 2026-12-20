import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ChevronDown } from 'lucide-react';
import BlockedModal from '../components/BlockedModal';

export default function Login() {
  const navigate = useNavigate();
  const [loginMode, setLoginMode] = useState('email'); // 'email' | 'mobile'
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [blockedOpen, setBlockedOpen] = useState(false);
  const [blockedMsg, setBlockedMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const apiUrl = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const cleaned = identifier.trim();
      const res = await axios.post(`${apiUrl}/auth/login`, {
        identifier: cleaned,
        email: loginMode === 'email' ? cleaned : '',
        password,
      });
      localStorage.setItem('userToken', res.data.token);
      localStorage.setItem('userData', JSON.stringify(res.data.user));
      navigate('/training');
    } catch (err) {
      if (err.response?.data?.blocked) {
        setBlockedMsg(
          err.response.data.message ||
            'Your account has been blocked or suspended. Please contact support.'
        );
        setBlockedOpen(true);
      } else {
        setError(err.response?.data?.message || 'Login failed. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex justify-center bg-[#141414]">
      <div className="w-full max-w-[430px] min-h-screen bg-[#f5f5f5] flex flex-col shadow-2xl">
        <div className="bg-[#1a1a1a] text-white px-4 py-3 flex justify-between items-center">
          <img src="/images/ipaf-logo.PNG" alt="IPAF" className="h-8 object-contain" />
          <div className="flex items-center gap-4 text-xs font-semibold tracking-wide">
            <button type="button" onClick={() => navigate('/')} className="hover:text-[#fff200]">
              ?
            </button>
            <span>KSA</span>
            <button type="button" onClick={() => navigate('/')} className="hover:text-[#fff200]">
              SIGN UP
            </button>
          </div>
        </div>

        <div className="ipaf-stripes px-5 py-6 border-b border-yellow-500/40">
          <h1 className="text-2xl font-extrabold text-[#1a1a1a] tracking-tight">LOG IN</h1>
          <p className="text-[11px] font-bold text-[#1a1a1a]/80 mt-0.5">
            KSA Operator Portal
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-5 flex-1 flex flex-col">
          <p className="text-xs font-bold text-[#1a1a1a] mb-4 flex items-center gap-2 tracking-wide">
            <span className="inline-block w-4 h-2.5 bg-[#1a1a1a]" />
            CHOOSE HOW TO LOG IN
          </p>

          <label className="block text-[11px] font-semibold text-gray-600 mb-1 tracking-wide">
            EMAIL OR MOBILE
          </label>
          <div className="flex border border-gray-400 bg-white mb-4">
            <input
              type={loginMode === 'email' ? 'email' : 'tel'}
              required
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder={loginMode === 'email' ? 'example@gmail.com' : '+966 50 123 4567'}
              className="flex-1 px-3 py-3 text-sm bg-[#f9f9c5] text-[#1a1a1a] outline-none"
            />
            <div className="relative border-l border-gray-300 bg-white flex items-center">
              <select
                value={loginMode}
                onChange={(e) => {
                  setLoginMode(e.target.value);
                  setIdentifier('');
                }}
                aria-label="Login method"
                className="appearance-none bg-transparent pl-3 pr-7 py-3 text-xs font-bold text-[#1a1a1a] outline-none cursor-pointer"
              >
                <option value="email">EMAIL</option>
                <option value="mobile">MOBILE</option>
              </select>
              <ChevronDown
                size={14}
                className="pointer-events-none absolute right-2 text-[#1a1a1a]"
              />
            </div>
          </div>

          <label className="block text-[11px] font-semibold text-gray-600 mb-1 tracking-wide">
            PASSWORD
          </label>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••••"
            className="w-full border border-gray-400 px-3 py-3 text-sm bg-white text-[#1a1a1a] outline-none mb-2"
          />

          <div className="text-right mb-6">
            <button
              type="button"
              onClick={() => {
                setBlockedMsg(
                  'Please contact the support team for password reset or KSA account assistance.'
                );
                setBlockedOpen(true);
              }}
              className="text-xs text-gray-600 hover:text-black"
            >
              Forgot my Password?
            </button>
          </div>

          {error && (
            <p className="text-red-600 text-xs mb-3 font-semibold">{error}</p>
          )}

          <div className="grid grid-cols-2 gap-3 mt-1">
            <button
              type="submit"
              disabled={loading}
              className="bg-[#fff200] hover:bg-yellow-400 disabled:opacity-60 text-[#1a1a1a] font-extrabold py-3.5 text-sm tracking-wide transition-colors"
            >
              {loading ? 'LOADING...' : 'LOG IN'}
            </button>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="bg-gray-300 hover:bg-gray-400 text-[#1a1a1a] font-extrabold py-3.5 text-sm tracking-wide transition-colors"
            >
              CANCEL
            </button>
          </div>
        </form>
      </div>

      <BlockedModal
        isOpen={blockedOpen}
        onClose={() => setBlockedOpen(false)}
        message={blockedMsg}
      />
    </div>
  );
}
