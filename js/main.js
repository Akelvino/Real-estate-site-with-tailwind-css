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
