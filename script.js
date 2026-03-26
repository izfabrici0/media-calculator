const card = document.querySelector('.card');
const form = document.getElementById('gradeForm');
const nota1 = document.getElementById('nota1');
const nota2 = document.getElementById('nota2');
const calculateBtn = document.getElementById('calculateBtn');

const successBox = document.getElementById('success-box');
const errorBox = document.getElementById('error-box');
const examBox = document.getElementById('exam-box');

const msgSuccess = document.getElementById('success-text');
const msgError = document.getElementById('error-text');
const msgExam = document.getElementById('exam-text');

// Animação de entrada da página
document.addEventListener('DOMContentLoaded', () => {
  const tl = anime.timeline({
    easing: 'easeOutExpo',
  });

  tl.add({
    targets: card,
    opacity: [0, 1],
    translateY: [20, 0],
    duration: 800,
  }).add({
    targets: '.top-bar h1, .top-bar p, .grade-form .input-group, .grade-form button, .summary',
    opacity: [0, 1],
    translateY: [10, 0],
    delay: anime.stagger(100),
  }, '-=500');
});

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const n1 = parseFloat(nota1.value);
  const n2 = parseFloat(nota2.value);

  if (isNaN(n1) || isNaN(n2) || n1 < 0 || n1 > 10 || n2 < 0 || n2 > 10) {
    alert('Please enter valid scores between 0 and 10.');
    return;
  }

  const avg = Number(((n1 + n2) / 2).toFixed(2));
  hideAll();
  
  // Ativa o estado de loading
  calculateBtn.classList.add('loading');
  calculateBtn.disabled = true;

  // Bloqueia os inputs
  nota1.disabled = true;
  nota2.disabled = true;

  if (avg < 5) {
    showError(avg);
    card.classList.add('is-error');
    document.body.classList.add('body-error');
  } else if (avg === 5) {
    showExam(avg);
    card.classList.add('is-exam');
    document.body.classList.add('body-exam');
  } else {
    showSuccess(avg);
    card.classList.add('is-success');
    document.body.classList.add('body-success');
  }
});

function hideAll() {
  successBox.classList.add('hidden');
  errorBox.classList.add('hidden');
  examBox.classList.add('hidden');
}
 
function animateResultBox(boxId, avg) {
  const box = document.getElementById(boxId);
  const textElement = document.getElementById(`${boxId.split('-')[0]}-text`);
  let message = '';
 
  // Define a mensagem baseada no ID da caixa
  switch (boxId) {
    case 'success-box':
      message = `Yay! Average ${avg}. Great job! Teacher Kelly’s pride.`;
      break;
    case 'exam-box':
      message = `Average ${avg}. Borderline, extra practice recommended!! Good luck on p3.`;
      break;
    case 'error-box':
      message = `Average ${avg}. Keep trying, study again.`;
      break;
  }
  textElement.textContent = message;
 
  // Garante que a caixa está visível para a animação
  box.classList.remove('hidden');
 
  // Cria a timeline de animação
  const tl = anime.timeline({
    easing: 'easeOutExpo',
    duration: 750
  });
 
  // Adiciona as animações na timeline
  tl.add({
      targets: box,
      opacity: [0, 1],
      scale: [0.8, 1],
      translateY: [50, 0],
      duration: 500
    })
    .add({
      targets: `#${boxId} .face, #${boxId} .face2`,
      scale: [0, 1],
      rotate: '1turn',
      duration: 600
    }, '-=300') // Começa 300ms antes da animação anterior terminar
    .add({
      targets: `#${boxId} .dot`,
      translateY: [20, 0],
      opacity: [0, 1],
      delay: anime.stagger(100) // Anima um ponto de cada vez
    }, '-=500')
    .add({
      targets: `#${boxId} .message h1, #${boxId} .message p`,
      translateX: [-20, 0],
      opacity: [0, 1],
      delay: anime.stagger(150)
    }, '-=600')
    .add({
      targets: `#${boxId} .button-box`,
      translateX: '-50%', // Garante que o botão permaneça centralizado
      translateY: [50, 0],
      opacity: [0, 1],
    }, '-=700');
}

const showSuccess = (avg) => animateResultBox('success-box', avg);
const showExam = (avg) => animateResultBox('exam-box', avg);
const showError = (avg) => animateResultBox('error-box', avg);

const btnSuccess = document.getElementById('btn-success');
const btnError = document.getElementById('btn-error');
const btnExam = document.getElementById('btn-exam');

async function resetApp() {
  const visibleBox = document.querySelector('.result-box:not(.hidden)');
  if (visibleBox) {
    // Animação de saída
    await anime({
      targets: visibleBox,
      opacity: 0,
      scale: 0.9,
      duration: 300,
      easing: 'easeInExpo'
    }).finished;
  }

  // Reseta o estado após a animação de saída
  card.classList.remove('is-success', 'is-exam', 'is-error');
  document.body.classList.remove('body-success', 'body-exam', 'body-error');
  hideAll(); // Garante que a classe 'hidden' seja adicionada
  form.reset(); // Limpa os inputs
  
  // Reabilita os inputs
  nota1.disabled = false;
  nota2.disabled = false;

  // Remove o estado de loading e mostra o botão
  calculateBtn.disabled = false;
  calculateBtn.classList.remove('loading');
  calculateBtn.style.display = 'block';
}

btnSuccess.addEventListener('click', resetApp);
btnError.addEventListener('click', resetApp);
btnExam.addEventListener('click', resetApp);