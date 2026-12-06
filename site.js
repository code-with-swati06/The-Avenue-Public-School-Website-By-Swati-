// Shared behaviour: solid header on scroll + mobile menu
const header = document.querySelector('header');
addEventListener('scroll', () => header.classList.toggle('solid', scrollY > 40), {passive:true});
header.classList.toggle('solid', scrollY > 40);

const btn = document.querySelector('.menu-btn'), nav = document.getElementById('nav');
btn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  btn.setAttribute('aria-expanded', open);
});
nav.addEventListener('click', e => { if (e.target.tagName === 'A') nav.classList.remove('open'); });