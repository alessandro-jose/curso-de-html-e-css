let eye = document.getElementsByClassName('eye')
let isen = document.getElementById('isen')

eye[0].style.display = 'none'

eye[0].addEventListener('click', () => {
    eye[1].style.display = 'block'
    eye[0].style.display = 'none'
    isen.setAttribute('type', 'password')
})

eye[1].addEventListener('click', () => {
    eye[0].style.display = 'block'
    eye[1].style.display = 'none'
    isen.setAttribute('type', 'text')
})
