document.addEventListener('DOMContentLoaded', () => {
  const burger = document.querySelector('.burger');
  const navLinks = document.querySelector('.nav-links');
  if (burger) burger.addEventListener('click', () => navLinks.classList.toggle('open'));

  // Квиз-калькулятор
  const quiz = document.querySelector('#quiz');
  if (quiz) {
    const steps = quiz.querySelectorAll('.quiz-step');
    let step = 0;
    let answers = {};
    const show = () => {
      steps.forEach((s, i) => s.classList.toggle('active', i === step));
    };
    quiz.querySelectorAll('.quiz-opt').forEach(opt => {
      opt.addEventListener('click', () => {
        const group = opt.closest('.quiz-step');
        group.querySelectorAll('.quiz-opt').forEach(o => o.classList.remove('selected'));
        opt.classList.add('selected');
        answers[group.dataset.key] = opt.dataset.value;
      });
    });
    quiz.querySelectorAll('[data-next]').forEach(btn => btn.addEventListener('click', () => {
      const currentKey = steps[step].dataset.key;
      if (currentKey && !answers[currentKey]) {
        alert('Выберите один из вариантов, прежде чем продолжить.');
        return;
      }
      if (step < steps.length - 1) { step++; show(); }
    }));
    quiz.querySelectorAll('[data-prev]').forEach(btn => btn.addEventListener('click', () => {
      if (step > 0) { step--; show(); }
    }));
    const form = quiz.querySelector('#quizForm');
    if (form) form.addEventListener('submit', e => {
      e.preventDefault();
      const labels = { type: 'Услуга', profile: 'Профиль', size: 'Размер' };
      const summary = Object.keys(labels)
        .map(key => labels[key] + ': ' + (answers[key] || 'не выбрано'))
        .join('\\n');
      alert('Демонстрационный результат:\\n' + summary + '\\n\\nЗаявка не отправлена и не сохраняется.');
      form.reset();
      answers = {};
      quiz.querySelectorAll('.quiz-opt.selected').forEach(opt => opt.classList.remove('selected'));
      step = 0; show();
    });
    show();
  }

  // Форма заявки
  const leadForm = document.querySelector('#leadForm');
  if (leadForm) leadForm.addEventListener('submit', e => {
    e.preventDefault();
    alert('Демонстрационный режим: заявка не отправлена и не сохраняется.');
    leadForm.reset();
  });
});