export function createRevealOnScroll(selector = '.reveal', options = {}) {
  const elements = Array.from(document.querySelectorAll(selector));
  const { root = null, rootMargin = '0px 0px -10% 0px', threshold = 0.1 } = options;
  const onIntersect = (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  };
  const observer = new IntersectionObserver(onIntersect, { root, rootMargin, threshold });
  elements.forEach((el) => observer.observe(el));
  return { disconnect: () => observer.disconnect() };
}
