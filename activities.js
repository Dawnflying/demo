// 学习活动模块 - 互动内容
class LearningActivities {
    constructor(app) {
        this.app = app;
        this.currentActivity = null;
        this.activityData = {
            numbers: {
                title: '认识数字',
                items: [
                    { value: '1', display: '1️⃣', name: '一' },
                    { value: '2', display: '2️⃣', name: '二' },
                    { value: '3', display: '3️⃣', name: '三' },
                    { value: '4', display: '4️⃣', name: '四' },
                    { value: '5', display: '5️⃣', name: '五' },
                    { value: '6', display: '6️⃣', name: '六' },
                    { value: '7', display: '7️⃣', name: '七' },
                    { value: '8', display: '8️⃣', name: '八' },
                    { value: '9', display: '9️⃣', name: '九' },
                    { value: '10', display: '🔟', name: '十' }
                ]
            },
            letters: {
                title: '学习字母',
                items: [
                    { value: 'A', display: '🅰️', name: 'A - Apple' },
                    { value: 'B', display: '🅱️', name: 'B - Ball' },
                    { value: 'C', display: 'C', name: 'C - Cat' },
                    { value: 'D', display: 'D', name: 'D - Dog' },
                    { value: 'E', display: 'E', name: 'E - Egg' },
                    { value: 'F', display: 'F', name: 'F - Fish' }
                ]
            },
            colors: {
                title: '认识颜色',
                items: [
                    { value: 'red', display: '🔴', name: '红色', color: '#ff0000' },
                    { value: 'blue', display: '🔵', name: '蓝色', color: '#0000ff' },
                    { value: 'yellow', display: '🟡', name: '黄色', color: '#ffff00' },
                    { value: 'green', display: '🟢', name: '绿色', color: '#00ff00' },
                    { value: 'purple', display: '🟣', name: '紫色', color: '#800080' },
                    { value: 'orange', display: '🟠', name: '橙色', color: '#ffa500' }
                ]
            },
            shapes: {
                title: '认识形状',
                items: [
                    { value: 'circle', display: '⭕', name: '圆形' },
                    { value: 'square', display: '🟦', name: '正方形' },
                    { value: 'triangle', display: '🔺', name: '三角形' },
                    { value: 'star', display: '⭐', name: '星形' },
                    { value: 'heart', display: '❤️', name: '心形' },
                    { value: 'diamond', display: '💎', name: '菱形' }
                ]
            }
        };
    }

    // 启动学习活动
    startActivity(activityId) {
        this.currentActivity = activityId;

        if (activityId === 'reading') {
            this.showReadingActivity();
        } else if (activityId === 'puzzle') {
            this.showPuzzleActivity();
        } else if (this.activityData[activityId]) {
            this.showLearningActivity(activityId);
        }
    }

    // 显示学习活动（数字、字母、颜色、形状）
    showLearningActivity(activityId) {
        const data = this.activityData[activityId];
        const overlay = this.createActivityOverlay();

        const content = `
            <div class="activity-modal">
                <div class="activity-header">
                    <h2 class="activity-title">${data.title}</h2>
                    <button class="activity-close" onclick="window.activities.closeActivity()">✕</button>
                </div>
                <div class="activity-content">
                    <div class="learning-grid" id="learningGrid">
                        ${data.items.map(item => `
                            <div class="learning-item"
                                 onclick="window.activities.speakItem('${item.name}')"
                                 style="${item.color ? `background: linear-gradient(135deg, ${item.color}88 0%, ${item.color}cc 100%);` : ''}">
                                <div class="item-display">${item.display}</div>
                                <div class="item-name">${item.name}</div>
                            </div>
                        `).join('')}
                    </div>
                    <button class="complete-activity-btn" onclick="window.activities.completeActivity('${activityId}')">
                        完成学习 🎉
                    </button>
                </div>
            </div>
        `;

        overlay.innerHTML = content;
        document.body.appendChild(overlay);
    }

    // 显示阅读活动
    showReadingActivity() {
        const overlay = this.createActivityOverlay();
        const stories = [
            { title: '小兔子找萝卜', emoji: '🐰🥕', story: '小兔子去找萝卜，走啊走，终于找到了大萝卜！' },
            { title: '小猫钓鱼', emoji: '🐱🎣', story: '小猫去河边钓鱼，要有耐心才能钓到鱼哦！' },
            { title: '三只小猪', emoji: '🐷🏠', story: '三只小猪盖房子，要盖结实的房子才安全！' }
        ];

        const randomStory = stories[Math.floor(Math.random() * stories.length)];

        const content = `
            <div class="activity-modal">
                <div class="activity-header">
                    <h2 class="activity-title">📚 亲子阅读</h2>
                    <button class="activity-close" onclick="window.activities.closeActivity()">✕</button>
                </div>
                <div class="activity-content reading-content">
                    <div class="story-container">
                        <div class="story-emoji">${randomStory.emoji}</div>
                        <h3 class="story-title">${randomStory.title}</h3>
                        <p class="story-text">${randomStory.story}</p>
                    </div>
                    <div class="reading-tips">
                        <p>📖 请家长和孩子一起阅读这个故事</p>
                        <p>💬 可以讨论故事中发生了什么</p>
                        <p>🤔 问问孩子学到了什么</p>
                    </div>
                    <button class="complete-activity-btn" onclick="window.activities.completeActivity('reading')">
                        读完了 🎉
                    </button>
                </div>
            </div>
        `;

        overlay.innerHTML = content;
        document.body.appendChild(overlay);
    }

