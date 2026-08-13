import { useEffect } from 'react';

function getLabels() {
  const lang = document.documentElement.lang || '';
  const isChinese = lang.startsWith('zh') || location.pathname.includes('/zh/');
  return {
    open: isChinese ? '打开主导航' : 'Open main navigation',
    close: isChinese ? '关闭主导航' : 'Close main navigation'
  };
}

const mobileMenuButtonSelector = 'button.rp-nav-hamburger__sm';
const navScreenSelector = '.rp-nav-screen--open';
const controlledMenuId = 'commflow-mobile-main-navigation';

function stopActivationKeyFromReachingDocument(event: KeyboardEvent) {
  if (event.key === 'Enter' || event.key === ' ') {
    event.stopPropagation();
  }
}

function findMobileMenuButton(): HTMLButtonElement | null {
  return document.querySelector<HTMLButtonElement>(mobileMenuButtonSelector);
}

function setAttributeIfChanged(element: Element, name: string, value: string) {
  if (element.getAttribute(name) !== value) {
    element.setAttribute(name, value);
  }
}

function syncButtonState(button: HTMLButtonElement) {
  const labels = getLabels();
  // Rspress mounts this portal only while the primary mobile navigation is open.
  const menu = document.querySelector<HTMLElement>(navScreenSelector);
  const expanded = menu !== null;

  setAttributeIfChanged(button, 'aria-label', expanded ? labels.close : labels.open);
  setAttributeIfChanged(button, 'aria-expanded', String(expanded));

  if (menu) {
    if (!menu.id) menu.id = controlledMenuId;
    setAttributeIfChanged(button, 'aria-controls', menu.id);
  } else if (button.hasAttribute('aria-controls')) {
    button.removeAttribute('aria-controls');
  }
}

export default function NavigationA11yPatch() {
  useEffect(() => {
    let frame = 0;
    let keyboardGuardButton: HTMLButtonElement | null = null;

    const sync = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const button = findMobileMenuButton();
        if (!button) {
          keyboardGuardButton?.removeEventListener(
            'keydown',
            stopActivationKeyFromReachingDocument
          );
          keyboardGuardButton = null;
          return;
        }

        if (keyboardGuardButton !== button) {
          keyboardGuardButton?.removeEventListener(
            'keydown',
            stopActivationKeyFromReachingDocument
          );
          button.addEventListener('keydown', stopActivationKeyFromReachingDocument);
          keyboardGuardButton = button;
        }

        syncButtonState(button);
      });
    };

    sync();
    const observer = new MutationObserver(sync);
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ['class'],
      childList: true,
      subtree: true
    });

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      keyboardGuardButton?.removeEventListener(
        'keydown',
        stopActivationKeyFromReachingDocument
      );
    };
  }, []);

  return null;
}
