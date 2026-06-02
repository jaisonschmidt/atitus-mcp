const yearElement = document.querySelector('#ano-atual');

if (yearElement) {
  yearElement.textContent = String(new Date().getFullYear());
}
