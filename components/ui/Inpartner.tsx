import Image from 'next/image';
import React from 'react';

type PartnerLogoProps = {
  name: string;
  logo: string;
};

const PartnerLogo: React.FC<PartnerLogoProps> = ({ name, logo }) => {
  return (
    <div className="flex flex-col items-center">
      <div className="relative w-24 h-24 flex items-center justify-center">
        {/* Animated Green Circular Border */}
        <svg className="absolute top-0 left-0 w-full h-full z-0" viewBox="0 0 100 100">
          <defs>
            <linearGradient id="greenGradient" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#32cd32" />
              <stop offset="100%" stopColor="#adff2f" />
            </linearGradient>
          </defs>
          <circle
            className="animate-stroke"
            cx="50"
            cy="50"
            r="48"
            stroke="url(#greenGradient)"
            strokeWidth="4"
            fill="none"
            strokeDasharray="300"
            transform="rotate(90 50 50)"
          />
        </svg>

        {/* Partner Logo Inside */}
        <div className="w-20 h-20 rounded-full bg-white overflow-hidden z-10 shadow-md">
          <Image height={100} width={100} src={logo} alt={name} className="object-cover w-full h-full" />
        </div>
      </div>
      <p className="text-sm mt-2 font-medium text-gray-700 text-center">{name}</p>
    </div>
  );
};

const Inpartner = () => {
  return (
    <div className="w-full bg-green-100 py-10 border-t border-b my-4 border-green-300">
      <div className="max-w-7xl mx-auto px-4 flex flex-col items-center gap-8">
        <div className="text-xl font-semibold text-green-800 text-center">
          🤝 In Partnership With
        </div>
        <div className="flex flex-wrap items-center justify-center gap-12">
          <PartnerLogo name="Organic India" logo="/OrganicIndia.png" />
          <PartnerLogo name="Rohtas Organic Farm" logo="/indiFarm.png" />
          <PartnerLogo name="Individual Farmers" logo="/farmer1.jpg" />
        </div>
      </div>
    </div>
  );
};

export default Inpartner;
