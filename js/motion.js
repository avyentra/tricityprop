(() => {
 if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
 const observer = new IntersectionObserver(entries => {
  for (const entry of entries) if (entry.isIntersecting) {
   entry.target.classList.add('motion-enter');
   observer.unobserve(entry.target);
  }
 }, {threshold:0.12});
 document.querySelectorAll('main section:not(.hero):not(#contact) > h2, main section:not(.hero):not(#contact) > .row:has(h2), .detail article .panel, #recent .listing, #cityCards > *, #typeCards > *').forEach(el => observer.observe(el));
})();
