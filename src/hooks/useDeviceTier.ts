import { useEffect, useState } from 'react';

export interface DeviceTier {
  isMobile: boolean;
  isLowPower: boolean;
  particleCount: number;
  enableEnvironment: boolean;
  dpr: [number, number];
}

function evaluateDeviceTier(): DeviceTier {
  if (typeof window === 'undefined') {
    return {
      isMobile: false,
      isLowPower: false,
      particleCount: 1000,
      enableEnvironment: true,
      dpr: [1, 2],
    };
  }

  const isMobile = window.innerWidth < 768;
  const cores = navigator.hardwareConcurrency ?? 8;
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
  const isLowPower = isMobile || cores <= 4 || memory <= 4;

  return {
    isMobile,
    isLowPower,
    particleCount: isLowPower ? 320 : 1000,
    enableEnvironment: !isLowPower,
    dpr: isLowPower ? [1, 1.5] : [1, 2],
  };
}

/**
 * Evaluates viewport and hardware hints to scale down particle counts,
 * environment reflections, and DPR on mobile and low-power devices.
 */
export function useDeviceTier(): DeviceTier {
  const [tier, setTier] = useState<DeviceTier>(evaluateDeviceTier);

  useEffect(() => {
    const onResize = () => setTier(evaluateDeviceTier());
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return tier;
}
