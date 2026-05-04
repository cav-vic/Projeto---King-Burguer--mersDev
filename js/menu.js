// ============================================
// Menu principal - compacta ao rolar a pagina
// ============================================

const initStickyMenuAnimation = () => {
  const header = document.querySelector('.header-shell');
  if (!header) return;

  const shrinkOffset = 24;
  let isShrunk = null;
  let animationFrameId = null;

  const syncHeaderState = () => {
    animationFrameId = null;

    const shouldShrink = window.scrollY > shrinkOffset;
    if (shouldShrink === isShrunk) return;

    header.classList.toggle('is-shrunk', shouldShrink);
    isShrunk = shouldShrink;
  };

  const requestStateSync = () => {
    if (animationFrameId !== null) return;
    animationFrameId = window.requestAnimationFrame(syncHeaderState);
  };

  window.addEventListener('scroll', requestStateSync, { passive: true });
  window.addEventListener('resize', requestStateSync);

  requestStateSync();
};

document.addEventListener('DOMContentLoaded', initStickyMenuAnimation);