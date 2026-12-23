/**
 * Rolagem suave com desaceleração (easeInOutCubic) para navegação entre seções da página,
 * respeitando prefers-reduced-motion e compensando o header fixo de 72px.
 */
const HEADER_OFFSET_PX = 80;

export function scrollToSection(event: React.MouseEvent<HTMLAnchorElement>, href: string) {
  if (!href.startsWith('#')) return;
  const targetId = href.slice(1);
  const targetEl = document.getElementById(targetId);
  if (!targetEl) return;

  event.preventDefault();

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const targetTop = Math.max(
    0,
    targetEl.getBoundingClientRect().top + window.scrollY - (targetId === 'topo' ? 0 : HEADER_OFFSET_PX),
  );

  if (prefersReduced) {
    window.scrollTo(0, targetTop);
    window.history.replaceState(null, '', href);
    return;
  }

  const startY = window.scrollY;
  const distance = targetTop - startY;
  const duration = Math.min(760, Math.max(420, Math.abs(distance) * 0.45));
  let startTime: number | null = null;

  const easeInOutCubic = (t: number) =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  const step = (timestamp: number) => {
    if (startTime === null) startTime = timestamp;
    const elapsed = timestamp - startTime;
    const progress = Math.min(1, elapsed / duration);
    const eased = easeInOutCubic(progress);

    window.scrollTo(0, startY + distance * eased);

    if (progress < 1) {
      window.requestAnimationFrame(step);
    } else {
      window.history.replaceState(null, '', href);
      // Pulso visual discreto na seção de destino ao chegar
      targetEl.classList.remove('section-arrived');
      void targetEl.offsetWidth;
      targetEl.classList.add('section-arrived');
    }
  };

  window.requestAnimationFrame(step);
}
