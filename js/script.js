const btnHTML = document.querySelector('.html')
const btnCSS = document.querySelector('.css')
const btnJS = document.querySelector('.js')

const imagen = document.querySelector('img')

btnHTML.addEventListener('click', () => {
    imagen.setAttribute('src','img/HTML-logo.png')
})

btnCSS.addEventListener('click', () => {
    imagen.setAttribute('src','img/CSS-logo.png')
})

btnJS.addEventListener('click', () => {
    imagen.setAttribute('src','img/JavaScript-logo.png')
})