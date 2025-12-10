import { useEffect, useRef } from 'react';

import type { AnimationItem } from 'lottie-web';

interface UseResponsiveLottieProps {
  mobile: string;
  tablet: string;
  desktop: string;
}

export const useResponsiveLottie = ({
  mobile,
  tablet,
  desktop,
}: UseResponsiveLottieProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<AnimationItem | null>(null);
  const currentBp = useRef<string>('');

  const getBp = (w: number) =>
    w < 768 ? 'mobile' : w < 1440 ? 'tablet' : 'desktop';
  const getUrl = (bp: string) => ({ mobile, tablet, desktop })[bp];

  const loadAnimation = async (bp: string) => {
    const lottieModule = await import('lottie-web/build/player/lottie_light');
    const url = getUrl(bp);
    if (!url) return;
    const data = await (await fetch(url)).json();
    if (containerRef.current && data.w && data.h) {
      containerRef.current.style.aspectRatio = `${data.w}/${data.h}`;
    }
    animationRef.current?.destroy();
    animationRef.current = (lottieModule.default || lottieModule).loadAnimation(
      {
        container: containerRef.current!,
        animationData: data,
        loop: true,
        autoplay: true,
        rendererSettings: { preserveAspectRatio: 'xMidYMid meet' },
      },
    );
  };

  useEffect(() => {
    if (!containerRef.current) return;

    const handle = () => {
      const bp = getBp(window.innerWidth);
      if (currentBp.current !== bp) {
        currentBp.current = bp;
        loadAnimation(bp);
      }
    };

    const obs = new IntersectionObserver(
      ([e]) => e.isIntersecting && handle(),
      { threshold: 0.1 },
    );
    obs.observe(containerRef.current);
    window.addEventListener('resize', handle);

    return () => {
      animationRef.current?.destroy();
      obs.disconnect();
      window.removeEventListener('resize', handle);
    };
  }, [mobile, tablet, desktop]);

  return containerRef;
};
