const Hamburg = document.getElementById('hamburg');
const NavMenu = document.getElementById('navmenu');
const navLink = document.querySelectorAll('.nav_links');

Hamburg.addEventListener('click', ()=>{
    NavMenu.classList.toggle('translate-x-full');
    Hamburg.classList.toggle("ri-menu-3-line");
    Hamburg.classList.toggle("ri-close-line");

})

navLink.forEach(link =>{
    link.addEventListener('click', ()=>{
        NavMenu.classList.toggle('translate-x-full');
        Hamburg.classList.toggle("ri-menu-3-line");
        Hamburg.classList.toggle("ri-close-line");
    })
})

const swiper = new Swiper('.swiper', {
  
  direction: 'horizontal',
  loop: true,

  slidesPerView: 1,
  spaceBetween: 20,

  breakpoints: {
        640: {
            slidesPerView: 2,
        },
        1024: {
            slidesPerView: 3,
        },
        1280: {
            slidesPerView: 4,
        },
    },

  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
});
