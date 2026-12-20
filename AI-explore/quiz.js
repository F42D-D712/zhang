const questions = [
    {
        q_en: "When was the Dartmouth AI workshop held?",
        q_zh: "人工智能研究的重要起点达特茅斯会议在哪一年举行？",
        opts: [
            { en: "1950", zh: "1950年", ok: false },
            { en: "1956", zh: "1956年", ok: true },
            { en: "1997", zh: "1997年", ok: false },
            { en: "2022", zh: "2022年", ok: false }
        ]
    },
    {
        q_en: "Which AI defeated Go champion Lee Sedol in 2016?",
        q_zh: "2016年击败围棋冠军李世石的AI是？",
        opts: [
            { en: "Deep Blue", zh: "深蓝", ok: false },
            { en: "AlphaGo", zh: "AlphaGo", ok: true },
            { en: "ChatGPT", zh: "ChatGPT", ok: false },
            { en: "Watson", zh: "Watson", ok: false }
        ]
    },
    {
        q_en: "What does 'NLP' stand for in AI?",
        q_zh: "AI中的'NLP'代表什么？",
        opts: [
            { en: "Natural Language Processing", zh: "自然语言处理", ok: true },
            { en: "Neural Learning Process", zh: "神经学习过程", ok: false },
            { en: "Network Logic Protocol", zh: "网络逻辑协议", ok: false },
            { en: "New Learning Program", zh: "新学习程序", ok: false }
        ]
    },
    {
        q_en: "Which of the following is a risk of AI?",
        q_zh: "以下哪项是人工智能的风险？",
        opts: [
            { en: "Improves efficiency", zh: "提高工作效率", ok: false },
            { en: "Automates tasks", zh: "自动化任务", ok: false },
            { en: "Data privacy concerns", zh: "数据隐私问题", ok: true },
            { en: "Supports research", zh: "促进科学研究", ok: false }
        ]
    },
    {
        q_en: "What is Machine Learning?",
        q_zh: "什么是机器学习？",
        opts: [
            { en: "Computers learn patterns from data", zh: "计算机从数据中学习规律", ok: true },
            { en: "Computers only follow fixed rules", zh: "计算机只遵循固定规则", ok: false },
            { en: "Computers can feel emotions", zh: "计算机能感受情感", ok: false },
            { en: "Computers replace all humans", zh: "计算机取代所有人类", ok: false }
        ]
    },
    {
        q_en: "Who proposed the Turing Test in 1950?",
        q_zh: "1950年提出图灵测试的是谁？",
        opts: [
            { en: "Alan Turing", zh: "艾伦·图灵", ok: true },
            { en: "John McCarthy", zh: "约翰·麦卡锡", ok: false },
            { en: "Geoffrey Hinton", zh: "杰弗里·辛顿", ok: false },
            { en: "Marvin Minsky", zh: "马文·明斯基", ok: false }
        ]
    },
    {
        q_en: "Deep learning is mainly based on which technology?",
        q_zh: "深度学习主要基于哪项技术？",
        opts: [
            { en: "Neural networks", zh: "神经网络", ok: true },
            { en: "Relational databases", zh: "关系型数据库", ok: false },
            { en: "Operating systems", zh: "操作系统", ok: false },
            { en: "Web browsers", zh: "网页浏览器", ok: false }
        ]
    },
    {
        q_en: "Which learning type uses labeled data?",
        q_zh: "哪种学习方式使用带标签的数据？",
        opts: [
            { en: "Supervised learning", zh: "监督学习", ok: true },
            { en: "Unsupervised learning", zh: "无监督学习", ok: false },
            { en: "Reinforcement learning", zh: "强化学习", ok: false },
            { en: "Transfer learning", zh: "迁移学习", ok: false }
        ]
    },
    {
        q_en: "Which of these is a generative AI example?",
        q_zh: "以下哪项是生成式人工智能的例子？",
        opts: [
            { en: "ChatGPT", zh: "ChatGPT", ok: true },
            { en: "Excel", zh: "Excel", ok: false },
            { en: "Photoshop", zh: "Photoshop", ok: false },
            { en: "Windows", zh: "Windows", ok: false }
        ]
    },
    {
        q_en: "What does 'AGI' stand for?",
        q_zh: "AGI 代表什么？",
        opts: [
            { en: "Artificial General Intelligence", zh: "通用人工智能", ok: true },
            { en: "Automated Graphic Interface", zh: "自动图形界面", ok: false },
            { en: "Advanced Game Intelligence", zh: "高级游戏智能", ok: false },
            { en: "Algorithmic Generated Input", zh: "算法生成输入", ok: false }
        ]
    },
    {
        q_en: "Which computer defeated the world chess champion in 1997?",
        q_zh: "1997年击败国际象棋世界冠军的计算机是？",
        opts: [
            { en: "Deep Blue", zh: "深蓝", ok: true },
            { en: "AlphaGo", zh: "AlphaGo", ok: false },
            { en: "Watson", zh: "Watson", ok: false },
            { en: "ENIAC", zh: "ENIAC", ok: false }
        ]
    },
    {
        q_en: "Reinforcement learning learns mainly through…",
        q_zh: "强化学习主要通过什么来学习？",
        opts: [
            { en: "Rewards and penalties", zh: "奖励与惩罚", ok: true },
            { en: "Labeled datasets", zh: "带标签数据集", ok: false },
            { en: "Manual rules", zh: "人工规则", ok: false },
            { en: "Random guesses", zh: "随机猜测", ok: false }
        ]
    },
    {
        q_en: "Computer Vision helps computers…",
        q_zh: "计算机视觉帮助计算机做什么？",
        opts: [
            { en: "Analyze images and videos", zh: "分析图片和视频", ok: true },
            { en: "Store large databases", zh: "存储大型数据库", ok: false },
            { en: "Print documents", zh: "打印文档", ok: false },
            { en: "Manage networks", zh: "管理网络", ok: false }
        ]
    },
    {
        q_en: "Which product brought generative AI to wide public attention in 2022?",
        q_zh: "2022年让生成式人工智能广受关注的产品是？",
        opts: [
            { en: "ChatGPT", zh: "ChatGPT", ok: true },
            { en: "Siri", zh: "Siri", ok: false },
            { en: "Alexa", zh: "Alexa", ok: false },
            { en: "Cortana", zh: "Cortana", ok: false }
        ]
    },
    {
        q_en: "In which year was the Transformer architecture introduced?",
        q_zh: "Transformer 架构在哪一年提出？",
        opts: [
            { en: "2017", zh: "2017年", ok: true },
            { en: "2007", zh: "2007年", ok: false },
            { en: "2012", zh: "2012年", ok: false },
            { en: "2020", zh: "2020年", ok: false }
        ]
    }
];

