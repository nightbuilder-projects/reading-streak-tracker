import './style.css';

const app = document.querySelector('#app');
// 念のため既存の内容をクリア
app.innerHTML = '';

const title = document.createElement('h1');
title.textContent = '今日の読書を記録';

const pagesInput = document.createElement('input');
pagesInput.type = 'number';
pagesInput.placeholder = '読んだページ数';

const recordButton = document.createElement('button');
recordButton.textContent = '記録';

app.appendChild(title);
app.appendChild(pagesInput);
app.appendChild(recordButton);