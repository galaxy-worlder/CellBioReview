/* * 核心逻辑层
 * 依赖全局变量: rawQuestionData (来自 data.js)
 */

const STORAGE_KEY = 'cellBio_pro_state';
let appState = {
    currentIndex: 0,
    mode: 'sequential', 
    filterChapter: 'all',
    starredIds: [],
    priorityIds: [], // 新增：重难点ID数组
    reviewData: {} // 结构: { id: { ease, interval, nextReview, note } }
};

let activeQuestions = [];
let currentCard = null;

// ==========================================
// 初始化
// ==========================================

function initApp() {
    if (typeof rawQuestionData === 'undefined') {
        alert("错误：题库数据未加载！请确保 data.js 文件存在。");
        return;
    }

    // 数据预处理（补充chapter字段）
    rawQuestionData.forEach(q => {
        if (!q.chapter) {
            if (q.id.startsWith('ch1')) q.chapter = 'ch1';
            else if (q.id.startsWith('ch3')) q.chapter = 'ch3';
            else if (q.id.startsWith('ch4')) q.chapter = 'ch4';
            else if (q.id.startsWith('ch5') || q.id.startsWith('ch7')) q.chapter = 'ch5_7';
            else if (q.id.startsWith('ch6')) q.chapter = 'ch6';
            else if (q.id.startsWith('ch8')) q.chapter = 'ch8';
            else if (q.id.startsWith('ch9')) q.chapter = 'ch9';
            else if (q.id.startsWith('ch11')) q.chapter = 'ch11';
            else if (q.id.startsWith('ch12')) q.chapter = 'ch12';
            else if (q.id.startsWith('ch13')) q.chapter = 'ch13';
            else q.chapter = 'other';
        }
    });

    loadState();
    applyFilters();
    
    if(localStorage.getItem('theme') === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        const icon = document.querySelector('.theme-btn i');
        if(icon) icon.classList.replace('fa-moon', 'fa-sun');
    }

    setupTouchGestures();
    document.addEventListener('keydown', handleKeyInput);
    window.addEventListener('beforeunload', saveState);
    
    // 如果智能模式下没有题目，自动切回顺序模式
    if(appState.mode === 'smart' && activeQuestions.length === 0) {
        setMode('sequential');
    } else {
        renderCard();
    }
    
    // 初始化章节高亮
    const chap = appState.filterChapter;
    const group = document.getElementById('chapterFilterGroup');
    if(group) {
        const items = group.querySelectorAll('.filter-item');
        items.forEach(item => {
             if(item.getAttribute('onclick') && item.getAttribute('onclick').includes(`'${chap}'`)) {
                 item.classList.add('active');
             } else {
                 item.classList.remove('active');
             }
        });
    }
}

// ==========================================
// 状态管理
// ==========================================

function loadState() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
        const parsed = JSON.parse(saved);
        appState = { ...appState, ...parsed };
        // 兼容性处理：确保priorityIds存在
        if (!appState.priorityIds) appState.priorityIds = [];
    }
}

function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
}

function saveNote(value) {
    if (!currentCard) return;
    if (!appState.reviewData[currentCard.id]) {
        appState.reviewData[currentCard.id] = { ease: 2.5, interval: 0, nextReview: 0, note: '' };
    }
    appState.reviewData[currentCard.id].note = value;
    saveState();

    const statusEl = document.getElementById('saveStatus');
    if (statusEl) {
        statusEl.classList.add('show');
        statusEl.innerText = "已保存";
        setTimeout(() => { if(statusEl) statusEl.classList.remove('show'); }, 1000);
    }
}

function applyFilters() {
    const now = Date.now();
    let pool = rawQuestionData;

    // 1. 章节筛选
    if (appState.filterChapter !== 'all') {
        pool = pool.filter(q => q.chapter === appState.filterChapter);
    }

    // 2. 模式筛选
    if (appState.mode === 'starred') {
        pool = pool.filter(q => appState.starredIds.includes(q.id));
    } else if (appState.mode === 'priority') { // 新增：重难点模式
        pool = pool.filter(q => appState.priorityIds.includes(q.id));
    } else if (appState.mode === 'smart') {
        pool = pool.filter(q => {
            const review = appState.reviewData[q.id];
            return !review || review.nextReview <= now;
        });
        pool.sort((a, b) => {
            const tA = appState.reviewData[a.id]?.nextReview || 0;
            const tB = appState.reviewData[b.id]?.nextReview || 0;
            return tA - tB;
        });
    }

    activeQuestions = pool;
    updateStats();

    if (appState.currentIndex >= activeQuestions.length) appState.currentIndex = 0;
    
    // 空状态处理
    if (activeQuestions.length === 0) {
        const container = document.getElementById('cardContainer');
        let msg = "当前筛选条件下没有题目，或者今日复习已完成。";
        if (appState.mode === 'starred') msg = "暂无收藏的题目。";
        if (appState.mode === 'priority') msg = "暂无标记为重难点的题目。";

        if(container) {
            container.innerHTML = `
                <div class="card" style="cursor:default">
                    <div class="card-face card-front">
                        <i class="fas fa-check-circle" style="font-size:3rem; color:var(--success); margin-bottom:20px;"></i>
                        <h3>没有题目了</h3>
                        <p>${msg}</p>
                        <button class="btn-nav" onclick="setMode('sequential')" style="width:auto; padding:0 20px; margin-top:20px;">查看全部题目</button>
                    </div>
                </div>`;
        }
        document.querySelector('.controls').style.display = 'none';
    } else {
        document.querySelector('.controls').style.display = 'flex';
    }
}

