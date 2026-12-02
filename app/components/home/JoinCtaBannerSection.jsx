import Image from 'next/image';
import raceImage from '../../../public/Images/race.webp';
import { GAMECP_REGISTER_URL, SITE_NAME } from '../../data/siteData';
import { CheckCircle2 } from 'lucide-react';

const JoinCtaBannerSection = ({ onNavigate }) => (
  <section className="py-20">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-[var(--t-s5)] via-[var(--t-s1)] to-[var(--t-s4)] p-8 sm:p-12 shadow-[0_0_50px_color-mix(in_srgb,var(--t-accent)_22%,transparent)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-cinzel text-3xl sm:text-4xl font-black tracking-wide uppercase text-white leading-tight">
              YOUR RACE NEEDS <span className="text-amber-400">YOU</span>
            </h2>
            <p className="text-sm text-[#d6cdc5] max-w-lg">
              Enlist in {SITE_NAME} today and claim your Free OBT Starter Pack upon reaching Level 30. The fires of Crag Mine are burning.
            </p>
            <ul className="space-y-2.5 text-sm text-[#faf6f0]">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                Instant Account Registration & Zero Paywall
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                Free 7-Day Premium Service & Starter Booster
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                Active Guild Recruitment & 3x Daily Chip Wars
              </li>
            </ul>
            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => onNavigate('download')}
                className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 via-orange-600 to-[var(--t-deep)] hover:from-amber-400 hover:via-orange-500 hover:to-[var(--t-deep-hi)] text-white font-rajdhani text-xs sm:text-sm font-bold tracking-widest uppercase shadow-[0_0_24px_color-mix(in_srgb,var(--t-accent)_50%,transparent)] transition-all cursor-pointer"
              >
                DOWNLOAD NOW
              </button>
              <a
                href={GAMECP_REGISTER_URL || undefined}
                className="px-7 py-3.5 rounded-xl bg-[var(--t-s3)] hover:bg-[var(--t-s5)] border border-amber-500/40 text-amber-100 font-rajdhani text-xs sm:text-sm font-bold tracking-widest uppercase text-center transition-all cursor-pointer"
              >
                REGISTER ACCOUNT
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <Image src={raceImage} alt="Warriors from the three races" className="w-full h-auto" sizes="(max-width: 1023px) 100vw, 40vw" />
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default JoinCtaBannerSection;
