import './style.css';

const app = document.querySelector('#app');
app.innerHTML = '';

// スタイルを動的に追加
const style = document.createElement('style');
style.textContent = `
  .history-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 5px 0;
    padding: 5px;
    border: 1px solid #ccc;
    border-radius: 4px;
  }
  .delete-btn {
    background-color: #f44336;
    color: white;
    border: none;
    padding: 5px 10px;
    border-radius: 3px;
    cursor: pointer;
  }
`;
document.head.appendChild(style);

const title = document.createElement('h1');
title.textContent = '今日の読書を記録';
app.appendChild(title);

const pagesInput = document.createElement('input');
pagesInput.type = 'number';
pagesInput.placeholder = '読んだページ数';
app.appendChild(pagesInput);

const recordButton = document.createElement('button');
recordButton.textContent = '記録';
app.appendChild(recordButton);

const statsContainer = document.createElement('div');
statsContainer.id = 'stats';
statsContainer.className = 'stats';
const totalDaysEl = document.createElement('p');
totalDaysEl.id = 'total-days';
const currentStreakEl = document.createElement('p');
currentStreakEl.id = 'current-streak';
const longestStreakEl = document.createElement('p');
longestStreakEl.id = 'longest-streak';
statsContainer.appendChild(totalDaysEl);
statsContainer.appendChild(currentStreakEl);
statsContainer.appendChild(longestStreakEl);
app.appendChild(statsContainer);

// 過去の記録セクション
const historyContainer = document.createElement('div');
historyContainer.id = 'history';
const historyTitle = document.createElement('h2');
historyTitle.textContent = '過去の記録';
historyContainer.appendChild(historyTitle);
const listContainer = document.createElement('ul');
listContainer.id = 'history-list';
historyContainer.appendChild(listContainer);
app.appendChild(historyContainer);

// 日付ユーティリティ
function getTodayStr() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function formatDate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

// localStorage操作
function getRecords() {
  return JSON.parse(localStorage.getItem('readingRecords') || '[]');
}

function saveRecords(records) {
  localStorage.setItem('readingRecords', JSON.stringify(records));
}

function addRecord(dateStr, pages) {
  const records = getRecords();
  records.push({ date: dateStr, pages });
  saveRecords(records);
}

// 統計計算
function computeStats(records) {
  const uniqueDates = [...new Set(records.map(r => r.date))];
  uniqueDates.sort();

  const totalDays = uniqueDates.length;

  let currentStreak = 0;
  const todayStr = getTodayStr();
  if (uniqueDates.includes(todayStr)) {
    let checkDate = new Date(todayStr + 'T00:00:00');
    let count = 0;
    while (uniqueDates.includes(formatDate(checkDate))) {
      count++;
      checkDate.setDate(checkDate.getDate() - 1);
    }
    currentStreak = count;
  }

  let longestStreak = 0;
  if (uniqueDates.length > 0) {
    let tempStreak = 1;
    for (let i = 1; i < uniqueDates.length; i++) {
      const prevDate = new Date(uniqueDates[i-1] + 'T00:00:00');
      const currDate = new Date(uniqueDates[i] + 'T00:00:00');
      const diffDays = (currDate.getTime() - prevDate.getTime()) / (1000 * 60 * 60 * 24);
      if (diffDays === 1) {
        tempStreak++;
      } else {
        if (tempStreak > longestStreak) {
          longestStreak = tempStreak;
        }
        tempStreak = 1;
      }
    }
    if (tempStreak > longestStreak) {
      longestStreak = tempStreak;
    }
  }

  return { totalDays, currentStreak, longestStreak };
}

function updateStats() {
  const records = getRecords();
  const stats = computeStats(records);
  totalDaysEl.textContent = `総読書日数: ${stats.totalDays}`;
  currentStreakEl.textContent = `現在の連続日数: ${stats.currentStreak}`;
  longestStreakEl.textContent = `最長連続日数: ${stats.longestStreak}`;
}

// 履歴一覧の描画
function renderHistory() {
  const records = getRecords();
  // 日付降順でソート
  records.sort((a, b) => {
    if (a.date < b.date) return 1;
    if (a.date > b.date) return -1;
    return 0;
  });

  listContainer.innerHTML = '';
  if (records.length === 0) {
    listContainer.textContent = '記録がありません';
    return;
  }

  for (const record of records) {
    const item = document.createElement('li');
    item.className = 'history-item';
    const info = document.createElement('span');
    info.textContent = `${record.date} - ${record.pages}ページ`;
    const delBtn = document.createElement('button');
    delBtn.textContent = '削除';
    delBtn.className = 'delete-btn';
    delBtn.addEventListener('click', () => {
      const currentRecords = getRecords();
      const newRecords = currentRecords.filter(r => r !== record);
      saveRecords(newRecords);
      updateStats();
      renderHistory();
    });
    item.appendChild(info);
    item.appendChild(delBtn);
    listContainer.appendChild(item);
  }
}

// イベント
recordButton.addEventListener('click', () => {
  const pagesValue = parseInt(pagesInput.value, 10);
  if (isNaN(pagesValue) || pagesValue <= 0) {
    alert('1以上のページ数を入力してください');
    return;
  }
  const dateStr = getTodayStr();
  addRecord(dateStr, pagesValue);
  pagesInput.value = '';
  updateStats();
  renderHistory();
});

// 初期表示
updateStats();
renderHistory();
