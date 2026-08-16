// animate skill bars once they're on screen
const bars = document.querySelectorAll('.bar-fill');

const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      el.style.width = el.getAttribute('data-width');
      io.unobserve(el);
    }
  });
}, { threshold: 0.3 });

bars.forEach(b => io.observe(b));
