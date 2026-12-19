import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import LegalModal from '../components/LegalModal';

export default function Splash() {
  const navigate = useNavigate();
  const [legalModal, setLegalModal] = useState(null);

  return (
    <div className="min-h-screen flex justify-center bg-[#141414]">
      <div className="w-full max-w-[430px] min-h-screen ipaf-stripes flex flex-col justify-between px-6 py-10 shadow-2xl">
        <div className="flex flex-col items-center mt-14 gap-7">
          <img
            src="/images/ipaf.jpeg"
            alt="IPAF"
            className="w-56 mix-blend-multiply"
          />
          <img
            src="/images/epal-logo.jpeg"
            alt="ePAL"
            className="w-44 mix-blend-multiply"
          />
          
        </div>

        <div className="flex flex-col items-center w-full mt-10">
          <button
            onClick={() => navigate('/login')}
            className="w-full bg-[#1a1a1a] text-white py-4 rounded-full font-semibold tracking-wide text-sm hover:bg-black"
          >
            LOG IN OR CREATE ACCOUNT
          </button>
          <p className="text-center text-xs text-gray-800 mt-4 px-2">
            By signing in, you agree to IPAF&apos;s{' '}
            <button
              type="button"
              onClick={() => setLegalModal('privacy')}
              className="underline font-bold hover:text-black"
            >
              Privacy Notice
            </button>{' '}
            and{' '}
            <button
              type="button"
              onClick={() => setLegalModal('terms')}
              className="underline font-bold hover:text-black"
            >
              Terms of Use
            </button>
          </p>
        </div>

        <div className="grid grid-cols-4 gap-2 items-end mt-10">
          <img src="/images/truck-lift.jpeg" alt="Boom Lift" className="w-full mix-blend-multiply" />
          <img src="/images/scissor-lift.jpeg" alt="Scissor Lift" className="w-full mix-blend-multiply" />
          <img src="/images/boom-lift.jpeg" alt="Mast Climber" className="w-full mix-blend-multiply" />
          <img src="/images/mast-climber.jpeg" alt="Truck Lift" className="w-full mix-blend-multiply" />
        </div>
      </div>

      <LegalModal type={legalModal} onClose={() => setLegalModal(null)} />
    </div>
  );
}
