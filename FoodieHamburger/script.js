const hamburgerMenu = document.querySelector('.hamburger-menu');
const closeIcon = document.querySelector('.close-icon');
const nav = document.querySelector('nav');

hamburgerMenu.addEventListener('click', (e) => {
        e.stopPropagation();
    nav.classList.add('open');
    hamburgerMenu.classList.add('open');
});

closeIcon.addEventListener('click', () => {
    nav.classList.remove('open');
    setTimeout(() => {
          hamburgerMenu.classList.remove('open');
        // Optional: Add any additional actions after the nav is closed
    }, 300); // Match the duration of the CSS transition
  
});

nav.addEventListener('click', (e) => {
        e.stopPropagation();

});


window.addEventListener('click', () => {
    nav.classList.remove('open');
    hamburgerMenu.classList.remove('open');
});
