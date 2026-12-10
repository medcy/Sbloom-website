import React, { useEffect, useRef, useState } from 'react';
import './GoldenLotusCursor.css';

const INTERACTIVE_SELECTOR = [
  'a',
  'button',
  '[role="button"]',
  '[role="tab"]',
  'select',
  'label',
  'summary',
  'input[type="button"]',
  'input[type="submit"]',
  'input[type="reset"]',
  'input[type="checkbox"]',
  'input[type="radio"]',
  '.logo-item',
  '.sol-promote-video-box',
].join(', ');

const TEXT_INPUT_SELECTOR = [
  'input[type="text"]',
  'input[type="email"]',
  'input[type="tel"]',
  'input[type="search"]',
  'input[type="url"]',
  'input[type="password"]',
  'input[type="number"]',
  'input:not([type])',
  'textarea',
  '[contenteditable="true"]',
].join(', ');

const LOTUS_CURSOR_SRC = '/images/golden-lotus-cursor.png?v=dark-brown';

export const GoldenLotusCursor: React.FC = () => {
  const [isEnabled, setIsEnabled] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isImageReady, setIsImageReady] = useState(false);
  const [hasLoadError, setHasLoadError] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [isTextField, setIsTextField] = useState(false);

  const cursorRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const isEnabledRef = useRef(false);
  const prefersReducedMotionRef = useRef(false);
  const targetPos = useRef({ x: -100, y: -100 });
  const currentPos = useRef({ x: -100, y: -100 });
  const hasSnapped = useRef(false);
  const rafId = useRef<number | null>(null);

  useEffect(() => {
    isEnabledRef.current = isEnabled;
  }, [isEnabled]);

  useEffect(() => {
    prefersReducedMotionRef.current = prefersReducedMotion;
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const anyFineMq = window.matchMedia('(any-pointer: fine)');
    const fineMq = window.matchMedia('(pointer: fine)');
    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');

    const updateAvailability = () => {
      const hasFinePointer = anyFineMq.matches || fineMq.matches;
      setPrefersReducedMotion(motionMq.matches);
      const active = hasFinePointer && !hasLoadError;
      setIsEnabled(active);
      if (!active) {
        setIsVisible(false);
        hasSnapped.current = false;
      }
    };

    updateAvailability();
    anyFineMq.addEventListener('change', updateAvailability);
    fineMq.addEventListener('change', updateAvailability);
    motionMq.addEventListener('change', updateAvailability);

    return () => {
      anyFineMq.removeEventListener('change', updateAvailability);
      fineMq.removeEventListener('change', updateAvailability);
      motionMq.removeEventListener('change', updateAvailability);
    };
  }, [hasLoadError]);

  useEffect(() => {
    if (typeof window === 'undefined' || hasLoadError) return;

    const imgEl = imgRef.current;
    if (imgEl && imgEl.complete) {
      if (imgEl.naturalWidth > 0) {
        setIsImageReady(true);
      } else {
        setHasLoadError(true);
        setIsImageReady(false);
      }
      return;
    }

    const preloader = new window.Image();
    preloader.onload = () => setIsImageReady(true);
    preloader.onerror = () => {
      setHasLoadError(true);
      setIsImageReady(false);
    };
    preloader.src = LOTUS_CURSOR_SRC;
  }, [isEnabled, hasLoadError]);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const root = document.documentElement;
    const body = document.body;

    if (isEnabled && isImageReady && !hasLoadError) {
      root.classList.add('has-custom-lotus-cursor');
      body?.classList.add('has-custom-lotus-cursor');
    } else {
      root.classList.remove('has-custom-lotus-cursor');
      body?.classList.remove('has-custom-lotus-cursor');
    }

    return () => {
      root.classList.remove('has-custom-lotus-cursor');
      body?.classList.remove('has-custom-lotus-cursor');
    };
  }, [isEnabled, isImageReady, hasLoadError]);

  useEffect(() => {
    if (isEnabled && hasSnapped.current && cursorRef.current) {
      cursorRef.current.style.transform = `translate3d(${currentPos.current.x}px, ${currentPos.current.y}px, 0)`;
    }
  }, [isEnabled, isVisible]);

  useEffect(() => {
    if (typeof window === 'undefined' || hasLoadError) return;

    const tick = () => {
      const dx = targetPos.current.x - currentPos.current.x;
      const dy = targetPos.current.y - currentPos.current.y;

      currentPos.current.x += dx * 0.52;
      currentPos.current.y += dy * 0.52;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${currentPos.current.x}px, ${currentPos.current.y}px, 0)`;
      }

      if (Math.abs(dx) > 0.1 || Math.abs(dy) > 0.1) {
        rafId.current = window.requestAnimationFrame(tick);
      } else {
        currentPos.current.x = targetPos.current.x;
        currentPos.current.y = targetPos.current.y;
        if (cursorRef.current) {
          cursorRef.current.style.transform = `translate3d(${currentPos.current.x}px, ${currentPos.current.y}px, 0)`;
        }
        rafId.current = null;
      }
    };

    const scheduleTick = () => {
      if (rafId.current === null) {
        rafId.current = window.requestAnimationFrame(tick);
      }
    };

    const updatePosition = (clientX: number, clientY: number, rawTarget: EventTarget | null) => {
      targetPos.current.x = clientX;
      targetPos.current.y = clientY;

      if (prefersReducedMotionRef.current || !hasSnapped.current) {
        currentPos.current.x = clientX;
        currentPos.current.y = clientY;
        hasSnapped.current = true;
        if (cursorRef.current) {
          cursorRef.current.style.transform = `translate3d(${clientX}px, ${clientY}px, 0)`;
        }
      } else {
        scheduleTick();
      }

      setIsVisible(true);

      const el = rawTarget instanceof Element ? rawTarget : (rawTarget as Node | null)?.parentElement;
      const overTextField = Boolean(el?.closest(TEXT_INPUT_SELECTOR));
      setIsTextField(overTextField);
      setIsHovering(!overTextField && Boolean(el?.closest(INTERACTIVE_SELECTOR)));
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') {
        isEnabledRef.current = false;
        setIsEnabled(false);
        setIsVisible(false);
        hasSnapped.current = false;
        return;
      }
      if (!isEnabledRef.current) {
        isEnabledRef.current = true;
        setIsEnabled(true);
      }
      updatePosition(e.clientX, e.clientY, e.target);
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isEnabledRef.current) return;
      updatePosition(e.clientX, e.clientY, e.target);
    };

    const handleMouseDown = (e: MouseEvent) => {
      if (e.button === 0) setIsPressed(true);
    };
    const handleMouseUp = () => setIsPressed(false);
    const handleMouseLeave = () => {
      setIsVisible(false);
      setIsPressed(false);
      setIsHovering(false);
      setIsTextField(false);
      hasSnapped.current = false;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseenter', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown, { passive: true });
    window.addEventListener('mouseup', handleMouseUp, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('blur', handleMouseLeave);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseenter', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('blur', handleMouseLeave);
      if (rafId.current !== null) {
        window.cancelAnimationFrame(rafId.current);
        rafId.current = null;
      }
    };
  }, [hasLoadError]);

  if (!isEnabled || hasLoadError) {
    return null;
  }

  const stateClasses = [
    'golden-lotus-cursor',
    isVisible && isImageReady && !isTextField ? 'is-visible' : '',
    isHovering ? 'is-hovering' : '',
    isPressed ? 'is-pressed' : '',
    prefersReducedMotion ? 'is-reduced-motion' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div ref={cursorRef} className={stateClasses} aria-hidden="true">
      <img
        ref={imgRef}
        src={LOTUS_CURSOR_SRC}
        alt=""
        className="golden-lotus-cursor-img"
        draggable={false}
        onLoad={() => setIsImageReady(true)}
        onError={() => {
          setHasLoadError(true);
          setIsImageReady(false);
        }}
      />
    </div>
  );
};

export default GoldenLotusCursor;
