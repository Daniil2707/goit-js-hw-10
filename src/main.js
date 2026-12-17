// Тут пиши JavaScript свого домашнього завдання.
// Додаткові модулі створюй поруч у src/ і імпортуй їх сюди:
//   import { something } from './something.js';

import { PREP_TIME } from './js/menu';

const form = document.querySelector('.form');
const order = document.querySelector('.order-log');

function makeOrder(delay, shouldResolve) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldResolve === 'fulfilled') {
        resolve(delay);
      } else {
        reject(delay);
      }
    }, delay);
  });
}

function addOrderRow(name) {
  const newItem = document.createElement('li');
  newItem.textContent = `⏳ ${name} · у роботі…`;
  newItem.classList.add('row-pending');

  order.append(newItem);
  return newItem;
}

form.addEventListener('submit', e => {
  e.preventDefault();

  const formData = new FormData(e.target);
  const delay = PREP_TIME[formData.get('drink')];
  const shouldResolve = formData.get('state');
  const row = addOrderRow(formData.get('drink'));

  makeOrder(delay, shouldResolve)
    .then(delay => {
      row.classList.remove('row-pending');
      row.classList.add('row-ok');
      row.textContent = `✅ ${formData.get('drink')} · готове · ${delay} ms`;
    })
    .catch(delay => {
      row.classList.remove('row-pending');
      row.classList.add('row-err');
      row.textContent = `❌ ${formData.get('drink')} · скасовано · ${delay} ms`;
    })
    .finally(() => {
      row.textContent += ` · ${new Date().toLocaleTimeString('uk-UA')}`;
    });
});
