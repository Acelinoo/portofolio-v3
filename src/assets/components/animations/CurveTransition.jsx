import React, { useEffect, useRef, useContext, useCallback } from 'react';
import { useBlocker } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import TransitionContext from './TransitionContext';
import { useTheme } from '../theme/ThemeContext';

gsap.registerPlugin(ScrollTrigger);

/**
 * CurveTransition: 60-120fps GPU-composited wave curtain page transition.
 * Animates ONLY `transform` (translate3d + scaleY) instead of morphing SVG `d`
 * path strings on the CPU every frame, eliminating transition stutter/jank.
 */
const CurveTransition = () => {
  const transitionCtx = useContext(TransitionContext);
  const { theme } = useTheme();
  const wrapperRef = useRef(null);
  const curtainRef = useRef(null);
  const topCurveRef = useRef(null);
  const bottomCurveRef = useRef(null);
  const timelineRef = useRef(null);
  const isTransitioningRef = useRef(false);
  const isProceedingRef = useRef(false);
  const themeRef = useRef(theme);
  const rafIdsRef = useRef([]);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  // Dynamic fill color: White in Dark Mode, Black in Light Mode
  const getFillColor = () => {
    const isDark =
      themeRef.current === 'dark' ||
      (typeof document !== 'undefined' &&
        document.documentElement.classList.contains('dark'));
    return isDark ? '#FFFFFF' : '#000000';
  };

  const clearScheduledFrames = useCallback(() => {
    rafIdsRef.current.forEach((id) => cancelAnimationFrame(id));
    rafIdsRef.current = [];
  }, []);

  const scheduleAfterPaint = useCallback(
    (callback) => {
      clearScheduledFrames();
      const id1 = requestAnimationFrame(() => {
        const id2 = requestAnimationFrame(() => {
          callback();
        });
        rafIdsRef.current.push(id2);
      });
      rafIdsRef.current.push(id1);
    },
    [clearScheduledFrames]
  );

  // Cleanup on unmount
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

  // Synchronized GPU-composited transition engine
  const executeTransitionAnimation = useCallback((toUrl, onCoverComplete) => {
    if (isTransitioningRef.current) return;
    isTransitioningRef.current = true;

    const wrapper = wrapperRef.current;
    const curtain = curtainRef.current;
    const topCurve = topCurveRef.current;
    const bottomCurve = bottomCurveRef.current;

    if (!wrapper || !curtain || !topCurve || !bottomCurve) {
      if (onCoverComplete) onCoverComplete();
      isTransitioningRef.current = false;
      isProceedingRef.current = false;
      return;
    }

    // Cancel any leftover timeline or rAF callbacks
    clearScheduledFrames();
    if (timelineRef.current) {
      timelineRef.current.kill();
      timelineRef.current = null;
    }

    const currentColor = getFillColor();
    wrapper.style.pointerEvents = 'auto';
    wrapper.style.visibility = 'visible';

    // Freeze smooth scroll so wheel momentum never fights transition scroll snap
    if (window.__lenis) {
      window.__lenis.stop();
    }

    // Apply theme color directly via DOM (avoids React re-render mid-transition)
    curtain.style.backgroundColor = currentColor;
    const topPath = topCurve.querySelector('path');
    const bottomPath = bottomCurve.querySelector('path');
    if (topPath) topPath.setAttribute('fill', currentColor);
    if (bottomPath) bottomPath.setAttribute('fill', currentColor);

    // Timing tuned for smooth, responsive feel
    const isEnteringDetail = toUrl.includes('/works/');
    const coverDuration = isEnteringDetail ? 0.58 : 0.38;
    const uncoverDuration = isEnteringDetail ? 0.58 : 0.38;

    // PHASE 1: Reset below viewport with curved top edge bulging upward
    gsap.set(curtain, { yPercent: 100, force3D: true });
    gsap.set(topCurve, { scaleY: 1, force3D: true });
    gsap.set(bottomCurve, { scaleY: 0, force3D: true });

    const coverTl = gsap.timeline({
      onComplete: () => {
        // PHASE 2: Screen is 100% covered by opaque curtain
        const isReturningToWorks = toUrl === '/' || toUrl === '/works';
        if (toUrl === '/' || toUrl.includes('#works')) {
          sessionStorage.setItem('return_to_works', 'true');
        }

        // Navigate behind the opaque curtain
        if (onCoverComplete) {
          onCoverComplete();
        }

        // Snap scroll position behind curtain after React commits new route
        scheduleAfterPaint(() => {
          if (toUrl === '/' && sessionStorage.getItem('return_to_works') === 'true') {
            if (window.__lenis) {
              window.__lenis.scrollTo('#works', { immediate: true });
            } else {
              const worksEl = document.getElementById('works');
              if (worksEl) worksEl.scrollIntoView({ behavior: 'instant', block: 'start' });
            }
          } else if (isReturningToWorks && toUrl === '/works') {
            window.scrollTo(0, 0);
            if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true });
          } else {
            window.scrollTo(0, 0);
            if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true });
          }

          // PHASE 3: Let one more frame settle, then peel smoothly upward on GPU
          const uncoverId = requestAnimationFrame(() => {
            const uncoverTl = gsap.timeline({
              onComplete: () => {
                wrapper.style.pointerEvents = 'none';
                wrapper.style.visibility = 'hidden';
                gsap.set(curtain, { yPercent: 100, force3D: true });
                gsap.set(topCurve, { scaleY: 0, force3D: true });
                gsap.set(bottomCurve, { scaleY: 0, force3D: true });

                if (window.__lenis) {
                  window.__lenis.start();
                }
                ScrollTrigger.refresh();
                isTransitioningRef.current = false;
                isProceedingRef.current = false;
                timelineRef.current = null;
              },
            });

            timelineRef.current = uncoverTl;

            uncoverTl
              .to(
                bottomCurve,
                {
                  scaleY: 1,
                  duration: uncoverDuration * 0.45,
                  ease: 'power2.in',
                  force3D: true,
                },
                0
              )
              .to(
                curtain,
                {
                  yPercent: -100,
                  duration: uncoverDuration,
                  ease: 'power4.inOut',
                  force3D: true,
                },
                0
              )
              .to(
                bottomCurve,
                {
                  scaleY: 0,
                  duration: uncoverDuration * 0.45,
                  ease: 'power2.out',
                  force3D: true,
                },
                uncoverDuration * 0.55
              );
          });
          rafIdsRef.current.push(uncoverId);
        });
      },
    });

    timelineRef.current = coverTl;

    coverTl
      .to(
        curtain,
        {
          yPercent: 0,
          duration: coverDuration,
          ease: 'power4.inOut',
          force3D: true,
        },
        0
      )
      .to(
        topCurve,
        {
          scaleY: 0,
          duration: coverDuration * 0.42,
          ease: 'power2.out',
          force3D: true,
        },
        coverDuration * 0.58
      );
  }, [clearScheduledFrames, scheduleAfterPaint]);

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

  const initialColor = theme === 'dark' ? '#FFFFFF' : '#000000';

  return (
    <div
      ref={wrapperRef}
      className="fixed inset-0 w-screen h-screen z-[99999] pointer-events-none overflow-hidden"
      style={{ visibility: 'hidden' }}
      aria-hidden="true"
    >
      <div
        ref={curtainRef}
        className="relative w-full h-full will-change-transform"
        style={{
          backgroundColor: initialColor,
          transform: 'translate3d(0, 100%, 0)',
          backfaceVisibility: 'hidden',
        }}
      >
        {/* Top wave arc (sweeps up into view, then flattens smoothly via GPU scaleY) */}
        <svg
          ref={topCurveRef}
          className="absolute bottom-full left-0 w-full h-[18vh] block pointer-events-none will-change-transform"
          style={{ transformOrigin: '50% 100%', transform: 'scaleY(1) translateZ(0)' }}
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <path d="M 0 100 Q 50 -20 100 100 Z" fill={initialColor} />
        </svg>

        {/* Bottom wave arc (curves trailing edge on uncover via GPU scaleY) */}
        <svg
          ref={bottomCurveRef}
          className="absolute top-full left-0 w-full h-[18vh] block pointer-events-none will-change-transform"
          style={{ transformOrigin: '50% 0%', transform: 'scaleY(0) translateZ(0)' }}
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <path d="M 0 0 Q 50 120 100 0 Z" fill={initialColor} />
        </svg>
      </div>
    </div>
  );
};

export default CurveTransition;
