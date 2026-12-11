import type { UiTabsElement } from '@ui-sdk/web/tabs';

const HEIGHT_DELTA_THRESHOLD_PX = 1;
const RESIZE_DURATION_MS = 200;
const RESIZE_EASING = 'cubic-bezier(0.23, 1, 0.32, 1)';

const activeResizes = new Set<() => void>();
let navigationResetBound = false;

const isReducedMotion = (): boolean => {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

const cancelAllResizes = (): void => {
  Array.from(activeResizes).forEach((cancel) => {
    cancel();
  });
};

const armIndicatorTransition = (tabsEl: UiTabsElement): void => {
  if (tabsEl.dataset.indicatorReady === 'true') {
    return;
  }

  const indicatorEl = tabsEl.querySelector<HTMLElement>('ui-tabs-indicator');
  if (!indicatorEl) {
    return;
  }

  let observer: MutationObserver | null = null;
  let outerFrameId: number | null = null;
  let innerFrameId: number | null = null;

  const cleanup = (): void => {
    observer?.disconnect();
    observer = null;
    if (outerFrameId !== null) {
      window.cancelAnimationFrame(outerFrameId);
      outerFrameId = null;
    }
    if (innerFrameId !== null) {
      window.cancelAnimationFrame(innerFrameId);
      innerFrameId = null;
    }
    activeResizes.delete(cleanup);
  };

  activeResizes.add(cleanup);

  const markReady = (): void => {
    outerFrameId = window.requestAnimationFrame(() => {
      outerFrameId = null;
      innerFrameId = window.requestAnimationFrame(() => {
        innerFrameId = null;
        if (tabsEl.isConnected && indicatorEl.hasAttribute('data-visible')) {
          tabsEl.dataset.indicatorReady = 'true';
        }
        cleanup();
      });
    });
  };

  if (indicatorEl.hasAttribute('data-visible')) {
    markReady();
    return;
  }

  observer = new MutationObserver(() => {
    if (!indicatorEl.hasAttribute('data-visible')) {
      return;
    }
    observer?.disconnect();
    observer = null;
    markReady();
  });

  observer.observe(indicatorEl, {
    attributes: true,
    attributeFilter: ['data-visible'],
  });
};

const bindSingleTabsElement = (tabsEl: UiTabsElement): void => {
  if (tabsEl.dataset.resizeBound === 'true') {
    return;
  }
  tabsEl.dataset.resizeBound = 'true';
  armIndicatorTransition(tabsEl);

  const containerEl = tabsEl.querySelector<HTMLElement>(
    '[data-resize-panel-container]',
  );
  if (!containerEl) {
    return;
  }

  let activeAnimation: Animation | null = null;
  let activeCleanup: (() => void) | null = null;
  let animationToken = 0;
  let pendingStartHeight: number | null = null;
  let pendingBatchId = 0;

  const stopActiveAnimation = (): void => {
    animationToken += 1;
    if (activeAnimation) {
      activeAnimation.cancel();
      activeAnimation = null;
    }
    if (activeCleanup) {
      activeResizes.delete(activeCleanup);
      activeCleanup = null;
    }
    containerEl.style.overflow = '';
  };

  tabsEl.addEventListener('valuechange', (event) => {
    if (
      event.defaultPrevented ||
      isReducedMotion() ||
      typeof containerEl.animate !== 'function'
    ) {
      return;
    }

    if (pendingStartHeight === null) {
      pendingStartHeight = containerEl.getBoundingClientRect().height;
    }

    pendingBatchId += 1;
    const batchId = pendingBatchId;

    queueMicrotask(() => {
      if (batchId !== pendingBatchId) {
        return;
      }

      const startHeight = pendingStartHeight;
      pendingStartHeight = null;
      if (startHeight === null) {
        return;
      }

      stopActiveAnimation();
      const endHeight = containerEl.getBoundingClientRect().height;
      if (Math.abs(endHeight - startHeight) <= HEIGHT_DELTA_THRESHOLD_PX) {
        return;
      }

      animationToken += 1;
      const token = animationToken;
      containerEl.style.overflow = 'hidden';

      const animation = containerEl.animate(
        [{ height: `${startHeight}px` }, { height: `${endHeight}px` }],
        {
          duration: RESIZE_DURATION_MS,
          easing: RESIZE_EASING,
        },
      );

      const finishResize = (): void => {
        if (token !== animationToken) {
          return;
        }
        containerEl.style.overflow = '';
        activeResizes.delete(stopActiveAnimation);
        activeAnimation = null;
        activeCleanup = null;
      };

      activeAnimation = animation;
      activeCleanup = stopActiveAnimation;
      activeResizes.add(stopActiveAnimation);

      animation.onfinish = finishResize;
      animation.oncancel = finishResize;
    });
  });
};

export const bindTabsResize = (): void => {
  if (!navigationResetBound) {
    document.addEventListener('astro:before-preparation', cancelAllResizes);
    navigationResetBound = true;
  }

  Array.from(
    document.querySelectorAll<UiTabsElement>('ui-tabs[data-resize-tabs]'),
  ).forEach(bindSingleTabsElement);
};
