import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * SplitLineReveal: Implements GPU-friendly GSAP masked line/word reveals.
 * - Uses pure 2D transform (`yPercent` + `opacity`) without expensive 3D `rotateX`.
 * - Tracks `hasRevealedRef` so switching language (updating `children`) never
 *   causes already-visible text to flash or stall back at opacity 0.
 */
export const SplitLineReveal = ({
  children,
  as: Component = 'div',
  className = '',
  delay = 0,
  stagger = 0.045,
  duration = 0.72,
  start = 'top 88%',
}) => {
  const containerRef = useRef(null);
  const hasRevealedRef = useRef(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || hasRevealedRef.current) return undefined;

    const inners = el.querySelectorAll('.line-split-inner');
    if (!inners.length) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        inners,
        {
          yPercent: 110,
          opacity: 0,
        },
        {
          yPercent: 0,
          opacity: 1,
          duration,
          ease: 'power3.out',
          stagger,
          delay,
          force3D: true,
          clearProps: 'willChange',
          scrollTrigger: {
            trigger: el,
            start,
            once: true,
            onEnter: () => {
              hasRevealedRef.current = true;
            },
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [delay, stagger, duration, start]);

  const renderContent = () => {
    if (typeof children === 'string') {
      const words = children.split(' ');
      return (
        <span className="inline-block">
          {words.map((word, i) => (
            <span
              key={`${i}-${word}`}
              className="inline-block overflow-hidden align-top mr-[0.26em] py-[1px]"
            >
              <span className="line-split-inner inline-block">
                {word}
              </span>
            </span>
          ))}
        </span>
      );
    }
    return children;
  };

  return (
    <Component ref={containerRef} className={`split-reveal-container ${className}`}>
      {renderContent()}
    </Component>
  );
};

export default SplitLineReveal;
