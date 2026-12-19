import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { HardHat } from 'lucide-react';
import BottomNav from '../components/BottomNav';

const articles = [
  {
    id: 1,
    category: 'SAFETY AWARENESS',
    date: '08-DEC-2026',
    image: '/images/mewp-banner.jpeg',
    title:
      "NEW MEWP SITE INDUCTION VIDEO REINFORCES THAT SAFETY IS EVERYONE'S RESPONSIBILITY",
    summary:
      'IPAF has launched a new video to help raise awareness of MEWP risks and encourage safer working on site....',
    fullText:
      'The induction highlights site-specific hazards, operator familiarity, safe access procedures, and the importance of planning before any work at height begins. Every team member—including supervisors and spotters—plays a role in preventing incidents.',
  },
  {
    id: 2,
    category: 'PRE-USE CHECK',
    date: '04-DEC-2026',
    title: 'BEFORE YOU USE A MEWP: CHECK IT',
    summary:
      "Always carry out a pre-use inspection before operating a MEWP. Follow the manufacturer's instructions and record your inspection in ePAL....",
    fullText:
      'Inspect tyres, hydraulics, emergency lowering controls, guardrails, platform deck, warning decals, and ground/platform control panels before each shift. Never operate a defective machine—tag it out and report it immediately.',
  },
  {
    id: 3,
    category: 'FALL PROTECTION',
    date: '29-NOV-2026',
    title: 'WEARING A FULL-BODY HARNESS IN BOOM LIFTS',
    summary:
      'Operators working from boom-type MEWPs should wear a full-body harness with a short restraint lanyard attached to the designated anchor point....',
    fullText:
      'Always use the manufacturer-approved anchor point inside the basket and never attach a lanyard to external structures. Adjust the lanyard length so it acts as work restraint and prevents ejection in the event of a catapult effect.',
  },
  {
    id: 4,
    category: 'GROUND CONDITIONS',
    date: '22-NOV-2026',
    title: 'ASSESSING GROUND CONDITIONS BEFORE SETUP',
    summary:
      'Soft soil, slopes, underground voids, and unmarked drains are leading causes of MEWP overturns on construction sites....',
    fullText:
      'Walk the route and working area prior to moving the machine. Confirm load-bearing capacity, deploy spreader pads under outriggers when required, and stay clear of trenches, embankments, and freshly backfilled ground.',
  },
  {
    id: 5,
    category: 'HIGH VOLTAGE',
    date: '15-NOV-2026',
    title: 'KEEPING SAFE DISTANCE FROM OVERHEAD POWER LINES',
    summary:
      'Electrocution remains one of the most serious hazards during elevated work. Plan lift positions well clear of overhead lines....',
    fullText:
      'Maintain the minimum safe clearance distance required by local regulations and utility providers. Always treat overhead lines as live until confirmed isolated by the authorised utility, and brief the operator and spotter before elevating.',
  },
  {
    id: 6,
    category: 'WEATHER SAFETY',
    date: '09-NOV-2026',
    title: 'WIND SPEED LIMITS AND OUTDOOR MEWP OPERATION',
    summary:
      'Never exceed the maximum wind speed stated on the machine data plate when operating scissor lifts or booms outdoors....',
    fullText:
      'Monitor local weather forecasts and use an anemometer at platform height when gusty conditions are expected. Wind funnelling between tall buildings can exceed ground-level readings—lower the platform immediately if conditions deteriorate.',
  },
  {
    id: 7,
    category: 'RESCUE PLANNING',
    date: '02-NOV-2026',
    title: 'ALWAYS HAVE A GROUND-LEVEL RESCUE PLAN',
    summary:
      'Before elevating any MEWP, a site-specific rescue plan must be in place and a nominated ground person must know how to use the emergency controls....',
    fullText:
      'In a medical emergency, power failure, or entrapment situation, rapid lowering from ground level can save lives. Ensure the ground rescue person is briefed on the exact machine model and emergency lowering procedure before work starts.',
  },
  {
    id: 8,
    category: 'OVERHEAD HAZARDS',
    date: '26-OCT-2026',
    title: 'PREVENTING ENTRAPMENT AND CRUSHING INJURIES',
    summary:
      'Operators must constantly scan above and behind the platform when elevating near steel beams, pipework, ceilings, and gantries....',
    fullText:
      'Check secondary guarding devices before use, operate controls slowly near obstructions, and keep both feet firmly on the platform floor. Never lean over the guardrails while manoeuvring.',
  },
  {
    id: 9,
    category: 'LOAD LIMITS',
    date: '19-OCT-2026',
    title: 'RESPECT SAFE WORKING LOAD (SWL) AT ALL TIMES',
    summary:
      'Overloading a platform with extra tools, materials, or personnel compromises stability and increases the risk of tip-over....',
    fullText:
      'Check the rated capacity displayed inside the platform—including the total weight of operators, harnesses, tools, and materials. Never use a MEWP as a crane or stand on the guardrails to gain extra reach.',
  },
  {
    id: 10,
    category: 'FAMILIARISATION',
    date: '12-OCT-2026',
    title: 'MACHINE FAMILIARISATION IS MANDATORY',
    summary:
      'Holding a PAL Card confirms category training, but operators must still be familiarised with the specific make and model on site....',
    fullText:
      'Before using an unfamiliar machine, review the operator manual, control layout, safety devices, and emergency descent system. Log your machine familiarity and hours in the Experience tab.',
  },
  {
    id: 11,
    category: 'INCIDENT REPORTING',
    date: '05-OCT-2026',
    title: 'THE IMPORTANCE OF REPORTING NEAR MISSES',
    summary:
      'Reporting accidents, incidents, and near misses helps identify trends and improve safety guidance across the powered access industry....',
    fullText:
      'Anonymous near-miss reporting allows sites and manufacturers to address hazards before a serious injury occurs. Use the Accident Reporting option inside the More tab whenever an unsafe event takes place.',
  },
  {
    id: 12,
    category: 'TRAFFIC MANAGEMENT',
    date: '28-SEP-2026',
    title: 'EXCLUSION ZONES AND PEDESTRIAN SEGREGATION',
    summary:
      'Set up clear exclusion zones around active MEWPs to protect pedestrians and site workers from falling objects and moving traffic....',
    fullText:
      'Use barriers, cones, and clear signage around the machine footprint. When working near vehicle routes, assign a trained banksman or spotter and ensure flashing beacons and high-visibility clothing are used.',
  },
];

