import { useState } from 'react';
import { ProjectItem } from '../data/portfolioData';

import aiCureCueImg from '../assets/images/project_ai_cure_cue_1794985289926.jpg';
import venueBookingImg from '../assets/images/project_venue_booking_1794985290499.jpg';
import lumoraAiImg from '../assets/images/project_lumora_ai_1794985292162.jpg';
import employeeMgmtImg from '../assets/images/project_employee_mgmt_1794985292807.jpg';
import flightHotelWebImg from '../assets/images/project_flight_hotel_web_1794985291954.jpg';
import islamabadAppImg from '../assets/images/project_islamabad_app_1794985293068.jpg';
import taskManagerImg from '../assets/images/project_task_manager_1794985293438.jpg';
import ecommerceBiImg from '../assets/images/project_ecommerce_bi_1794985293505.jpg';
import bitcoinAnalysisImg from '../assets/images/project_bitcoin_analysis_1794985296360.jpg';
import libraryCppImg from '../assets/images/project_library_cpp_1794985295693.jpg';

const PROJECT_IMAGES: Record<ProjectItem['visualType'], string> = {
  'ai-cure-cue': aiCureCueImg,
  'booking-venue': venueBookingImg,
  'ai-lumora': lumoraAiImg,
  'management-employee': employeeMgmtImg,
  'booking-travel-web': flightHotelWebImg,
  'booking-travel-app': islamabadAppImg,
  'productivity-task': taskManagerImg,
  'analytics-ecommerce': ecommerceBiImg,
  'analytics-bitcoin': bitcoinAnalysisImg,
  'cpp-library': libraryCppImg,
};

interface Props {
  visualType: ProjectItem['visualType'];
  title: string;
  large?: boolean;
  tall?: boolean;
}

export function ProjectPreviewGraphic({
  visualType,
  title,
  large = false,
  tall = false,
}: Props) {
  const [imgError, setImgError] = useState(false);
  const src = PROJECT_IMAGES[visualType];

  const heightClass = large
    ? 'h-56 sm:h-72 lg:h-full lg:min-h-[280px]'
    : tall
      ? 'h-48 sm:h-60'
      : 'h-44 sm:h-48';

  return (
    <div
      className={`relative w-full overflow-hidden bg-[#10243F] ${heightClass}`}
    >
      {!imgError && src ? (
        <img
          src={src}
          alt={`${title} project preview`}
          referrerPolicy="no-referrer"
          loading={large ? 'eager' : 'lazy'}
          onError={() => setImgError(true)}
          className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#10243F] via-[#0D203B] to-[#171717] p-6 text-center">
          <span className="font-serif text-lg font-semibold text-[#F8F4EC]">
            {title}
          </span>
        </div>
      )}

      {/* Subtle corner contrast scrim so the flip icon button remains legible on bright photos */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-bl from-[#10243F]/45 via-transparent to-[#10243F]/20"
      />
    </div>
  );
}
