// 全局变量
let currentSection = 1;
let currentStep = 1;
let currentStage = 1;

// 初始化
document.addEventListener('DOMContentLoaded', function() {
    updateProgress();
    initCheckboxListeners();
});

// 更新进度条
function updateProgress() {
    const progressFill = document.getElementById('progressFill');
    const progress = (currentSection / 4) * 100;
    progressFill.style.width = progress + '%';
    
    // 更新步骤点状态
    document.querySelectorAll('.step-dot').forEach((dot, index) => {
        dot.classList.remove('active', 'completed');
        if (index + 1 < currentSection) {
            dot.classList.add('completed');
        } else if (index + 1 === currentSection) {
            dot.classList.add('active');
        }
    });
}

// 切换到下一部分
function nextSection() {
    if (currentSection < 4) {
        document.getElementById('section' + currentSection).classList.remove('active');
        currentSection++;
        document.getElementById('section' + currentSection).classList.add('active');
        updateProgress();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// 切换到上一部分
function prevSection() {
    if (currentSection > 1) {
        document.getElementById('section' + currentSection).classList.remove('active');
        currentSection--;
        document.getElementById('section' + currentSection).classList.add('active');
        updateProgress();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// 显示脑筋急转弯答案
function revealAnswer() {
    const answerContent = document.querySelector('#teaserAnswer .answer-content');
    const revealBtn = document.querySelector('#teaserAnswer .reveal-btn');
    
    answerContent.classList.remove('hidden');
    revealBtn.style.display = 'none';
}

// 带动画效果的显示答案
function revealAnswerWithAnimation() {
    const answerContent = document.getElementById('answerContent');
    const revealBtn = document.querySelector('.reveal-btn');
    const thoughtBubble = document.getElementById('thoughtBubble');
    const fridgeDoor = document.getElementById('fridgeDoor');
    const insideElephant = document.getElementById('insideElephant');
    const successAnimation = document.getElementById('successAnimation');
    
    // 隐藏按钮
    revealBtn.style.display = 'none';
    
    // 显示答案内容
    answerContent.classList.remove('hidden');
    
    // 动画序列
    // 1. 显示思考气泡（大象在思考）
    if (thoughtBubble) {
        setTimeout(() => {
            thoughtBubble.classList.remove('hidden');
        }, 300);
    }
    
    // 2. 打开冰箱门
    if (fridgeDoor) {
        setTimeout(() => {
            fridgeDoor.classList.add('open');
        }, 1000);
    }
    
    // 3. 显示冰箱里的大象
    if (insideElephant) {
        setTimeout(() => {
            insideElephant.classList.remove('hidden');
        }, 1800);
    }
    
    // 4. 显示成功庆祝动画
    if (successAnimation) {
        setTimeout(() => {
            successAnimation.classList.remove('hidden');
        }, 2500);
    }
}

// 显示步骤详情（核心讲解部分）
function showStep(step) {
    // 隐藏所有步骤
    document.querySelectorAll('#section2 .step-detail').forEach(detail => {
        detail.classList.add('hidden');
    });
    
    // 显示当前步骤
    document.getElementById('stepDetail' + step).classList.remove('hidden');
    currentStep = step;
    
    // 滚动到顶部
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 切换线索卡片展开/收起
function toggleClueDetail(card) {
    card.classList.toggle('expanded');
}

// 切换实战阶段
function switchStage(stage) {
    // 更新标签状态
    document.querySelectorAll('.stage-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    document.querySelector('.stage-tab[data-stage="' + stage + '"]').classList.add('active');
    
    // 隐藏所有阶段内容
    document.querySelectorAll('.practice-content').forEach(content => {
        content.classList.remove('active');
    });
    
    // 显示当前阶段内容
    document.getElementById('practiceStage' + stage).classList.add('active');
    currentStage = stage;
    
    // 滚动到顶部
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 显示文章主题
function revealTopics() {
    const topicsGrid = document.getElementById('topicsGrid');
    const revealBtn = document.querySelector('#topicSummary .reveal-btn');
    
    topicsGrid.classList.remove('hidden');
    revealBtn.style.display = 'none';
    
    // 添加动画效果
    const topicItems = topicsGrid.querySelectorAll('.topic-item');
    topicItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        setTimeout(() => {
            item.style.transition = 'all 0.5s ease';
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

// 切换题目展开/收起
function toggleQuestion(header) {
    const questionAnalysis = header.parentElement;
    questionAnalysis.classList.toggle('expanded');
}

// 显示16题答案
function revealAnswer16() {
    const answerContent = document.getElementById('answer16');
    const revealBtn = document.querySelector('[onclick="revealAnswer16()"]');
    
    answerContent.classList.remove('hidden');
    revealBtn.style.display = 'none';
}

// 显示17题答案
function revealAnswer17() {
    const answerContent = document.getElementById('answer17');
    const revealBtn = document.querySelector('[onclick="revealAnswer17()"]');
    
    answerContent.classList.remove('hidden');
    revealBtn.style.display = 'none';
}

// 显示18题答案
function revealAnswer18() {
    const answerContent = document.getElementById('answer18');
    const revealBtn = document.querySelector('[onclick="revealAnswer18()"]');
    
    answerContent.classList.remove('hidden');
    revealBtn.style.display = 'none';
}

// 显示19题答案
function revealAnswer19() {
    const answerContent = document.getElementById('answer19');
    const revealBtn = document.querySelector('[onclick="revealAnswer19()"]');
    
    answerContent.classList.remove('hidden');
    revealBtn.style.display = 'none';
}

// 显示20题答案
function revealAnswer20() {
    const answerContent = document.getElementById('answer20');
    const revealBtn = document.querySelector('[onclick="revealAnswer20()"]');
    
    answerContent.classList.remove('hidden');
    revealBtn.style.display = 'none';
}

// 新版显示答案函数
function showAnswer(qNum) {
    const answerDisplay = document.getElementById('answerDisplay' + qNum);
    const showBtn = document.querySelector('[onclick="showAnswer(' + qNum + ')"]');
    
    if (answerDisplay && showBtn) {
        answerDisplay.classList.remove('hidden');
        showBtn.style.display = 'none';
    }
}

// 显示步骤详情弹窗
function showStepDetail(stepNum) {
    // 关闭其他弹窗
    for (let i = 1; i <= 3; i++) {
        document.getElementById('stepDetailModal' + i).classList.add('hidden');
    }
    // 显示当前弹窗
    document.getElementById('stepDetailModal' + stepNum).classList.remove('hidden');
}

// 关闭步骤详情弹窗
function closeStepDetail(stepNum) {
    document.getElementById('stepDetailModal' + stepNum).classList.add('hidden');
}

// 切换题目卡片展开/收起
function toggleQuestionCard(header) {
    const card = header.parentElement;
    card.classList.toggle('expanded');
    const content = card.querySelector('.q-content');
    content.classList.toggle('hidden');
    const toggle = header.querySelector('.q-toggle');
    toggle.textContent = content.classList.contains('hidden') ? '▼' : '▲';
}

// 显示题目答案
function showQuestionAnswer(qNum) {
    const ansReveal = document.getElementById('ansReveal' + qNum);
    const showBtn = document.querySelector('[onclick="showQuestionAnswer(' + qNum + ')"]');
    
    if (ansReveal && showBtn) {
        ansReveal.classList.remove('hidden');
        showBtn.style.display = 'none';
    }
}

// 切换完整答案显示
function toggleFullAnswer() {
    const fullAnswerContent = document.getElementById('fullAnswerContent');
    const toggleBtn = document.querySelector('.toggle-full-answer-btn');
    
    if (fullAnswerContent.classList.contains('hidden')) {
        fullAnswerContent.classList.remove('hidden');
        toggleBtn.textContent = '隐藏完整答案';
    } else {
        fullAnswerContent.classList.add('hidden');
        toggleBtn.textContent = '显示完整答案';
    }
}

// 隐藏导航栏
function toggleNav() {
    const progressBar = document.getElementById('progressBar');
    const showNavBtn = document.getElementById('showNavBtn');
    const mainContainer = document.querySelector('.main-container');
    
    progressBar.classList.add('hidden');
    showNavBtn.classList.remove('hidden');
    mainContainer.style.paddingTop = '48px';
}

// 显示导航栏
function showNav() {
    const progressBar = document.getElementById('progressBar');
    const showNavBtn = document.getElementById('showNavBtn');
    const mainContainer = document.querySelector('.main-container');
    
    progressBar.classList.remove('hidden');
    showNavBtn.classList.add('hidden');
    mainContainer.style.paddingTop = '120px';
}

// 初始化复选框监听器
function initCheckboxListeners() {
    document.querySelectorAll('.verify-checkbox').forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            const checkItem = this.closest('.check-item');
            if (this.checked) {
                checkItem.classList.add('checked');
            } else {
                checkItem.classList.remove('checked');
            }
        });
    });
}

// 重新开始
function restart() {
    // 重置所有状态
    currentSection = 1;
    currentStep = 1;
    currentStage = 1;
    
    // 隐藏所有部分
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    
    // 显示第一部分
    document.getElementById('section1').classList.add('active');
    
    // 重置步骤详情
    document.querySelectorAll('#section2 .step-detail').forEach(detail => {
        detail.classList.add('hidden');
    });
    document.getElementById('stepDetail1').classList.remove('hidden');
    
    // 重置实战阶段
    document.querySelectorAll('.stage-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    document.querySelector('.stage-tab[data-stage="1"]').classList.add('active');
    
    document.querySelectorAll('.practice-content').forEach(content => {
        content.classList.remove('active');
    });
    document.getElementById('practiceStage1').classList.add('active');
    
    // 重置所有答案显示
    document.querySelectorAll('.answer-content').forEach(content => {
        content.classList.add('hidden');
    });
    
    document.querySelectorAll('.reveal-answer-btn').forEach(btn => {
        btn.style.display = 'inline-block';
    });
    
    // 重置主题显示
    document.getElementById('topicsGrid').classList.add('hidden');
    document.querySelector('#topicSummary .reveal-btn').style.display = 'inline-block';
    
    // 重置脑筋急转弯
    document.querySelector('#teaserAnswer .answer-content').classList.add('hidden');
    document.querySelector('#teaserAnswer .reveal-btn').style.display = 'inline-block';
    
    // 重置验证检查表
    document.querySelectorAll('.verify-checkbox').forEach(checkbox => {
        checkbox.checked = false;
        checkbox.closest('.check-item').classList.remove('checked');
    });
    
    // 重置题目展开状态
    document.querySelectorAll('.question-analysis').forEach(q => {
        q.classList.remove('expanded');
    });
    
    // 更新进度
    updateProgress();
    
    // 滚动到顶部
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 点击进度步骤点直接跳转
document.querySelectorAll('.step-dot').forEach((dot, index) => {
    dot.addEventListener('click', function() {
        const targetSection = index + 1;
        if (targetSection <= currentSection || targetSection === currentSection + 1) {
            document.getElementById('section' + currentSection).classList.remove('active');
            currentSection = targetSection;
            document.getElementById('section' + currentSection).classList.add('active');
            updateProgress();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    });
});

// 键盘导航
document.addEventListener('keydown', function(e) {
    // 右箭头键 - 下一页
    if (e.key === 'ArrowRight') {
        if (currentSection === 2 && currentStep < 3) {
            showStep(currentStep + 1);
        } else if (currentSection === 3 && currentStage < 3) {
            switchStage(currentStage + 1);
        } else {
            nextSection();
        }
    }
    
    // 左箭头键 - 上一页
    if (e.key === 'ArrowLeft') {
        if (currentSection === 2 && currentStep > 1) {
            showStep(currentStep - 1);
        } else if (currentSection === 3 && currentStage > 1) {
            switchStage(currentStage - 1);
        } else {
            prevSection();
        }
    }
});

// 添加平滑滚动效果
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// 页面加载完成后的初始化
window.addEventListener('load', function() {
    // 添加页面加载动画
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});
