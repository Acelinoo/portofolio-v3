import React, { useEffect, useRef, useContext, useCallback } from 'react';
import { useBlocker } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import TransitionContext from './TransitionContext';
import { useTheme } from '../theme/ThemeContext';

gsap.registerPlugin(ScrollTrigger);

// Pure Mathematically Consistent SVG Curve Topology (Original wave shape preserved)
const pInitial = 'M 0 100 Q 50 100 100 100 L 100 100 Q 50 100 0 100 Z';
const pCoverWave = 'M 0 35 Q 50 -35 100 35 L 100 100 Q 50 100 0 100 Z';
const pCoverFull = 'M 0 0 Q 50 0 100 0 L 100 100 Q 50 100 0 100 Z';
const pUncoverWave = 'M 0 0 Q 50 0 100 0 L 100 35 Q 50 -35 0 35 Z';
const pFinal = 'M 0 0 Q 50 0 100 0 L 100 0 Q 50 0 0 0 Z';

const CurveTransition = () => {
  const transitionCtx = useContext(TransitionContext);
  const { theme } = useTheme();
  const svgRef = useRef(null);
  const pathRef = useRef(null);
  const timelineRef = useRef(null);
  const rafIdsRef = useRef([]);
  const themeRef = useRef(theme);
  const isTransitioningRef = useRef(false);
  const isProceedingRef = useRef(false);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  const clearScheduledFrames = useCallback(() => {
    rafIdsRef.current.forEach((id) => cancelAnimationFrame(id));
    rafIdsRef.current = [];
  }, []);

  useEffect(() => {
    return () => {
      clearScheduledFrames();
      if (timelineRef.current) {
        timelineRef.current.kill();
        timelineRef.current = null;
      }
      if (window.__lenis) {
        window.__lenis.start();
      }
    };
  }, [clearScheduledFrames]);

  // Dynamic fill color: White in Dark Mode, Black in Light Mode
  const getFillColor = () => {
    const isDark =
      themeRef.current === 'dark' ||
      (typeof document !== 'undefined' &&
        document.documentElement.classList.contains('dark'));
    return isDark ? '#FFFFFF' : '#000000';
  };

  // Original wave morph animation with jeda/stutter bugs fixed:
  // 1. Freeze Lenis during cover/scroll snap so momentum doesn't fight transition
  // 2. Fix route check so entering /works/:slug doesn't falsely scroll to #works
  // 3. Replace blind setTimeout delay with requestAnimationFrame paint sync behind curtain
  // 4. Kill stale timelines & avoid re-registering handler on theme changes
  const executeTransitionAnimation = useCallback(
    (toUrl, onCoverComplete) => {
      if (isTransitioningRef.current) return;
      isTransitioningRef.current = true;

      const path = pathRef.current;
      const svg = svgRef.current;
      if (!path || !svg) {
        if (onCoverComplete) onCoverComplete();
        isTransitioningRef.current = false;
        isProceedingRef.current = false;
        return;
      }

      clearScheduledFrames();
      if (timelineRef.current) {
        timelineRef.current.kill();
        timelineRef.current = null;
      }

      const currentColor = getFillColor();
      svg.style.pointerEvents = 'auto';
      svg.style.visibility = 'visible';

      if (window.__lenis) {
        window.__lenis.stop();
      }

      // Speed:
      // -> Entering detail works: Slow & Cinematic
      // -> Returning to works/home (including swipe-back): Fast & Snappy
      const isEnteringDetail = toUrl.includes('/works/');
      const isReturningToWorks = toUrl === '/' || toUrl.includes('#works');
      const waveCoverTime = isEnteringDetail ? 0.6 : 0.32;
      const flatCoverTime = isEnteringDetail ? 0.2 : 0.1;
      const waveUncoverTime = isEnteringDetail ? 0.6 : 0.32;
      const flatUncoverTime = isEnteringDetail ? 0.2 : 0.1;

      const tl = gsap.timeline();
      timelineRef.current = tl;

      // PHASE 1: Wave sweeps up from bottom
      tl.set(path, {
        attr: { d: pInitial },
        fill: currentColor,
      })
        .to(path, {
          duration: waveCoverTime,
          attr: { d: pCoverWave },
          ease: 'power3.in',
        })
        .to(path, {
          duration: flatCoverTime,
          attr: { d: pCoverFull },
          ease: 'power2.out',
          onComplete: () => {
            // PHASE 2: Screen is 100% solid & covered
            if (isReturningToWorks) {
              sessionStorage.setItem('return_to_works', 'true');
            }

            // Execute route change / blocker.proceed() BEHIND the opaque curtain
            if (onCoverComplete) {
              onCoverComplete();
            }

            // Wait 2 rAF frames so React commits & paints the new route before peeling away
            const id1 = requestAnimationFrame(() => {
              // Snap scroll position while completely hidden
              if (isReturningToWorks) {
                if (window.__lenis) {
                  window.__lenis.scrollTo('#works', { immediate: true });
                } else {
                  const worksEl = document.getElementById('works');
                  if (worksEl) {
                    worksEl.scrollIntoView({ behavior: 'instant', block: 'start' });
                  }
                }
              } else {
                window.scrollTo(0, 0);
                if (window.__lenis) {
                  window.__lenis.scrollTo(0, { immediate: true });
                }
              }

              const id2 = requestAnimationFrame(() => {
                // PHASE 3: Peel away smoothly to top immediately after paint settles
                const uncoverTl = gsap.timeline();
                timelineRef.current = uncoverTl;

                uncoverTl
                  .set(path, {
                    attr: { d: pCoverFull },
                    fill: currentColor,
                  })
                  .to(path, {
                    duration: waveUncoverTime,
                    attr: { d: pUncoverWave },
                    ease: 'power3.inOut',
                  })
                  .to(path, {
                    duration: flatUncoverTime,
                    attr: { d: pFinal },
                    ease: 'power2.out',
                    onComplete: () => {
                      svg.style.pointerEvents = 'none';
                      svg.style.visibility = 'hidden';
                      if (window.__lenis) {
                        window.__lenis.start();
                      }
                      ScrollTrigger.refresh();
                      isTransitioningRef.current = false;
                      isProceedingRef.current = false;
                      timelineRef.current = null;
                    },
                  });
              });
              rafIdsRef.current.push(id2);
            });
            rafIdsRef.current.push(id1);
          },
        });
    },
    [clearScheduledFrames]
  );

  // Intercept Trackpad Swipe-Back Gesture, Mouse Back Button, and Browser Back/Forward
  const blocker = useBlocker(({ currentLocation, nextLocation }) => {
    return (
      !isProceedingRef.current &&
      currentLocation.pathname !== nextLocation.pathname
    );
  });

  useEffect(() => {
    if (blocker.state === 'blocked') {
      const nextUrl =
        blocker.location.pathname +
        (blocker.location.search || '') +
        (blocker.location.hash || '');

      executeTransitionAnimation(nextUrl, () => {
        isProceedingRef.current = true;
        blocker.proceed();
      });
    }
  }, [blocker, executeTransitionAnimation]);

  // Register in-app click navigation handler once
  useEffect(() => {
    if (transitionCtx?.registerTransitionHandler) {
      transitionCtx.registerTransitionHandler((toUrl, onNavigate) => {
        isProceedingRef.current = true;
        executeTransitionAnimation(toUrl, onNavigate);
      });
    }
  }, [transitionCtx, executeTransitionAnimation]);

  return (
    <div
      ref={svgRef}
      className="fixed inset-0 w-screen h-screen z-[99999] pointer-events-none will-change-transform"
      style={{ visibility: 'hidden', transform: 'translateZ(0)' }}
      aria-hidden="true"
    >
      <svg
        className="w-full h-full block"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <path
          ref={pathRef}
          d={pInitial}
          fill={theme === 'dark' ? '#FFFFFF' : '#000000'}
        />
      </svg>
    </div>
  );
};

export default CurveTransition;
