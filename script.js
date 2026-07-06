// Kuchagua vitu kutoka kwenye HTML (DOM elements)
let navbar = document.querySelector('.navbar');

// Kitendo cha kubonyeza menu button
document.querySelector('#menu-btn').onclick = () =>{
    navbar.classList.toggle('active');
}

// Kufunga menu wakati unascroll
window.onscroll = () =>{
    navbar.classList.remove('active');
}