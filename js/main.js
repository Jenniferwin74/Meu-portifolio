const cursorBall = document.createElement('div');
cursorBall.classList.add('cursor-ball');
document.body.appendChild(cursorBall);

let mouseX = 0, mouseY = 0;
let ballX = 0, ballY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

function animateBall() {
  ballX += (mouseX - ballX) * 0.15;
  ballY += (mouseY - ballY) * 0.15;
  cursorBall.style.left = `${ballX}px`;
  cursorBall.style.top = `${ballY}px`;
  requestAnimationFrame(animateBall);
}
animateBall();

const modal = document.getElementById('project-modal');
const modalContent = document.getElementById('project-details');
const closeModal = document.getElementById('close-modal');

if (modal) {
  const projects = {
    1: `
        <h2>Projeto 1</h2>
        <p>Descrição do Projeto 1</p>
        <a href="https://seusite1.com" target="_blank">Visitar site</a>
        <img src="img/projeto1.png" alt="Projeto 1">
    `,
    2: `
        <h2>Projeto 2</h2>
        <p>Descrição do Projeto 2</p>
        <a href="https://seusite2.com" target="_blank">Visitar site</a>
        <img src="img/projeto2.png" alt="Projeto 2">
    `
  };

  document.querySelectorAll('.project-item').forEach((item) => {
    item.addEventListener('click', () => {
      const projectId = item.dataset.project;
      modalContent.innerHTML = projects[projectId];
      modal.style.display = 'flex';
      setTimeout(() => modal.classList.add('show'), 10);
    });
  });

  closeModal.addEventListener('click', () => {
    modal.classList.remove('show');
    setTimeout(() => {
      modal.style.display = 'none';
    }, 300);
  });

  window.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('show');
      setTimeout(() => {
        modal.style.display = 'none';
      }, 300);
    }
  });
}