'use client';
import PricingModel from '@/components/custom/PricingModel';
import { TextShimmer } from '@/components/ui/text-shimmer';
import { UserDetailContext } from '@/context/UserDetailContext';
import Lookup from '@/data/Lookup';
import React, { useContext, useState, useEffect } from 'react';
import { useTheme } from 'next-themes';

function Pricing() {
  const { userDetail } = useContext(UserDetailContext);
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  const getBackgroundImage = () => {
    if (!mounted) {
      return "url('/background/bg.png')"; // default for hydration
    }

    return `url('/background/bg${resolvedTheme === 'dark' ? '-dark' : ''}.png')`;
  };

  return (
    <div
      className="relative w-full min-h-screen flex flex-col items-center bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: getBackgroundImage(),
      }}
    >
      <div className="mt-20 flex flex-col items-center md:px-32 lg:px-48 w-full ">
        <p className='text-6xl'>Plans & credits</p>
        <TextShimmer>{Lookup.PRICING_DESC}</TextShimmer>

        <PricingModel />
      </div>
    </div>
  );
}

export default Pricing;
