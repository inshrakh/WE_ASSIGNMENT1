// Navbar toggle
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Active link on scroll
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 80;
    if(scrollY >= sectionTop) current = section.getAttribute('id');
  });
  navItems.forEach(li => {
    li.classList.remove('active');
    if(li.getAttribute('href') === '#' + current){
      li.classList.add('active');
    }
  });
});
