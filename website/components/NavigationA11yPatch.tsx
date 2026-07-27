import { useEffect } from 'react';

function getLabels() {
  const lang = document.documentElement.lang || '';
  const isChinese = lang.startsWith('zh') || location.pathname.includes('/zh/');
  return {
    open: isChinese ? '打开主导航' : 'Open main navigation',
    close: isChinese ? '关闭主导航' : 'Close main navigation'
  };
}

const mobileMenuButtonSelector = [
  'button[aria-label="mobile hamburger"]',
  'button[aria-label*="hamburger" i]',
  'button[aria-label*="主导航"]',
  'button[aria-label*="main navigation" i]'
].join(', ');

function findMobileMenuButton(): HTMLButtonElement | null {
  return document.querySelector<HTMLButtonElement>(mobileMenuButtonSelector);
}

function findMobileMenuButtonFromTarget(target: EventTarget | null): HTMLButtonElement | null {
  if (!(target instanceof Element)) return null;
  return target.closest<HTMLButtonElement>(mobileMenuButtonSelector);
}

function findControlledMenu(): HTMLElement | null {
  return (
    document.querySelector<HTMLElement>('.rspress-sidebar') ||
    document.querySelector<HTMLElement>('[class*="sidebar" i]') ||
    document.querySelector<HTMLElement>('nav')
  );
}

function syncButtonState(button: HTMLButtonElement) {
  const labels = getLabels();
  const menu = findControlledMenu();
  if (menu && !menu.id) menu.id = 'commflow-mobile-navigation';

  const expanded =
    button.getAttribute('aria-expanded') === 'true' ||
    button.className.includes('active') ||
    document.body.className.includes('sidebar-open') ||
    document.documentElement.className.includes('sidebar-open');

  button.setAttribute('aria-label', expanded ? labels.close : labels.open);
  button.setAttribute('aria-expanded', expanded ? 'true' : 'false');
  if (menu?.id) button.setAttribute('aria-controls', menu.id);
}

export default function NavigationA11yPatch() {
  useEffect(() => {
    let frame = 0;

    const sync = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const button = findMobileMenuButton();
        if (button) syncButtonState(button);
      });
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;

      const button = findMobileMenuButtonFromTarget(event.target);
      if (!button) return;

      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();
      button.click();
      sync();
      setTimeout(sync, 80);
    };

    const handleClick = (event: Event) => {
      if (findMobileMenuButtonFromTarget(event.target)) {
        sync();
        setTimeout(sync, 80);
      }
    };

    sync();
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {
      attributes: true,
      childList: true,
      subtree: true
    });
    window.addEventListener('keydown', handleKeyDown, true);
    document.addEventListener('click', handleClick, true);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('keydown', handleKeyDown, true);
      document.removeEventListener('click', handleClick, true);
    };
  }, []);

  return null;
}
