import { useEffect, useState } from 'react';
import { StarsBackground } from './stars-background';
import { ShootingStars } from './shooting-stars';

export default function BlogStars() {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
    const update = () => setAnimate(motion.matches);
    update();
    motion.addEventListener('change', update);
    return () => motion.removeEventListener('change', update);
  }, []);

  return (
    <>
      <StarsBackground allStarsTwinkle={animate} twinkleProbability={0} />
      {animate && <ShootingStars />}
    </>
  );
}
