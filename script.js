const header = document.querySelector('header');
const menu = document.querySelector('#menu-icon');
const navlist = document.querySelector('.navlist');

// abre e fecha o menu no celular
function abrirMenu(aberto) {
    navlist.classList.toggle('active', aberto);
    header.classList.toggle('aberto', aberto);
    menu.setAttribute('aria-expanded', aberto);
    menu.textContent = T(aberto ? 'Fechar' : 'Menu');
}

menu.addEventListener('click', () => abrirMenu(!navlist.classList.contains('active')));
navlist.addEventListener('click', () => abrirMenu(false));

// deixa o menu preto depois que a página rola
function pintarMenu() {
    header.classList.toggle('rolou', window.scrollY > 40);
}

window.addEventListener('scroll', pintarMenu);
pintarMenu();