// ==========================================
// 渲染逻辑 (修改版)
// ==========================================

function renderCard() {
    const container = document.getElementById('cardContainer');
    if (!container) return;
    
    container.innerHTML = ''; 

    if (activeQuestions.length === 0) return;

    currentCard = activeQuestions[appState.currentIndex];
    
    const percent = ((appState.currentIndex + 1) / activeQuestions.length) * 100;
    document.getElementById('progressBar').style.width = `${percent}%`;
    document.getElementById('stats').innerText = `${appState.currentIndex + 1}/${activeQuestions.length}`;

    const savedData = appState.reviewData[currentCard.id];
    const currentNote = (savedData && savedData.note) ? savedData.note : '';
    
    // 检查标记状态
    const isStarred = appState.starredIds.includes(currentCard.id);
    const isPriority = appState.priorityIds.includes(currentCard.id);

    // 正面 HTML (新增了 priority-btn)
    const frontHTML = `
        <div class="card-face card-front">
            <div class="star-btn ${isStarred ? 'active' : ''}" 
                 onclick="toggleStar('${currentCard.id}', event)">
                 <i class="fas fa-star"></i>
            </div>
            <div class="priority-btn ${isPriority ? 'active' : ''}" 
                 onclick="togglePriority('${currentCard.id}', event)">
                 <i class="fas fa-fire"></i>
            </div>

            <div class="card-content" style="width:100%">
                <span class="tag">${getTypeName(currentCard.type)}</span>
                <div class="question-text">${currentCard.question}</div>
                ${currentCard.type === 'mcq' ? renderMCQOptions(currentCard) : ''}
                <div class="hint-text">点击空白处或按下空格查看答案</div>
            </div>
        </div>
    `;

    // 背面 HTML (新增了 priority-btn)
    const backHTML = `
        <div class="card-face card-back">
            <div class="star-btn ${isStarred ? 'active' : ''}" 
                 onclick="toggleStar('${currentCard.id}', event)">
                 <i class="fas fa-star"></i>
            </div>
             <div class="priority-btn ${isPriority ? 'active' : ''}" 
                 onclick="togglePriority('${currentCard.id}', event)">
                 <i class="fas fa-fire"></i>
            </div>

            <div class="card-content" style="width:100%">
                <div class="question-review-header">
                    <i class="fas fa-question-circle"></i> ${currentCard.question}
                </div>

                <div class="answer-text">${currentCard.answer}</div>
                
                <div class="note-section" onclick="event.stopPropagation()">
                    <div class="note-label">
                        <span><i class="fas fa-pen"></i> 个人批注</span>
                        <span id="saveStatus" class="save-status">已保存</span>
                    </div>
                    <textarea 
                        class="note-input" 
                        placeholder="在此记录助记口诀、心得或补充点..." 
                        oninput="saveNote(this.value)">${currentNote}</textarea>
                </div>
            </div>
        </div>
    `;

    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = frontHTML + backHTML;

    card.addEventListener('click', (e) => {
        const target = e.target;
        // 防止点击按钮或文本框时翻转
        if (target.tagName === 'TEXTAREA' || target.tagName === 'BUTTON' || target.closest('.star-btn') || target.closest('.priority-btn') || target.closest('.option-btn')) return;
        showAnswer(); 
    });

    container.appendChild(card);
    
    // 重置按钮状态
    document.getElementById('btnShowAnswer').style.display = 'flex';
    document.getElementById('gradingBtns').style.display = 'none'; 
    document.getElementById('gradingBtns').classList.remove('show');
}

function renderMCQOptions(card) {
    if (!card.options) return '';
    let html = `<div class="options-list">`;
    card.options.forEach((opt, idx) => {
        html += `<button class="option-btn" onclick="checkMCQ(this, ${idx}, ${card.correct})">${opt}</button>`;
    });
    html += `</div>`;
    return html;
}

function getTypeName(type) {
    const map = { 'term': '名词解释', 'qa': '简答题', 'fill': '填空题', 'mcq': '选择题', 'tf': '判断题' };
    return map[type] || '题目';
}

// ==========================================
// 交互逻辑
// ==========================================

function showAnswer() {
    const card = document.querySelector('.card');
    if(card) card.classList.add('flipped');
    
    document.getElementById('btnShowAnswer').style.display = 'none';
    const gradingGroup = document.getElementById('gradingBtns');
    gradingGroup.style.display = 'flex'; 
    gradingGroup.classList.add('show');
}

function nextCard() {
    if (appState.currentIndex < activeQuestions.length - 1) {
        appState.currentIndex++;
        renderCard();
    } else {
        alert("本组题目已复习完成！将回到第一题。");
        appState.currentIndex = 0;
        renderCard();
    }
}