let idx = 0;
const answers = {};
let timer = null;

const qText = document.getElementById("q-text");
const qAnswers = document.getElementById("q-answers");
const qResult = document.getElementById("q-result");
const qProgress = document.getElementById("q-progress");
const qScore = document.getElementById("q-score");
const qRestart = document.getElementById("q-restart");
const qReview = document.getElementById("q-review");
const qFill = document.getElementById("q-progress-fill");

const BEST_KEY = "aiQuizBest";

function getLang() {
    return document.documentElement.lang === "zh-CN" ? "zh" : "en";
}

function currentScore() {
    let s = 0;
    for (const k in answers) {
        if (questions[k].opts[answers[k]].ok) s++;
    }
    return s;
}

function updateBest(score) {
    let best = Number(localStorage.getItem(BEST_KEY) || 0);
    if (score > best) {
        best = score;
        localStorage.setItem(BEST_KEY, best);
    }
    return best;
}

function drawQuestion() {
    clearTimeout(timer);
    if (!qText) return;

    const L = getLang();
    const total = questions.length;

    qResult.textContent = "";
    qResult.className = "feedback";
    qAnswers.innerHTML = "";
    qReview.innerHTML = "";
    qRestart.style.display = "none";

    if (idx >= total) {
        showSummary(L);
        return;
    }

    const q = questions[idx];

    qProgress.textContent = L === "zh"
        ? `第 ${idx + 1} / ${total} 题`
        : `Question ${idx + 1} of ${total}`;

    qFill.style.width = (idx / total * 100) + "%";
    qText.textContent = L === "zh" ? q.q_zh : q.q_en;
    qScore.textContent = L === "zh"
        ? `当前得分：${currentScore()} / ${total}`
        : `Score: ${currentScore()} / ${total}`;

    const selected = answers[idx];

    q.opts.forEach((opt, i) => {
        const btn = document.createElement("button");
        btn.textContent = L === "zh" ? opt.zh : opt.en;

        if (selected !== undefined) {
            btn.disabled = true;
            if (opt.ok) btn.classList.add("correct");
            else if (i === selected) btn.classList.add("wrong");
        } else {
            btn.addEventListener("click", () => pickAnswer(i));
        }
        qAnswers.appendChild(btn);
    });

    if (selected !== undefined) {
        const isCorrect = q.opts[selected].ok;
        qResult.textContent = isCorrect
            ? (L === "zh" ? "✓ 回答正确！" : "✓ Correct!")
            : (L === "zh" ? "✗ 回答错误！" : "✗ Incorrect!");
        qResult.className = isCorrect ? "feedback ok" : "feedback bad";
    }
}