export default function Safety() {
  const navigate = useNavigate();
  const [expandedId, setExpandedId] = useState(null);

  const toggleArticle = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="min-h-screen flex justify-center bg-gray-100">
      <div className="w-full max-w-[430px] min-h-screen bg-[#f5f5f5] pb-20">
        <div className="bg-white px-5 py-4 border-b border-gray-200">
          <h1 className="text-xl font-bold">SAFETY</h1>
        </div>

        <div className="p-4 bg-white">
          <button
            onClick={() => navigate('/safety-guides')}
            className="w-full border border-black rounded-full py-3 px-5 flex items-center justify-center gap-3 font-bold text-sm"
          >
            <HardHat size={20} />
            SAFETY GUIDES
          </button>
        </div>

        {articles.map((article) => {
          const isOpen = expandedId === article.id;
          return (
            <div key={article.id} className="mt-2 bg-white p-4">
              <div className="flex justify-between text-xs font-bold text-gray-700 mb-3">
                <span>{article.category}</span>
                <span>{article.date}</span>
              </div>

              {article.image && (
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full rounded mb-3"
                />
              )}

              <h2 className="text-base font-bold leading-snug mb-2">
                {article.title}
              </h2>

              <p className="text-xs text-gray-600 mb-2 leading-relaxed">
                {article.summary}
              </p>

              {isOpen && (
                <p className="text-xs text-gray-800 mb-3 leading-relaxed border-l-2 border-[#fff200] pl-3">
                  {article.fullText}
                </p>
              )}

              <button
                type="button"
                onClick={() => toggleArticle(article.id)}
                className="text-xs underline font-semibold text-black"
              >
                {isOpen ? 'Hide article' : 'Show article'}
              </button>
            </div>
          );
        })}

        <BottomNav />
      </div>
    </div>
  );
}
