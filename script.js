 const burger = document.getElementById('burg')
 const menu   = document.getElementById('menu')
 burger.addEventListener("click", () => {
    menu.classList.toggle('show')
    burger.classList.toggle('open')
 })
 