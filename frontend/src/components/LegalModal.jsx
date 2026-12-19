import { X, ShieldCheck, FileText } from 'lucide-react';

export default function LegalModal({ type, onClose }) {
  if (!type) return null;

  const isPrivacy = type === 'privacy';

  return (
    <div className="fixed inset-0 bg-black/75 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl max-w-md w-full p-5 relative shadow-2xl border-2 border-[#fff200] text-[#1a1a1a]">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-black"
          aria-label="Close"
        >
          <X size={20} />
        </button>

        <div className="flex items-center gap-2.5 mb-3">
          <div className="w-10 h-10 rounded-full bg-[#fff200] flex items-center justify-center text-black">
            {isPrivacy ? <ShieldCheck size={20} /> : <FileText size={20} />}
          </div>
          <div>
            <h2 className="text-base font-extrabold">
              {isPrivacy ? 'Privacy Notice' : 'Terms of Use'}
            </h2>
            <p className="text-[11px] text-gray-600 font-semibold">
              IPAF / ePAL — KSA Site &amp; Operator Portal
            </p>
          </div>
        </div>

        {isPrivacy ? (
          <div className="space-y-2.5 text-xs text-gray-700 leading-relaxed max-h-72 overflow-y-auto pr-1">
            <p>
              Is portal mein operator profile, PAL card details, certificate records, aur photo sirf verification aur training display ke liye store kiye jate hain.
            </p>
            <p>
              <strong>KSA Context:</strong> Saudi Arabia project sites par safety induction aur operator records ke liye account status (Active / Inactive) admin panel se control hota hai.
            </p>
            <p>
              Kisi bhi data correction ya account suspension ke liye support se rabta karein: WhatsApp <strong>03155985843</strong> ya email <strong>wk0644365@gmail.com</strong>.
            </p>
          </div>
        ) : (
          <div className="space-y-2.5 text-xs text-gray-700 leading-relaxed max-h-72 overflow-y-auto pr-1">
            <p>
              Is app/portal ka istemal sirf authorized operators aur training coordinators ke liye hai.
            </p>
            <p>
              <strong>KSA Context:</strong> Site entry ya audit ke waqt valid PAL card aur active account status zaroori hai; expired ya inactive records par restriction apply ho sakti hai.
            </p>
            <p>
              Unauthorized sharing ya record alteration allow nahi hai. Support: <strong>03155985843</strong> / <strong>wk0644365@gmail.com</strong>.
            </p>
          </div>
        )}

        <button
          onClick={onClose}
          className="mt-5 w-full bg-[#1a1a1a] hover:bg-black text-[#fff200] font-extrabold py-2.5 rounded-lg text-xs tracking-wide"
        >
          CLOSE
        </button>
      </div>
    </div>
  );
}
