
// Enhanced interactivity for premium feel
// Mobile nav toggle
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('change', () => {
  navLinks.classList.toggle('active');
});

// Subtle parallax on hero content
document.addEventListener('mousemove', (e) => {
  const heroContent = document.querySelector('.hero-content');
  const speed = 0.05;
  const x = (e.clientX / window.innerWidth) * speed;
  const y = (e.clientY / window.innerHeight) * speed;
  
  heroContent.style.transform = `translate(${x*20}px, ${y*20}px)`;
});

// CTA button smooth scroll (if needed for sections later)
const ctaButton = document.querySelector('.cta-button');
ctaButton.addEventListener('click', () => {
  // Scroll to features section if exists, else smooth top
  document.querySelector('#features')?.scrollIntoView({ behavior: 'smooth' }) || 
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Arrow pulse animation on button hover (CSS handles, JS enhances)
const arrow = document.querySelector('.arrow-right');
ctaButton.addEventListener('mouseenter', () => {
  arrow.style.animation = 'none';
  setTimeout(() => arrow.style.animation = 'arrowPulse 1.5s infinite', 10);
});