function pickAnswer(i) {
    if (answers[idx] !== undefined) return;
    answers[idx] = i;
    drawQuestion();

    timer = setTimeout(() => {
        idx++;
        drawQuestion();
    }, 1200);
}

function showSummary(L) {
    const total = questions.length;
    const score = currentScore();
    const pct = Math.round(score / total * 100);
    const best = updateBest(score);

    qFill.style.width = "100%";
    qProgress.textContent = "";
    qText.textContent = L === "zh" ? "测验完成！" : "Quiz Complete!";
    qScore.textContent = L === "zh"
        ? `得分：${score} / ${total}（${pct}%） · 最高分：${best} / ${total}`
        : `Score: ${score} / ${total} (${pct}%) · Best: ${best} / ${total}`;
    qRestart.style.display = "inline-block";

    const wrongIdx = Object.keys(answers)
        .map(Number)
        .filter(k => !questions[k].opts[answers[k]].ok)
        .sort((a, b) => a - b);

    if (wrongIdx.length === 0) {
        const p = document.createElement("p");
        p.className = "feedback ok";
        p.textContent = L === "zh" ? "全部答对，太棒了！" : "Perfect! All answers are correct!";
        qReview.appendChild(p);
        return;
    }

    const h = document.createElement("h4");
    h.textContent = L === "zh" ? "错题回顾" : "Review Your Mistakes";
    qReview.appendChild(h);

    wrongIdx.forEach(k => {
        const item = document.createElement("div");
        item.className = "review-item";

        const qp = document.createElement("p");
        qp.className = "review-q";
        qp.textContent = L === "zh" ? questions[k].q_zh : questions[k].q_en;

        const ap = document.createElement("p");
        ap.className = "review-a";
        const correct = questions[k].opts.find(o => o.ok);
        const chosen = questions[k].opts[answers[k]];
        ap.textContent = L === "zh"
            ? `你的答案：${chosen.zh} · 正确答案：${correct.zh}`
            : `Your answer: ${chosen.en} · Correct: ${correct.en}`;

        item.appendChild(qp);
        item.appendChild(ap);
        qReview.appendChild(item);
    });
}

qRestart.addEventListener("click", () => {
    clearTimeout(timer);
    idx = 0;
    for (const k in answers) delete answers[k];
    drawQuestion();
});

document.addEventListener("langchange", drawQuestion);

drawQuestion();