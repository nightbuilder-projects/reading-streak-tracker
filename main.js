import './style.css';

const app = document.querySelector('#app');
app.innerHTML = '';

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
});

// 初期表示
updateStats();