function prevCard() {
    if (appState.currentIndex > 0) {
        appState.currentIndex--;
        renderCard();
    }
}

function checkMCQ(btn, index, correct) {
    const options = btn.parentElement.children;
    if (index === correct) {
        btn.classList.add('correct');
    } else {
        btn.classList.add('wrong');
        options[correct].classList.add('correct');
    }
    Array.from(options).forEach(opt => opt.onclick = null);
}

function toggleStar(id, event) {
    if(event) event.stopPropagation();
    
    const idx = appState.starredIds.indexOf(id);
    if (idx === -1) {
        appState.starredIds.push(id);
    } else {
        appState.starredIds.splice(idx, 1);
    }
    saveState();
    updateStats();
    
    // 只更新当前页面上的星星状态，不用重绘
    const icons = document.querySelectorAll('.star-btn');
    icons.forEach(btn => btn.classList.toggle('active'));
}

// 新增：重难点标记切换
function togglePriority(id, event) {
    if(event) event.stopPropagation();
    
    const idx = appState.priorityIds.indexOf(id);
    if (idx === -1) {
        appState.priorityIds.push(id);
    } else {
        appState.priorityIds.splice(idx, 1);
    }
    saveState();
    updateStats();
    
    const icons = document.querySelectorAll('.priority-btn');
    icons.forEach(btn => btn.classList.toggle('active'));
}

function rateCard(quality) {
    if (!currentCard) return;

    const existingData = appState.reviewData[currentCard.id] || { ease: 2.5, interval: 0, nextReview: 0, note: '' };
    let { ease, interval, note } = existingData;

    if (quality >= 1) {
        if (interval === 0) interval = 1;
        else if (interval === 1) interval = 6;
        else interval = Math.round(interval * ease);
        
        ease = ease + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
        if (ease < 1.3) ease = 1.3;
    } else {
        interval = 0; // 0代表重来
    }

    appState.reviewData[currentCard.id] = {
        ease,
        interval,
        nextReview: Date.now() + (interval === 0 ? 60000 : interval * 24 * 60 * 60 * 1000), 
        note: note || '' 
    };

    saveState();
    nextCard();
}

function setMode(mode) {
    appState.mode = mode;
    appState.currentIndex = 0;
    saveState();
    
    document.querySelectorAll('.filter-group .filter-item').forEach(el => el.classList.remove('active'));
    if(mode === 'sequential') document.getElementById('mode-seq')?.classList.add('active');
    if(mode === 'smart') document.getElementById('mode-smart')?.classList.add('active');
    if(mode === 'starred') document.getElementById('mode-star')?.classList.add('active');
    if(mode === 'priority') document.getElementById('mode-priority')?.classList.add('active'); // 新增
    
    applyFilters();
    toggleSidebar();
}

function setChapter(chap, el) {
    appState.filterChapter = chap;
    appState.currentIndex = 0;
    saveState();
    
    const group = document.getElementById('chapterFilterGroup');
    group.querySelectorAll('.filter-item').forEach(item => item.classList.remove('active'));
    el.classList.add('active');
    
    applyFilters();
    toggleSidebar();
}

function toggleTheme() {
    const html = document.documentElement;
    const current = html.getAttribute('data-theme');
    const icon = document.querySelector('.theme-btn i');
    
    if (current === 'dark') {
        html.removeAttribute('data-theme');
        localStorage.setItem('theme', 'light');
        if(icon) icon.classList.replace('fa-sun', 'fa-moon');
    } else {
        html.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
        if(icon) icon.classList.replace('fa-moon', 'fa-sun');
    }
}

function updateStats() {
    document.getElementById('starCount').innerText = appState.starredIds.length;
    // 更新重难点计数
    const pCount = document.getElementById('priorityCount');
    if(pCount) pCount.innerText = appState.priorityIds.length;

    const now = Date.now();
    const due = rawQuestionData.filter(q => {
        const r = appState.reviewData[q.id];
        return !r || r.nextReview <= now;
    }).length;
    document.getElementById('dueCount').innerText = due;
}

function toggleSidebar() {
    document.querySelector('.sidebar').classList.toggle('show');
    document.querySelector('.overlay').classList.toggle('show');
}

function setupTouchGestures() {
    let touchStartX = 0;
    const area = document.querySelector('.main-container');
    if(!area) return;
    
    area.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].screenX; }, {passive: true});
    area.addEventListener('touchend', e => {
        const diff = touchStartX - e.changedTouches[0].screenX;
        if (Math.abs(diff) > 50) { 
            if (diff > 0) nextCard();
            else prevCard();
        }
    }, {passive: true});
}

function handleKeyInput(e) {
    if(e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return; 
    
    if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault(); 
        const btnShow = document.getElementById('btnShowAnswer');
        if (btnShow && btnShow.style.display !== 'none') {
            showAnswer();
        }
    } else if (e.key === 'ArrowRight') {
        nextCard();
    } else if (e.key === 'ArrowLeft') {
        prevCard();
    }
}

window.onload = initApp;