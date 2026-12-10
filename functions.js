/* 
 * @file functions.js
 * @author Tristan Newey
 * @brief javascript implementation for my portfolio website, controls sidebar and mobile changes.
 * @date 2026-12-10
*/

const menuButton = document.querySelector('#menu-toggle');
const menu = document.querySelector('.menu');
const mobileMenu = window.matchMedia('(max-width: 500px)');

function updateMenu(){
    menu.classList.toggle('collapsed', mobileMenu.matches);
    menuButton.setAttribute('aria-expanded', !menu.classList.contains('collapsed'));
}

updateMenu();

function slideMenu(){
    menu.classList.toggle('collapsed');
    menuButton.setAttribute('aria-expanded', !menu.classList.contains('collapsed'));
}

menuButton.addEventListener('click', slideMenu);
mobileMenu.addEventListener('change', updateMenu);