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


const sr = ScrollReveal({
    origin: 'bottom',
    distance: '60px',
    duration: 3000,
    delay: 600,
    reset: true,
});

sr.reveal(".home__text");
sr.reveal(".about__content",{origin:'right', distance:'100px',opcity:1});
sr.reveal(".project__content",{origin:'left', distance:'100px',opcity:1});
sr.reveal(".test__cont",{origin:'right'});
sr.reveal(".contact__content");
sr.reveal(".test_card",{distance:'100px', interval:100})