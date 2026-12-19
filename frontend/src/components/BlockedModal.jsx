import { MessageCircle, Mail, AlertTriangle, X } from 'lucide-react';

export default function BlockedModal({ isOpen, onClose, message }) {
  if (!isOpen) return null;

  const whatsapp = import.meta.env.VITE_SUPPORT_WHATSAPP || '923155985843';
  const email = import.meta.env.VITE_SUPPORT_EMAIL || 'wk0644365@gmail.com';

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl max-w-sm w-full p-6 relative shadow-xl text-center">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-black"
        >
          <X size={20} />
        </button>

        <div className="w-14 h-14 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-3">
          <AlertTriangle size={28} />
        </div>

        <h2 className="text-lg font-bold text-gray-900 mb-2">
          Account Suspended / Blocked
        </h2>
        <p className="text-sm text-gray-600 mb-5">
          {message ||
            'Apka account block ya suspend kar diya gaya hai kisi issue ki wajah se. Support team se contact karein.'}
        </p>

        <div className="flex flex-col gap-3">
          <a
            href={`https://wa.me/${whatsapp}`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2 bg-green-600 text-white py-2.5 rounded-lg font-semibold text-sm hover:bg-green-700"
          >
            <MessageCircle size={18} />
            Contact on WhatsApp (03155985843)
          </a>

          <a
            href={`mailto:${email}`}
            className="flex items-center justify-center gap-2 bg-[#1a1a1a] text-white py-2.5 rounded-lg font-semibold text-sm hover:bg-black"
          >
            <Mail size={18} />
            Email Support ({email})
          </a>
        </div>
      </div>
    </div>
  );
}
