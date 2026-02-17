document.addEventListener('DOMContentLoaded', function(){
  // Nav toggle for small screens
  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav');
  if(navToggle && nav){
    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('show');
    });
  }

  // Contact form handling (local only - no server)
  const form = document.getElementById('contactForm');
  const modal = document.getElementById('modal');
  if(form && modal){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      const name = form.elements['name'].value || 'Друг';
      // Simple UX feedback
      modal.setAttribute('aria-hidden','false');
      modal.querySelector('h3').textContent = 'Спасибо, ' + name + '!';
      // reset form
      form.reset();
    });
    // Close modal
    modal.addEventListener('click', function(e){
      if(e.target.classList.contains('modal-close') || e.target === modal){
        modal.setAttribute('aria-hidden','true');
      }
    });
  }

  // Highlight active nav link
  const links = document.querySelectorAll('.nav a');
  links.forEach(a => {
    if(window.location.pathname.endsWith(a.getAttribute('href')) || (a.getAttribute('href') === 'index.html' && window.location.pathname.endsWith('/')) ){
      a.classList.add('active');
    }
  });
});
