import type { UiTabsElement } from '@ui-sdk/web/tabs';

const SIZE_DELTA_THRESHOLD_PX = 1;

let activeTransitionId = 0;
let navigationResetBound = false;

const isReducedMotion = (): boolean => {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

const clearGlobalResizeState = (): void => {
  delete document.documentElement.dataset.vtTabResize;

  Array.from(
    document.querySelectorAll<HTMLElement>('[data-vt-resizing="true"]'),
  ).forEach((el) => {
    delete el.dataset.vtResizing;
    el.style.viewTransitionName = '';
  });

  Array.from(
    document.querySelectorAll<HTMLElement>('[data-vt-footer]'),
  ).forEach((el) => {
    el.style.viewTransitionName = '';
  });
};

const willContainerResize = (
  tabsEl: UiTabsElement,
  containerEl: HTMLElement,
  nextValue: string | null,
): boolean => {
  if (!nextValue) {
    return false;
  }

  const panels = Array.from(
    tabsEl.querySelectorAll<HTMLElement>('ui-tabs-panel'),
  );
  const currentPanel = panels.find((panel) => !panel.hidden);
  const nextPanel = panels.find(
    (panel) => panel.getAttribute('value') === nextValue,
  );

  if (!currentPanel || !nextPanel || currentPanel === nextPanel) {
    return false;
  }

  const before = containerEl.getBoundingClientRect();
  currentPanel.hidden = true;
  nextPanel.hidden = false;
  const after = containerEl.getBoundingClientRect();
  nextPanel.hidden = true;
  currentPanel.hidden = false;

  const heightDelta = Math.abs(after.height - before.height);
  const widthDelta = Math.abs(after.width - before.width);
  return (
    heightDelta > SIZE_DELTA_THRESHOLD_PX ||
    widthDelta > SIZE_DELTA_THRESHOLD_PX
  );
};

const bindSingleTabsElement = (tabsEl: UiTabsElement): void => {
  if (tabsEl.dataset.vtBound === 'true') {
    return;
  }
  tabsEl.dataset.vtBound = 'true';

  const containerEl =
    tabsEl.querySelector<HTMLElement>('[data-vt-container]') ?? tabsEl;
  const vtName = containerEl.dataset.vtContainer || tabsEl.dataset.vtTabs;
  if (!vtName) {
    return;
  }

  const footerEl = containerEl.querySelector<HTMLElement>('[data-vt-footer]');
  const footerVtName = footerEl?.dataset.vtFooter ?? '';

  let syncing = false;
  let containerTransitionId = 0;

  tabsEl.addEventListener('valuechange', (event) => {
    if (
      syncing ||
      typeof document.startViewTransition !== 'function' ||
      isReducedMotion()
    ) {
      return;
    }

    const nextValue = event.detail.value;
    if (!willContainerResize(tabsEl, containerEl, nextValue)) {
      return;
    }

    event.preventDefault();
    activeTransitionId += 1;
    const transitionId = activeTransitionId;
    containerTransitionId += 1;
    const currentContainerTransitionId = containerTransitionId;

    document.documentElement.dataset.vtTabResize = 'true';
    containerEl.dataset.vtResizing = 'true';
    containerEl.style.viewTransitionName = vtName;
    if (footerEl && footerVtName) {
      footerEl.style.viewTransitionName = footerVtName;
    }

    const transition = document.startViewTransition(() => {
      syncing = true;
      try {
        tabsEl.api?.setValue(nextValue);
      } finally {
        syncing = false;
      }
    });

    transition.ready.catch(() => {});

    transition.finished.finally(() => {
      if (transitionId === activeTransitionId) {
        delete document.documentElement.dataset.vtTabResize;
      }

      if (currentContainerTransitionId !== containerTransitionId) {
        return;
      }

      delete containerEl.dataset.vtResizing;
      if (containerEl.style.viewTransitionName === vtName) {
        containerEl.style.viewTransitionName = '';
      }
      if (footerEl && footerEl.style.viewTransitionName === footerVtName) {
        footerEl.style.viewTransitionName = '';
      }
    });
  });
};

export const bindTabsViewTransitions = (): void => {
  if (!navigationResetBound) {
    document.addEventListener(
      'astro:before-preparation',
      clearGlobalResizeState,
    );
    navigationResetBound = true;
  }

  Array.from(
    document.querySelectorAll<UiTabsElement>('ui-tabs[data-vt-tabs]'),
  ).forEach(bindSingleTabsElement);
};
