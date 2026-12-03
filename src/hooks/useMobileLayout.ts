import { useEffect, useState } from 'react';

type MobileOrientation = 'portrait' | 'landscape';

interface MobileLayout {
  isMobile: boolean;
  orientation: MobileOrientation;
  screenScale: number;
}

const MOBILE_QUERY = '(max-width: 820px) and (pointer: coarse), (max-width: 640px)';
const DESKTOP_LAYOUT: MobileLayout = {
  isMobile: false,
  orientation: 'landscape',
  screenScale: 1
};

function getReserve(root: HTMLElement | null, property: string, fallback: number): number {
  if (!root) return fallback;
  const value = Number.parseFloat(window.getComputedStyle(root).getPropertyValue(property));
  return Number.isFinite(value) ? value : fallback;
}

function calculateMobileLayout(width: number, height: number, root: HTMLElement | null): MobileLayout {
  const orientation: MobileOrientation = height >= width ? 'portrait' : 'landscape';
  const baseInset = orientation === 'portrait' ? 8 : 4;
  const safeHorizontalExtra = Math.max(0, getReserve(root, 'padding-left', baseInset) - baseInset)
    + Math.max(0, getReserve(root, 'padding-right', baseInset) - baseInset);
  const safeVerticalExtra = Math.max(0, getReserve(root, 'padding-top', baseInset) - baseInset)
    + Math.max(0, getReserve(root, 'padding-bottom', baseInset) - baseInset);

  const widthReserve = orientation === 'portrait'
    ? getReserve(root, '--gba-portrait-width-reserve', 40)
    : getReserve(root, '--gba-landscape-width-reserve', 288);
  const heightReserve = orientation === 'portrait'
    ? getReserve(root, '--gba-portrait-height-reserve', 344)
    : getReserve(root, '--gba-landscape-height-reserve', 136);
  const scale = Math.max(
    0.1,
    Math.min(
      (width - widthReserve - safeHorizontalExtra) / 480,
      (height - heightReserve - safeVerticalExtra) / 320
    )
  );

  return { isMobile: true, orientation, screenScale: scale };
}

function getInitialLayout(): MobileLayout {
  if (typeof window === 'undefined' || !window.matchMedia(MOBILE_QUERY).matches) {
    return DESKTOP_LAYOUT;
  }
  const viewport = window.visualViewport;
  return calculateMobileLayout(
    viewport?.width ?? window.innerWidth,
    viewport?.height ?? window.innerHeight,
    null
  );
}

export function useMobileLayout(): MobileLayout {
  const [layout, setLayout] = useState<MobileLayout>(getInitialLayout);

  useEffect(() => {
    const mediaQuery = window.matchMedia(MOBILE_QUERY);
    const updateLayout = (): void => {
      if (!mediaQuery.matches) {
        setLayout(current => current.isMobile ? DESKTOP_LAYOUT : current);
        return;
      }

      const viewport = window.visualViewport;
      const root = document.querySelector<HTMLElement>('.console-wrapper[data-mobile="true"]');
      const nextLayout = calculateMobileLayout(
        viewport?.width ?? window.innerWidth,
        viewport?.height ?? window.innerHeight,
        root
      );
      setLayout(current => (
        current.isMobile === nextLayout.isMobile
        && current.orientation === nextLayout.orientation
        && Math.abs(current.screenScale - nextLayout.screenScale) < 0.001
          ? current
          : nextLayout
      ));
    };

    mediaQuery.addEventListener('change', updateLayout);
    window.addEventListener('resize', updateLayout);
    window.addEventListener('orientationchange', updateLayout);
    window.visualViewport?.addEventListener('resize', updateLayout);
    window.visualViewport?.addEventListener('scroll', updateLayout);
    updateLayout();

    return () => {
      mediaQuery.removeEventListener('change', updateLayout);
      window.removeEventListener('resize', updateLayout);
      window.removeEventListener('orientationchange', updateLayout);
      window.visualViewport?.removeEventListener('resize', updateLayout);
      window.visualViewport?.removeEventListener('scroll', updateLayout);
    };
  }, [layout.isMobile, layout.orientation]);

  return layout;
}
