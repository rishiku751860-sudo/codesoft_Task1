// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

// Hire Me button
document.getElementById('hireMeBtn').addEventListener('click', () => {
  document.querySelector('#contact').scrollIntoView({
    behavior: 'smooth'
  });
});

// Contact form
document.getElementById('contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Your message has been sent successfully!');
  e.target.reset();
});
function openProject(url) {
  window.open(url, '_blank');
}
