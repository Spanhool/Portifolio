// Conteúdo sempre visível quando as bibliotecas não estiverem disponíveis.
document.getElementById('year').textContent = new Date().getFullYear();

if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
  const motion = gsap.matchMedia();
  motion.add('(prefers-reduced-motion: no-preference)', () => {
    gsap.from('.hero-enter', {
      y: 22, opacity: 0, duration: 0.85, stagger: 0.12,
      ease: 'power2.out', clearProps: 'all',
    });
    gsap.utils.toArray('.reveal').forEach((element) => {
      gsap.from(element, {
        y: 28, opacity: 0, duration: 0.75, ease: 'power2.out',
        clearProps: 'all',
        scrollTrigger: { trigger: element, start: 'top 94%', once: true },
      });
    });
  });
}
