// 儿童学习管理工具 - 主应用
class KidsLearningApp {
    constructor() {
        this.currentMode = 'child'; // 'child' or 'parent'
        this.todayStars = 0;
        this.totalStars = 0;
        this.completedTasks = new Set();
        this.learningHistory = [];

        // 定义学习任务
        this.tasks = [
            {
                id: 'numbers',
                icon: '🔢',
                title: '认识数字',
                description: '学习数字1-10',
                stars: 1
            },
            {
                id: 'letters',
                icon: '🔤',
                title: '学习字母',
                description: '认识ABC',
                stars: 1
            },
            {
                id: 'colors',
                icon: '🎨',
                title: '认识颜色',
                description: '学习各种颜色',
                stars: 1
            },
            {
                id: 'shapes',
                icon: '⭐',
                title: '认识形状',
                description: '圆形、方形、三角形',
                stars: 1
            },
            {
                id: 'reading',
                icon: '📚',
                title: '亲子阅读',
                description: '读一本故事书',
                stars: 2
            },
            {
                id: 'puzzle',
                icon: '🧩',
                title: '拼图游戏',
                description: '完成一个拼图',
                stars: 1
            }
        ];

        // 定义成就徽章
        this.badges = [
            {
                id: 'first_star',
                icon: '⭐',
                name: '第一颗星',
                requirement: '获得第一颗星星',
                requiredStars: 1,
                unlocked: false
            },
            {
                id: 'five_stars',
                icon: '🌟',
                name: '五星学霸',
                requirement: '累计获得5颗星星',
                requiredStars: 5,
                unlocked: false
            },
            {
                id: 'ten_stars',
                icon: '✨',
                name: '十星达人',
                requirement: '累计获得10颗星星',
                requiredStars: 10,
                unlocked: false
            },
            {
                id: 'complete_all',
                icon: '🏆',
                name: '全能小学霸',
                requirement: '完成所有任务一次',
                requiredStars: 0,
                unlocked: false
            },
            {
                id: 'week_streak',
                icon: '🔥',
                name: '坚持学习',
                requirement: '连续学习7天',
                requiredStars: 0,
                unlocked: false
            },
            {
                id: 'super_star',
                icon: '💎',
                name: '超级明星',
                requirement: '累计获得20颗星星',
                requiredStars: 20,
                unlocked: false
            }
        ];

        this.init();
    }

    // 初始化应用
    init() {
        this.loadData();
        this.setupEventListeners();
        this.updateUI();
        this.checkNewDay();

        // 初始化学习活动模块
        if (typeof LearningActivities !== 'undefined') {
            window.activities = new LearningActivities(this);
        }
    }

    // 设置事件监听器
    setupEventListeners() {
        // 模式切换
        document.getElementById('parentModeBtn').addEventListener('click', () => {
            this.switchMode('parent');
        });

        document.getElementById('backToChildBtn').addEventListener('click', () => {
            this.switchMode('child');
        });

        // 家长控制按钮
        document.getElementById('resetDailyBtn').addEventListener('click', () => {
            if (confirm('确定要重置今日任务吗?')) {
                this.resetDailyTasks();
            }
        });

        document.getElementById('clearDataBtn').addEventListener('click', () => {
            if (confirm('确定要清空所有数据吗? 此操作不可恢复!')) {
                this.clearAllData();
            }
        });
    }

    // 切换模式
    switchMode(mode) {
        this.currentMode = mode;
        if (mode === 'child') {
            document.getElementById('childMode').style.display = 'block';
            document.getElementById('parentMode').style.display = 'none';
        } else {
            document.getElementById('childMode').style.display = 'none';
            document.getElementById('parentMode').style.display = 'block';
            this.updateParentPanel();
        }
    }

    // 更新UI
    updateUI() {
        this.updateDate();
        this.updateStarsDisplay();
        this.updateProgress();
        this.renderTasks();
        this.renderBadges();
    }

    // 更新进度条
    updateProgress() {
        const totalTasks = this.tasks.length;
        const completedCount = this.completedTasks.size;
        const progress = totalTasks > 0 ? Math.round((completedCount / totalTasks) * 100) : 0;

        const progressBar = document.getElementById('progressBar');
        const progressText = document.getElementById('progressText');

        if (progressBar && progressText) {
            progressBar.style.width = progress + '%';
            progressText.textContent = progress + '%';
        }
    }

