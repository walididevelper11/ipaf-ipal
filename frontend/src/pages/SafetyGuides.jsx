import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ChevronRight, X } from 'lucide-react';

const guides = [
  {
    title: 'CONSTRUCTION HOIST OPERATOR SAFETY GUIDE (EN)',
    category: 'Hoists',
    summary: 'Covers pre-start checks, landing gate interlocks, load limits, emergency stop procedures, and safe evacuation.',
  },
  {
    title: "OPERATOR' SAFETY GUIDE (EN)",
    category: 'MEWPs',
    summary: 'Core guidance on familiarisation, harness/restraint selection, ground assessment, and safe operation.',
  },
  {
    title: 'SITE SAFETY GUIDE (EN)',
    category: 'Site Management',
    summary: 'Planning, exclusion zones, traffic segregation, rescue planning, and supervisor responsibilities.',
  },
  {
    title: 'MEWP PRE-USE INSPECTION CHECKLIST (EN)',
    category: 'Inspection',
    summary: 'Daily walk-around items for tyres, hydraulics, structural welds, controls, and emergency lowering.',
  },
  {
    title: 'HARNESS & LANYARD SELECTION GUIDE (EN)',
    category: 'Fall Protection',
    summary: 'Difference between work restraint and fall arrest, anchor point rules, and inspection intervals.',
  },
  {
    title: 'OVERHEAD POWER LINES CLEARANCE GUIDE (EN)',
    category: 'Electrical Safety',
    summary: 'Safe standoff distances, permit-to-work checks, and spotter coordination near live lines.',
  },
  {
    title: 'GROUND CONDITIONS & OUTRIGGER SETUP (EN)',
    category: 'Stability',
    summary: 'Spreader pad sizing, slope limits, underground services, and overturn prevention.',
  },
  {
    title: 'EMERGENCY LOWERING & RESCUE PLAN (EN)',
    category: 'Rescue',
    summary: 'Ground-level rescue steps for entrapment, operator illness, or hydraulic/electrical faults.',
  },
  {
    title: 'WIND SPEED & WEATHER LIMITS GUIDE (EN)',
    category: 'Weather',
    summary: 'Beaufort scale reference, rated wind limits, and when to cease elevated work.',
  },
  {
    title: 'MAST CLIMBING WORK PLATFORMS (MCWP) GUIDE (EN)',
    category: 'MCWPs',
    summary: 'Tie-in inspection, decking gaps, load distribution, and safe access/egress.',
  },
  {
    title: 'KSA / GULF SITE INDUCTION & PERMIT NOTES (EN/AR)',
    category: 'Regional',
    summary: 'General site permit awareness, PPE discipline, and toolbox talk alignment for project sites.',
  },
  {
    title: 'BEZPEČNOSTNÍ PŘÍRUČKA PRO OBSLUHU (CS)',
    category: 'Czech',
    summary: 'Bezpečnostní pokyny pro obsluhu pracovních plošin a kontrolu před směnou.',
  },
  {
    title: 'GHIDUL DE SIGURANȚĂ PENTRU OPERATORI (RO)',
    category: 'Romanian',
    summary: 'Instrucțiuni de siguranță, verificări inițiale și plan de salvare pentru operatori.',
  },
  {
    title: 'GUIA DE SEGURANÇA DO OPERADOR (PT)',
    category: 'Portuguese',
    summary: 'Orientações de inspeção pré-uso, ancoragem e operação segura em altura.',
  },
  {
    title: 'GUÍA DE SEGURIDAD (ES)',
    category: 'Spanish',
    summary: 'Normas generales de prevención, estabilización y control de riesgos.',
  },
  {
    title: 'GUÍA DE SEGURIDAD PARA OPERADORES (ES)',
    category: 'Spanish',
    summary: 'Recomendaciones prácticas para operadores de plataformas elevadoras.',
  },
  {
    title: 'GUIDE DE SÉCURITÉ OPÉRATEUR (FR)',
    category: 'French',
    summary: 'Vérifications journalières, zones d’exclusion et procédures d’urgence.',
  },
  {
    title: 'SICHERHEITSHANDBUCH FÜR BEDIENER (DE)',
    category: 'German',
    summary: 'Rüstkontrollen, Restrisiken, PSA-Nutzung und sicheres Absenken.',
  },
];

export default function SafetyGuides() {
  const navigate = useNavigate();
  const [selectedGuide, setSelectedGuide] = useState(null);

  return (
    <div className="min-h-screen flex justify-center bg-gray-100">
      <div className="w-full max-w-[430px] min-h-screen bg-[#f5f5f5] pb-6">
        <div className="bg-white flex items-center gap-3 px-4 py-4 border-b border-gray-200 sticky top-0 z-10">
          <button onClick={() => navigate('/safety')}>
            <ArrowLeft size={22} />
          </button>
          <h1 className="text-lg font-bold">SAFETY GUIDES</h1>
        </div>

        <div className="p-4 space-y-3">
          {guides.map((g, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setSelectedGuide(g)}
              className="w-full text-left bg-white rounded-lg p-4 shadow-sm font-bold text-sm text-gray-900 flex items-center justify-between gap-3 hover:bg-yellow-50/60 transition-colors"
            >
              <div>
                <p>{g.title}</p>
                <p className="text-[11px] font-semibold text-gray-500 mt-1">{g.category}</p>
              </div>
              <ChevronRight size={18} className="text-gray-500 shrink-0" />
            </button>
          ))}
        </div>
      </div>

      {selectedGuide && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-sm w-full p-5 relative shadow-xl border-2 border-[#fff200]">
            <button
              type="button"
              onClick={() => setSelectedGuide(null)}
              className="absolute top-3 right-3 text-gray-500 hover:text-black"
            >
              <X size={20} />
            </button>
            <span className="inline-block bg-[#fff200] text-black text-[10px] font-extrabold px-2.5 py-0.5 rounded-full mb-2">
              {selectedGuide.category}
            </span>
            <h2 className="text-sm font-extrabold text-gray-900 mb-2">
              {selectedGuide.title}
            </h2>
            <p className="text-xs text-gray-700 leading-relaxed mb-4">
              {selectedGuide.summary}
            </p>
            <button
              type="button"
              onClick={() => setSelectedGuide(null)}
              className="w-full bg-[#1a1a1a] text-[#fff200] font-bold py-2.5 rounded-lg text-xs"
            >
              CLOSE
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
