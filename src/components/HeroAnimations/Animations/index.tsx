import { useEffect } from 'react';

import { useResponsiveLottie } from '@/hooks/useLazyLottie';

const Animations = () => {
  const containerRef = useResponsiveLottie({
    mobile: '/animations/hero-mobile.json',
    tablet: '/animations/hero-tablet.json',
    desktop: '/animations/hero-desktop.json',
  });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new MutationObserver(() => {
      observer.disconnect();
    });

    observer.observe(el, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [containerRef]);

  return <div ref={containerRef} className="z-10 size-full" />;
};

export default Animations;
