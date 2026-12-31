/*=============== NAV BAR SHOW MENU ===============*/
const navMenu = document.getElementById('menu-nav'),
      navToggle = document.getElementById('menu-toggle'),
      navClose = document.getElementById('menu-close')

/* Menu show */
if(navToggle){
   navToggle.addEventListener('click', () =>{
      navMenu.classList.add('visible-menu')
   })
}

/* Menu hidden */
if(navClose){
   navClose.addEventListener('click', () =>{
      navMenu.classList.remove('visible-menu')
   })
}
/* INDICADOR ACTIVO NAV BAR */

const menuLinks = document.querySelectorAll(".nav__link");

const handleClick = (e) => {
    menuLinks.forEach((link) => {
        link.classList.remove("is-active");
    });

    e.currentTarget.classList.add("is-active");
};

menuLinks.forEach((link) => {
    link.addEventListener("click", handleClick);
});

/*=============== BOTON DESCARGAR CV ===============*/
const downloadBtn = document.getElementById('downloadBtn');
const progressBar = document.getElementById('progressBar');
const btnText = document.getElementById('btnText');
const btnIcon = document.getElementById('btnIcon');

const downloadIconSVG = `
  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
  <polyline points="7 10 12 15 17 10"></polyline>
  <line x1="12" y1="15" x2="12" y2="3"></line>
`;

const checkIconSVG = `
  <polyline points="20 6 9 17 4 12"></polyline>
`;

if (downloadBtn) {
  downloadBtn.addEventListener('click', () => {
    if (downloadBtn.classList.contains('downloading') || downloadBtn.classList.contains('completed')) {
      return;
    }

    downloadBtn.classList.add('downloading');
    let progress = 0;

    const interval = setInterval(() => {
      progress += Math.floor(Math.random() * 6) + 2;

      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        finishDownload();
      }

      if (progressBar) progressBar.style.width = `${progress}%`;
      if (btnText) btnText.textContent = `Preparando... ${progress}%`;
    }, 120);
  });
}

function finishDownload() {
  if (!downloadBtn) return;

  downloadBtn.classList.remove('downloading');
  downloadBtn.classList.add('completed');
  if (btnText) btnText.textContent = '¡Descargado!';
  if (btnIcon) btnIcon.innerHTML = checkIconSVG;

  triggerFileDownload();

  setTimeout(() => {
    resetButton();
  }, 3000);
}

function triggerFileDownload() {
  if (!downloadBtn) return;

  const fileUrl = downloadBtn.getAttribute('data-file');
  const fileName = downloadBtn.getAttribute('data-filename');

  if (!fileUrl) return;

  const link = document.createElement('a');
  link.href = fileUrl;
  if (fileName) link.download = fileName;

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function resetButton() {
  if (!downloadBtn) return;

  downloadBtn.classList.remove('completed');
  if (progressBar) progressBar.style.width = '0%';
  if (btnText) btnText.textContent = 'Descargar CV';
  if (btnIcon) btnIcon.innerHTML = downloadIconSVG;
}
