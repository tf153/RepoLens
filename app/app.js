const button = document.querySelector('#go')
const note = document.querySelector('#note')
button.addEventListener('click', () => {
  note.textContent = 'Continued.'
  console.log('screen → continued')
})
