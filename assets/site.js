'use strict';

const toggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');

function closeMenu() {
  navigation.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.querySelector('.menu-sign').textContent = '＋';
}

toggle.addEventListener('click', () => {
  const open = navigation.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.querySelector('.menu-sign').textContent = open ? '−' : '＋';
});

navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    closeMenu();
    toggle.focus();
  }
});
document.addEventListener('click', event => {
  if (!event.target.closest('.site-header')) closeMenu();
});
window.matchMedia('(max-width: 760px)').addEventListener('change', closeMenu);

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navigation.querySelectorAll('a').forEach(link => {
        if (link.hash === '#' + entry.target.id) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-10% 0px -45% 0px' });
  document.querySelectorAll('main section[id]').forEach(section => observer.observe(section));
}

document.querySelector('#year').textContent = new Date().getFullYear();
document.documentElement.classList.add('js');
const posters = document.querySelectorAll('.hero-art img');
const cards = document.querySelectorAll('.game-card');
const featured = document.querySelector('#featured');
let active = 0;

function changePoster(step) {
  posters[active].hidden = true;
  active = (active + step + posters.length) % posters.length;
  posters[active].hidden = false;
  const card = cards[active];
  featured.href = '#' + card.id;
  featured.querySelector('small').textContent = String(active + 1).padStart(2, '0') + ' / ' + String(posters.length).padStart(2, '0');
  featured.lastChild.textContent = ' ' + card.querySelector('h3').textContent.split(':')[0];
}

document.querySelectorAll('.gallery button').forEach((button, index) => {
  button.hidden = false;
  button.addEventListener('click', () => changePoster(index ? 1 : -1));
});