    // 显示拼图活动
    showPuzzleActivity() {
        const overlay = this.createActivityOverlay();
        const emojis = ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼'];
        const shuffled = [...emojis, ...emojis].sort(() => Math.random() - 0.5);

        const content = `
            <div class="activity-modal">
                <div class="activity-header">
                    <h2 class="activity-title">🧩 配对游戏</h2>
                    <button class="activity-close" onclick="window.activities.closeActivity()">✕</button>
                </div>
                <div class="activity-content">
                    <div class="puzzle-info">找出相同的图案！</div>
                    <div class="puzzle-grid" id="puzzleGrid">
                        ${shuffled.map((emoji, index) => `
                            <div class="puzzle-card" data-emoji="${emoji}" data-index="${index}"
                                 onclick="window.activities.flipCard(this)">
                                <div class="puzzle-card-inner">
                                    <div class="puzzle-card-front">?</div>
                                    <div class="puzzle-card-back">${emoji}</div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                    <div id="puzzleResult"></div>
                </div>
            </div>
        `;

        overlay.innerHTML = content;
        document.body.appendChild(overlay);

        this.puzzleState = {
            flipped: [],
            matched: [],
            canFlip: true
        };
    }

    // 翻牌逻辑
    flipCard(card) {
        if (!this.puzzleState.canFlip || card.classList.contains('flipped') ||
            card.classList.contains('matched')) {
            return;
        }

        card.classList.add('flipped');
        this.puzzleState.flipped.push(card);

        if (this.puzzleState.flipped.length === 2) {
            this.puzzleState.canFlip = false;
            setTimeout(() => this.checkMatch(), 800);
        }
    }

    // 检查配对
    checkMatch() {
        const [card1, card2] = this.puzzleState.flipped;
        const emoji1 = card1.dataset.emoji;
        const emoji2 = card2.dataset.emoji;

        if (emoji1 === emoji2) {
            card1.classList.add('matched');
            card2.classList.add('matched');
            this.puzzleState.matched.push(card1, card2);

            // 播放成功音效
            this.playMatchSound();

            // 检查是否全部完成
            if (this.puzzleState.matched.length === 16) {
                setTimeout(() => {
                    document.getElementById('puzzleResult').innerHTML =
                        '<div class="puzzle-complete">🎉 太棒了！全部配对成功！</div>';
                    setTimeout(() => this.completeActivity('puzzle'), 1500);
                }, 500);
            }
        } else {
            setTimeout(() => {
                card1.classList.remove('flipped');
                card2.classList.remove('flipped');
            }, 500);
        }

        this.puzzleState.flipped = [];
        this.puzzleState.canFlip = true;
    }

    // 朗读项目（使用Web Speech API）
    speakItem(text) {
        if ('speechSynthesis' in window) {
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = 'zh-CN';
            utterance.rate = 0.8;
            window.speechSynthesis.speak(utterance);
        }

        // 视觉反馈
        this.showSpeakFeedback();
    }

    // 显示朗读反馈
    showSpeakFeedback() {
        const feedback = document.createElement('div');
        feedback.className = 'speak-feedback';
        feedback.textContent = '🔊';
        document.body.appendChild(feedback);

        setTimeout(() => feedback.remove(), 1000);
    }

    // 播放配对成功音效
    playMatchSound() {
        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();

            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);

            oscillator.frequency.value = 600;
            oscillator.type = 'sine';

            gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);

            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.3);
        } catch (e) {
            console.log('音频不可用');
        }
    }

    // 完成活动
    completeActivity(activityId) {
        this.closeActivity();

        // 使用主应用的完成任务方法
        const task = this.app.tasks.find(t => t.id === activityId);
        if (task && !this.app.completedTasks.has(activityId)) {
            this.app.completeTask(task);
        }
    }

    // 关闭活动
    closeActivity() {
        const overlay = document.getElementById('activityOverlay');
        if (overlay) {
            overlay.remove();
        }
        this.currentActivity = null;
    }

    // 创建活动遮罩层
    createActivityOverlay() {
        // 移除已存在的遮罩
        const existing = document.getElementById('activityOverlay');
        if (existing) existing.remove();

        const overlay = document.createElement('div');
        overlay.id = 'activityOverlay';
        overlay.className = 'activity-overlay';
        return overlay;
    }
}

// 导出到全局
window.LearningActivities = LearningActivities;
