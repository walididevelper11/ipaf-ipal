import { useRef, useState } from 'react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { Download, X } from 'lucide-react';

function IpafStencilMark({ className = 'h-12', color = '#ffffff' }) {
  return (
    <svg
      viewBox="0 0 360 120"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="IPAF"
    >
      <rect x="4" y="6" width="352" height="108" stroke={color} strokeWidth="6" />
      <rect x="24" y="22" width="24" height="76" fill={color} />
      <path d="M68 22H128C144 22 154 32 154 48C154 64 144 74 128 74H92V98H68V22ZM92 42V55H122C127 55 130 52 130 48.5C130 45 127 42 122 42H92Z" fill={color} />
      <path d="M134 4L236 98H206L187 79H156L134 4ZM164 60H179L171 52L164 60Z" fill={color} />
      <path d="M236 22H334V44H262V54H318V74H262V98H236V22Z" fill={color} />
    </svg>
  );
}

function PalStencilMark({ className = 'h-11', color = '#111111' }) {
  return (
    <svg
      viewBox="0 0 340 105"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="PAL"
    >
      <path d="M10 16H74C92 16 104 27 104 45C104 63 92 74 74 74H38V98H10V16ZM38 37V53H70C76 53 79 50 79 45C79 40 76 37 70 37H38Z" fill={color} />
      <path d="M138 2L224 98H192L173 76H135L116 98H88L138 2ZM145 55H163L154 44L145 55Z" fill={color} />
      <path d="M232 16H260V75H330V98H232V16Z" fill={color} />
    </svg>
  );
}