    // 更新日期显示
    updateDate() {
        const today = new Date();
        const options = { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' };
        const dateString = today.toLocaleDateString('zh-CN', options);
        document.getElementById('dateDisplay').textContent = dateString;
    }

    // 更新星星显示
    updateStarsDisplay() {
        document.getElementById('starsCount').textContent = `⭐ ${this.todayStars}`;
        document.getElementById('totalStars').textContent = `🌟 ${this.totalStars}`;
    }

    // 渲染任务卡片
    renderTasks() {
        const tasksGrid = document.getElementById('tasksGrid');
        tasksGrid.innerHTML = '';

        this.tasks.forEach(task => {
            const taskCard = document.createElement('div');
            taskCard.className = 'task-card';

            if (this.completedTasks.has(task.id)) {
                taskCard.classList.add('completed');
            }

            taskCard.innerHTML = `
                <span class="task-icon">${task.icon}</span>
                <h3 class="task-title">${task.title}</h3>
                <p class="task-description">${task.description}</p>
            `;

            // 添加点击事件
            taskCard.addEventListener('click', () => {
                if (!this.completedTasks.has(task.id)) {
                    // 如果有活动模块，启动对应的学习活动
                    if (window.activities && ['numbers', 'letters', 'colors', 'shapes', 'reading', 'puzzle'].includes(task.id)) {
                        window.activities.startActivity(task.id);
                    } else {
                        // 否则直接完成任务
                        this.completeTask(task);
                    }
                }
            });

            tasksGrid.appendChild(taskCard);
        });
    }

    // 完成任务
    completeTask(task) {
        // 添加到已完成任务
        this.completedTasks.add(task.id);

        // 增加星星
        this.todayStars += task.stars;
        this.totalStars += task.stars;

        // 显示庆祝动画
        this.showCelebration();

        // 检查徽章
        this.checkBadges();

        // 保存数据
        this.saveData();

        // 更新UI
        this.updateUI();

        // 播放声音效果(可选)
        this.playSuccessSound();
    }

    // 显示庆祝动画
    showCelebration() {
        const overlay = document.getElementById('celebrationOverlay');
        overlay.style.display = 'flex';

        // 2秒后自动隐藏
        setTimeout(() => {
            overlay.style.display = 'none';
        }, 2000);
    }

    // 播放成功音效(简单实现)
    playSuccessSound() {
        // 使用Web Audio API创建简单的提示音
        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();

            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);

            oscillator.frequency.value = 800;
            oscillator.type = 'sine';

            gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);

            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.5);
        } catch (e) {
            console.log('音频播放不可用');
        }
    }

    // 渲染徽章
    renderBadges() {
        const badgesGrid = document.getElementById('badgesGrid');
        badgesGrid.innerHTML = '';

        this.badges.forEach(badge => {
            const badgeCard = document.createElement('div');
            badgeCard.className = 'badge-card';

            if (!badge.unlocked) {
                badgeCard.classList.add('locked');
            }

            badgeCard.innerHTML = `
                <span class="badge-icon">${badge.icon}</span>
                <div class="badge-name">${badge.name}</div>
                <div class="badge-requirement">${badge.requirement}</div>
            `;

            badgesGrid.appendChild(badgeCard);
        });
    }

    // 检查徽章解锁
    checkBadges() {
        let newBadgeUnlocked = false;

        this.badges.forEach(badge => {
            if (!badge.unlocked) {
                let shouldUnlock = false;

                // 根据不同徽章类型检查解锁条件
                if (badge.requiredStars > 0 && this.totalStars >= badge.requiredStars) {
                    shouldUnlock = true;
                }

                if (badge.id === 'complete_all' && this.completedTasks.size === this.tasks.length) {
                    shouldUnlock = true;
                }

                if (badge.id === 'week_streak') {
                    const streak = this.calculateStreak();
                    if (streak >= 7) {
                        shouldUnlock = true;
                    }
                }

                if (shouldUnlock) {
                    badge.unlocked = true;
                    newBadgeUnlocked = true;
                    this.showBadgeUnlock(badge);
                }
            }
        });

        if (newBadgeUnlocked) {
            this.saveData();
        }
    }

    // 显示徽章解锁动画
    showBadgeUnlock(badge) {
        // 可以添加特殊的徽章解锁动画
        setTimeout(() => {
            alert(`🎉 恭喜解锁新徽章: ${badge.name} ${badge.icon}`);
        }, 2500);
    }

    // 更新家长面板
    updateParentPanel() {
        // 更新统计数据
        document.getElementById('statTodayTasks').textContent = this.completedTasks.size;
        document.getElementById('statTotalStars').textContent = this.totalStars;

        // 计算连续学习天数
        const streak = this.calculateStreak();
        document.getElementById('statStreak').textContent = streak;

        // 渲染学习历史
        this.renderHistory();
    }

    // 计算连续学习天数
    calculateStreak() {
        // 如果今天有完成任务，从今天开始计数
        let streak = this.completedTasks.size > 0 ? 1 : 0;

        if (this.learningHistory.length === 0) return streak;

        const sortedHistory = [...this.learningHistory].sort((a, b) =>
            new Date(b.date) - new Date(a.date)
        );

        // 检查历史记录中的最近一天是否是昨天
        const today = new Date();
        const mostRecent = new Date(sortedHistory[0].date);
        const daysSinceRecent = Math.floor((today - mostRecent) / (1000 * 60 * 60 * 24));

        // 如果最近一次学习不是昨天或今天，连续学习中断
        if (daysSinceRecent > 1) return streak;

        // 如果最近一次学习是昨天，继续计算连续天数
        if (daysSinceRecent === 1 && this.completedTasks.size > 0) {
            streak = 1;
        }

        for (let i = 0; i < sortedHistory.length - 1; i++) {
            const current = new Date(sortedHistory[i].date);
            const next = new Date(sortedHistory[i + 1].date);
            const diffDays = Math.floor((current - next) / (1000 * 60 * 60 * 24));

            if (diffDays === 1) {
                streak++;
            } else {
                break;
            }
        }

        return streak;
    }

    // 渲染学习历史
    renderHistory() {
        const historyList = document.getElementById('historyList');
        historyList.innerHTML = '';

        if (this.learningHistory.length === 0) {
            historyList.innerHTML = '<p style="text-align: center; color: #a0aec0;">暂无学习记录</p>';
            return;
        }

        // 按日期倒序排列
        const sortedHistory = [...this.learningHistory].sort((a, b) =>
            new Date(b.date) - new Date(a.date)
        );

        sortedHistory.slice(0, 10).forEach(record => {
            const historyItem = document.createElement('div');
            historyItem.className = 'history-item';

            const date = new Date(record.date).toLocaleDateString('zh-CN');

            historyItem.innerHTML = `
                <div class="history-date">${date}</div>
                <div class="history-details">
                    完成任务: ${record.tasksCompleted} 个 |
                    获得星星: ${record.starsEarned} ⭐
                </div>
            `;

            historyList.appendChild(historyItem);
        });
    }

    // 检查是否是新的一天
    checkNewDay() {
        const lastDate = localStorage.getItem('lastAccessDate');
        const today = new Date().toDateString();

        if (lastDate !== today) {
            // 如果是新的一天,保存昨天的记录
            if (lastDate && this.completedTasks.size > 0) {
                this.learningHistory.push({
                    date: lastDate,
                    tasksCompleted: this.completedTasks.size,
                    starsEarned: this.todayStars
                });
            }

            // 重置今日数据
            this.resetDailyTasks();
            localStorage.setItem('lastAccessDate', today);
        }
    }

    // 重置今日任务
    resetDailyTasks() {
        this.completedTasks.clear();
        this.todayStars = 0;
        this.saveData();
        this.updateUI();
    }

    // 清空所有数据
    clearAllData() {
        this.completedTasks.clear();
        this.todayStars = 0;
        this.totalStars = 0;
        this.learningHistory = [];

        this.badges.forEach(badge => {
            badge.unlocked = false;
        });

        localStorage.clear();
        this.updateUI();
        alert('所有数据已清空!');
    }

    // 保存数据到localStorage
    saveData() {
        const data = {
            todayStars: this.todayStars,
            totalStars: this.totalStars,
            completedTasks: Array.from(this.completedTasks),
            badges: this.badges,
            learningHistory: this.learningHistory,
            lastAccessDate: new Date().toDateString()
        };

        localStorage.setItem('kidsLearningData', JSON.stringify(data));
    }

    // 从localStorage加载数据
    loadData() {
        const savedData = localStorage.getItem('kidsLearningData');

        if (savedData) {
            try {
                const data = JSON.parse(savedData);
                this.todayStars = data.todayStars || 0;
                this.totalStars = data.totalStars || 0;
                this.completedTasks = new Set(data.completedTasks || []);
                this.learningHistory = data.learningHistory || [];

                // 合并徽章数据
                if (data.badges) {
                    data.badges.forEach((savedBadge, index) => {
                        if (this.badges[index]) {
                            this.badges[index].unlocked = savedBadge.unlocked;
                        }
                    });
                }
            } catch (e) {
                console.error('加载数据失败:', e);
            }
        }
    }
}

// 初始化应用
document.addEventListener('DOMContentLoaded', () => {
    const app = new KidsLearningApp();

    // 将app实例挂载到window对象,方便调试
    window.kidsLearningApp = app;
});
