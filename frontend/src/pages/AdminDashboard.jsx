import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Eye, Edit, Trash2, Power, Plus, LogOut, X, Loader2 } from 'lucide-react';
import CertificateViewerModal from '../components/CertificateViewerModal';

const initialForm = {
  fullName: '',
  email: '',
  password: '',
  ipafId: '',
  certificateNo: '',
  categoriesText: 'Mobile Vertical (3a), Mobile Boom (3b)',
  typesShort: '3a, 3b',
  dateAssessed: '',
  expiryDate: '',
  trainingCentre: 'LiftWise Training Establishment',
};

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [photo, setPhoto] = useState(null);
  const [certificate, setCertificate] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [loadingUsers, setLoadingUsers] = useState(true);
  const [actionId, setActionId] = useState(null);
  const [viewUser, setViewUser] = useState(null);

  const token = localStorage.getItem('adminToken');

  const fetchUsers = async () => {
    setLoadingUsers(true);
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/admin/users`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUsers(res.data);
    } catch {
      localStorage.removeItem('adminToken');
      navigate('/admin/login');
    } finally {
      setLoadingUsers(false);
    }
  };

  useEffect(() => {
    if (!token) {
      navigate('/admin/login');
      return;
    }
    fetchUsers();
  }, [token, navigate]);

  const openAddModal = () => {
    setEditingId(null);
    setForm(initialForm);
    setPhoto(null);
    setCertificate(null);
    setModalOpen(true);
  };

  const handleEdit = (u) => {
    setEditingId(u._id);
    setForm({
      fullName: u.fullName || '',
      email: u.email || '',
      password: '',
      ipafId: u.ipafId || '',
      certificateNo: u.certificateNo || '',
      categoriesText: u.categoriesText || 'Mobile Vertical (3a), Mobile Boom (3b)',
      typesShort: u.typesShort || '3a, 3b',
      dateAssessed: u.dateAssessed || '',
      expiryDate: u.expiryDate || '',
      trainingCentre: u.trainingCentre || 'LiftWise Training Establishment',
    });
    setPhoto(null);
    setCertificate(null);
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const formData = new FormData();
      Object.keys(form).forEach((key) => formData.append(key, form[key]));
      if (photo) formData.append('photo', photo);
      if (certificate) formData.append('certificate', certificate);

      if (editingId) {
        await axios.put(
          `${import.meta.env.VITE_API_URL}/admin/users/${editingId}`,
          formData,
          { headers: { Authorization: `Bearer ${token}` } }
        );
      } else {
        await axios.post(`${import.meta.env.VITE_API_URL}/admin/users`, formData, {
          headers: { Authorization: `Bearer ${token}` },
        });
      }

      setModalOpen(false);
      setEditingId(null);
      setForm(initialForm);
      setPhoto(null);
      setCertificate(null);
      await fetchUsers();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to save user');
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggle = async (id) => {
    setActionId(id);
    try {
      await axios.patch(
        `${import.meta.env.VITE_API_URL}/admin/users/${id}/toggle`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      await fetchUsers();
    } finally {
      setActionId(null);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this user?')) return;
    setActionId(id);
    try {
      await axios.delete(`${import.meta.env.VITE_API_URL}/admin/users/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      await fetchUsers();
    } finally {
      setActionId(null);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen bg-[#111111] text-white p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="ipaf-stripes rounded-xl p-[2px] mb-6 shadow-lg">
          <div className="bg-[#141414] rounded-[10px] px-5 py-4 flex flex-wrap gap-3 justify-between items-center">
            <div className="flex items-center gap-3">
              <img src="/images/ipaf-logo.PNG" alt="IPAF" className="h-8" />
              <div>
                <h1 className="text-lg font-extrabold text-[#fff200] tracking-wide">
                  IPAF / ePAL ADMIN PANEL
                </h1>
                <p className="text-xs text-gray-400">
                  Manage users, accounts &amp; uploaded certificates
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                onClick={openAddModal}
                className="flex items-center gap-1.5 bg-[#fff200] hover:bg-yellow-300 text-black font-extrabold px-4 py-2 rounded-lg text-xs md:text-sm"
              >
                <Plus size={16} /> Add
              </button>
              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 bg-[#262626] hover:bg-red-600 text-white border border-[#fff200]/40 px-3.5 py-2 rounded-lg text-xs md:text-sm font-bold"
              >
                <LogOut size={15} /> Logout
              </button>
            </div>
          </div>
        </div>

        <div className="bg-[#171717] border border-[#fff200]/30 rounded-xl shadow-xl overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#fff200] text-black uppercase text-xs font-extrabold">
              <tr>
                <th className="p-3.5">Name</th>
                <th className="p-3.5">Email</th>
                <th className="p-3.5">Cert No</th>
                <th className="p-3.5">Expiry</th>
                <th className="p-3.5">Certificate</th>
                <th className="p-3.5">Status</th>
                <th className="p-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loadingUsers ? (
                <tr>
                  <td colSpan="7" className="p-8 text-center text-[#fff200]">
                    <span className="inline-flex items-center gap-2 font-semibold">
                      <Loader2 className="animate-spin" size={18} /> Loading users...
                    </span>
                  </td>
                </tr>
              ) : users.length === 0 ? (
                <tr>
                  <td colSpan="7" className="p-8 text-center text-gray-400">
                    No users found. Click <strong className="text-[#fff200]">Add</strong> to create one.
                  </td>
                </tr>
              ) : (
                users.map((u) => (
                  <tr key={u._id} className="border-b border-gray-800 hover:bg-[#202020]">
                    <td className="p-3.5 font-bold text-white">{u.fullName}</td>
                    <td className="p-3.5 text-gray-300">{u.email}</td>
                    <td className="p-3.5 text-[#fff200] font-semibold">{u.certificateNo}</td>
                    <td className="p-3.5 text-gray-300">{u.expiryDate}</td>
                    <td className="p-3.5 text-xs font-semibold">
                      {u.certificateUrl ? (
                        <span className="text-emerald-400">Uploaded</span>
                      ) : (
                        <span className="text-gray-500">Missing</span>
                      )}
                    </td>
                    <td className="p-3.5">
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-extrabold ${
                          u.isActive
                            ? 'bg-[#fff200] text-black'
                            : 'bg-red-950 text-red-300 border border-red-500/50'
                        }`}
                      >
                        {u.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="p-3.5">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => setViewUser(u)}
                          className="bg-[#fff200] text-black p-2 rounded-lg hover:bg-yellow-300"
                          title="View Uploaded Certificate"
                        >
                          <Eye size={15} />
                        </button>
                        <button
                          onClick={() => handleEdit(u)}
                          className="bg-[#2b2b2b] text-[#fff200] border border-[#fff200]/40 p-2 rounded-lg hover:bg-[#383838]"
                          title="Edit"
                        >
                          <Edit size={15} />
                        </button>
                        <button
                          disabled={actionId === u._id}
                          onClick={() => handleToggle(u._id)}
                          className={`p-2 rounded-lg font-bold disabled:opacity-50 ${
                            u.isActive
                              ? 'bg-orange-500 text-black hover:bg-orange-400'
                              : 'bg-emerald-500 text-black hover:bg-emerald-400'
                          }`}
                          title="Toggle Active/Inactive"
                        >
                          <Power size={15} />
                        </button>
                        <button
                          disabled={actionId === u._id}
                          onClick={() => handleDelete(u._id)}
                          className="bg-red-600 text-white p-2 rounded-lg hover:bg-red-500 disabled:opacity-50"
                          title="Delete"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-[#171717] border-2 border-[#fff200] rounded-xl max-w-2xl w-full p-6 my-auto text-white">
            <div className="flex justify-between items-center pb-3 mb-5 border-b border-gray-800">
              <h2 className="font-extrabold text-base text-[#fff200]">
                {editingId ? 'Edit User & Certificate' : 'Add User & Certificate'}
              </h2>
              <button
                onClick={() => !submitting && setModalOpen(false)}
                className="text-gray-400 hover:text-[#fff200]"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              <input
                type="text"
                required
                placeholder="Full Name"
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                className="bg-[#111] border border-gray-700 focus:border-[#fff200] outline-none p-2.5 rounded-lg text-sm"
              />
              <input
                type="email"
                required
                placeholder="User Login Gmail"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="bg-[#111] border border-gray-700 focus:border-[#fff200] outline-none p-2.5 rounded-lg text-sm"
              />
              <input
                type="text"
                required={!editingId}
                placeholder={editingId ? 'New Password (optional)' : 'User Login Password'}
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="bg-[#111] border border-gray-700 focus:border-[#fff200] outline-none p-2.5 rounded-lg text-sm"
              />
              <input
                type="text"
                required
                placeholder="Certificate No (e.g. OP/4184458)"
                value={form.certificateNo}
                onChange={(e) => setForm({ ...form, certificateNo: e.target.value })}
                className="bg-[#111] border border-gray-700 focus:border-[#fff200] outline-none p-2.5 rounded-lg text-sm"
              />
              <input
                type="text"
                required
                placeholder="Issue / Assessed Date (DD/MM/YYYY)"
                value={form.dateAssessed}
                onChange={(e) => setForm({ ...form, dateAssessed: e.target.value })}
                className="bg-[#111] border border-gray-700 focus:border-[#fff200] outline-none p-2.5 rounded-lg text-sm"
              />
              <input
                type="text"
                required
                placeholder="Expiry Date (DD/MM/YYYY)"
                value={form.expiryDate}
                onChange={(e) => setForm({ ...form, expiryDate: e.target.value })}
                className="bg-[#111] border border-gray-700 focus:border-[#fff200] outline-none p-2.5 rounded-lg text-sm"
              />
              <input
                type="text"
                placeholder="Categories Text"
                value={form.categoriesText}
                onChange={(e) => setForm({ ...form, categoriesText: e.target.value })}
                className="bg-[#111] border border-gray-700 focus:border-[#fff200] outline-none p-2.5 rounded-lg text-sm"
              />
              <input
                type="text"
                placeholder="Types Short (e.g. 3a, 3b)"
                value={form.typesShort}
                onChange={(e) => setForm({ ...form, typesShort: e.target.value })}
                className="bg-[#111] border border-gray-700 focus:border-[#fff200] outline-none p-2.5 rounded-lg text-sm"
              />
              <input
                type="text"
                placeholder="Training Centre"
                value={form.trainingCentre}
                onChange={(e) => setForm({ ...form, trainingCentre: e.target.value })}
                className="bg-[#111] border border-gray-700 focus:border-[#fff200] outline-none p-2.5 rounded-lg text-sm"
              />
              <input
                type="text"
                placeholder="IPAF ID"
                value={form.ipafId}
                onChange={(e) => setForm({ ...form, ipafId: e.target.value })}
                className="bg-[#111] border border-gray-700 focus:border-[#fff200] outline-none p-2.5 rounded-lg text-sm"
              />

              <div className="bg-[#111] border border-gray-700 p-2.5 rounded-lg text-xs">
                <label className="block text-[#fff200] font-bold mb-1">User Photo</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setPhoto(e.target.files?.[0] || null)}
                  className="w-full text-gray-300 file:mr-2 file:bg-[#fff200] file:text-black file:font-bold file:border-0 file:px-2.5 file:py-1 file:rounded"
                />
              </div>

              <div className="bg-[#111] border border-gray-700 p-2.5 rounded-lg text-xs">
                <label className="block text-[#fff200] font-bold mb-1">
                  Certificate File (PDF / JPG / PNG)
                </label>
                <input
                  type="file"
                  accept="application/pdf,image/*"
                  onChange={(e) => setCertificate(e.target.files?.[0] || null)}
                  className="w-full text-gray-300 file:mr-2 file:bg-[#fff200] file:text-black file:font-bold file:border-0 file:px-2.5 file:py-1 file:rounded"
                />
              </div>

              <div className="md:col-span-2 flex justify-end gap-2.5 pt-3 border-t border-gray-800">
                <button
                  type="button"
                  disabled={submitting}
                  onClick={() => setModalOpen(false)}
                  className="bg-[#2a2a2a] hover:bg-[#383838] text-white font-bold px-4 py-2.5 rounded-lg text-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 bg-[#fff200] hover:bg-yellow-300 disabled:opacity-60 text-black font-extrabold px-6 py-2.5 rounded-lg text-sm"
                >
                  {submitting && <Loader2 className="animate-spin" size={16} />}
                  {submitting
                    ? editingId
                      ? 'Updating...'
                      : 'Adding...'
                    : editingId
                    ? 'Update'
                    : 'Add'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {viewUser && (
        <CertificateViewerModal user={viewUser} onClose={() => setViewUser(null)} />
      )}
    </div>
  );
}