export default function CertificatePDF({ user, onClose }) {
  const certRef = useRef();
  const [downloading, setDownloading] = useState(false);

  const handleDownloadPDF = async () => {
    setDownloading(true);
    try {
      const canvas = await html2canvas(certRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff',
      });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      const safeName = (user.certificateNo || 'certificate').replace(/[^a-zA-Z0-9_-]/g, '_');
      pdf.save(`${safeName}.pdf`);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/85 flex items-center justify-center p-3 md:p-6 z-50 overflow-y-auto">
      <div className="bg-[#141414] border border-[#fff200]/40 rounded-xl max-w-4xl w-full p-4 my-auto">
        <div className="flex justify-between items-center mb-3 pb-3 border-b border-gray-800">
          <h3 className="font-bold text-[#fff200] text-sm md:text-base">
            Certificate &amp; PAL Card ({user.certificateNo || 'N/A'})
          </h3>
          <div className="flex gap-2">
            <button
              onClick={handleDownloadPDF}
              disabled={downloading}
              className="flex items-center gap-1.5 bg-[#fff200] hover:bg-yellow-300 disabled:opacity-60 text-black font-bold px-3.5 py-1.5 rounded text-xs md:text-sm"
            >
              <Download size={15} />
              {downloading ? 'Generating...' : 'Download PDF'}
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-gray-300 hover:text-[#fff200]"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        <div className="overflow-x-auto bg-[#1f1f1f] p-3 rounded-lg">
          <div
            ref={certRef}
            className="relative w-[760px] min-h-[1040px] mx-auto bg-white text-[#111] overflow-hidden shadow-xl select-none"
          >
            {/* Top-left yellow curved wave */}
            <svg
              viewBox="0 0 760 220"
              className="absolute top-0 left-0 w-full h-[220px] pointer-events-none"
              preserveAspectRatio="none"
            >
              <path
                d="M0,0 L495,0 C385,95 215,175 0,210 Z"
                fill="#fff200"
              />
            </svg>

            {/* Top-left IPAF logo */}
            <div className="relative z-10 pt-5 pl-7">
              <IpafStencilMark className="h-[88px] w-auto" color="#ffffff" />
            </div>

            {/* Left yellow vertical accent line */}
            <div className="absolute left-10 top-[218px] bottom-[56px] w-[3px] bg-[#fff200]" />

            {/* Diagonal watermark */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center z-10">
              <span className="text-[76px] font-bold tracking-wider text-gray-400/30 -rotate-[46deg] whitespace-nowrap">
                Verify at ipaf.org
              </span>
            </div>

            {/* Center Certificate Content */}
            <div className="relative z-20 px-16 pt-10 text-center">
              <h1 className="text-[42px] font-extrabold tracking-tight text-[#111] leading-tight">
                Operator Training Certificate
              </h1>

              <p className="text-[15px] text-[#222] mt-6">
                This is to certify that
              </p>

              <h2 className="text-[28px] font-extrabold uppercase tracking-wide text-[#111] mt-2">
                {user.fullName}
              </h2>

              <p className="text-[15px] text-[#222] mt-5">
                has successfully achieved the high standards required for the operation of the following categories
              </p>

              <p className="text-[17px] font-extrabold text-[#111] mt-5">
                {user.categoriesText}
              </p>

              <div className="mt-8 space-y-4">
                <div>
                  <p className="text-[15px] text-[#333]">Certificate No:</p>
                  <p className="text-[22px] font-extrabold text-[#111]">
                    {user.certificateNo}
                  </p>
                </div>

                <div>
                  <p className="text-[15px] text-[#333]">Date Assessed:</p>
                  <p className="text-[20px] font-extrabold text-[#111]">
                    {user.dateAssessed}
                  </p>
                </div>

                <div>
                  <p className="text-[15px] text-[#333]">Expiry Date:</p>
                  <p className="text-[20px] font-extrabold text-[#111]">
                    {user.expiryDate}
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <p className="text-[15px] text-[#333]">Signed on behalf of the</p>
                <p className="text-[18px] font-extrabold text-[#111] mt-0.5">
                  International Powered Access Federation
                </p>

                {/* Signature stroke */}
                <svg
                  viewBox="0 0 220 65"
                  className="w-44 h-12 mx-auto mt-3"
                  fill="none"
                >
                  <path
                    d="M20 44 C45 14, 72 10, 62 42 C58 55, 88 26, 115 36 C135 43, 152 24, 198 34"
                    stroke="#1b4f9c"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              <div className="mt-4">
                <p className="text-[14px] text-[#333]">
                  Training Centre where the course was conducted
                </p>
                <p className="text-[18px] font-extrabold text-[#111] mt-1">
                  {user.trainingCentre}
                </p>
              </div>
            </div>

            {/* Bottom-right grey curved wave */}
            <svg
              viewBox="0 0 760 260"
              className="absolute bottom-0 right-0 w-full h-[260px] pointer-events-none"
              preserveAspectRatio="none"
            >
              <path
                d="M395,260 C465,165 595,95 760,72 L760,260 Z"
                fill="#c9cbce"
              />
            </svg>

            {/* Bottom-left IPAF badge & notes */}
            <div className="absolute left-16 bottom-12 z-20 max-w-[390px] text-left">
              <div className="inline-flex items-end border-[3px] border-[#111] bg-[#fff200] px-2 py-0.5">
                <IpafStencilMark className="h-11 w-auto" color="#111111" />
                <span className="text-[11px] font-black leading-none ml-0.5 mb-0.5">
                  .org
                </span>
              </div>

              <p className="text-[15px] font-extrabold text-[#111] mt-3">
                The world authority in powered access
              </p>
              <p className="text-[11px] italic text-[#222] mt-0.5">
                Training certified by Bureau Veritas as conforming with ISO 18878
              </p>
              <p className="text-[10px] text-[#333] mt-1 leading-snug">
                Warning: This certificate alone should not be accepted as proof of training. Only a current PAL Card can provide proof of training and identity.
              </p>
            </div>

            {/* Bottom-right PAL Card */}
            <div className="absolute right-3 bottom-0 z-30 w-[232px] rounded-t-2xl bg-[#fff200] border-t-4 border-x-4 border-[#fff200] shadow-xl overflow-hidden text-[#111]">
              <div className="px-3 pt-2.5 pb-1.5 flex flex-col items-center">
                <PalStencilMark className="h-12 w-auto" color="#111111" />
                <p className="text-[10px] font-black tracking-wider mt-0.5">
                  POWERED ACCESS LICENCE
                </p>
                <p className="text-[12px] font-extrabold uppercase mt-1 truncate w-full text-center">
                  {user.fullName}
                </p>
              </div>

              <div className="px-3 pb-2 flex items-start justify-between gap-2">
                <div className="text-[10px] leading-tight space-y-1 min-w-0">
                  <p className="font-extrabold text-[11px]">{user.certificateNo}</p>
                  <div>
                    <p className="text-[8px] font-bold text-gray-800">ASSESSED</p>
                    <p className="font-extrabold">{user.dateAssessed}</p>
                  </div>
                  <div>
                    <p className="text-[8px] font-bold text-gray-800">EXPIRY DATE</p>
                    <p className="font-extrabold">{user.expiryDate}</p>
                  </div>
                  <div>
                    <p className="text-[8px] font-bold text-gray-800">TYPES</p>
                    <p className="font-extrabold">{user.typesShort}</p>
                  </div>
                </div>

                {user.photoUrl ? (
                  <img
                    src={user.photoUrl}
                    alt={user.fullName}
                    crossOrigin="anonymous"
                    className="w-[82px] h-[104px] object-cover border-2 border-[#fff200] bg-sky-200 shrink-0"
                  />
                ) : (
                  <div className="w-[82px] h-[104px] border-2 border-[#fff200] bg-white/80 flex items-center justify-center text-[10px] font-bold shrink-0">
                    PHOTO
                  </div>
                )}
              </div>

              <div className="px-3 pb-2.5 pt-1 flex justify-center">
                <div className="w-full border-[3px] border-[#111] px-2 py-1 flex justify-center">
                  <IpafStencilMark className="h-10 w-auto" color="#111111" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
