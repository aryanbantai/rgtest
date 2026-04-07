// Mock Data for Frontend-First Approach
const mockData = {
    "Python": {
        topics: ["Loops", "OOP", "Functions", "Data Types", "Exception Handling"],
        questions: [
            { id: "p1", type: "mcq", text: "Which keyword is used for a loop in Python?", options: ["for", "loop", "foreach", "do"], answer: "for" },
            { id: "p2", type: "mcq", text: "What defines a block of code in Python?", options: ["Brackets", "Indentation", "Parentheses", "Quotes"], answer: "Indentation" },
            { id: "p3", type: "coding", text: "Write a function `add(a, b)` that returns the sum of two numbers.", sampleIn: "1\n2", sampleOut: "3" },
            { id: "p4", type: "mcq", text: "What is the output of `print(2 ** 3)`?", options: ["5", "6", "8", "9"], answer: "8" },
            { id: "p5", type: "mcq", text: "Which set is immutable?", options: ["List", "Dictionary", "Tuple", "Set"], answer: "Tuple" },
            { id: "p6", type: "mcq", text: "What built-in function gets the length of a list?", options: ["size()", "length()", "len()", "count()"], answer: "len()" },
            { id: "p7", type: "mcq", text: "How do you create a function in Python?", options: ["create function myFunc():", "def myFunc():", "function myFunc():", "make myFunc():"], answer: "def myFunc():" },
            { id: "p8", type: "coding", text: "Write a function `is_even(n)` that returns True if n is even, else False.", sampleIn: "4", sampleOut: "True" },
            { id: "p9", type: "mcq", text: "Which operator is used for string repetition?", options: ["+", "-", "*", "/"], answer: "*" },
            { id: "p10", type: "mcq", text: "How do you insert an element at a specific index in a list?", options: ["append()", "add()", "insert()", "push()"], answer: "insert()" }
        ]
    },
    "Java": {
        topics: ["Classes", "Inheritance", "Arrays", "Interfaces", "Exceptions"],
        questions: [
            { id: "j1", type: "mcq", text: "Which of these is not a Java keyword?", options: ["class", "interface", "extends", "implement"], answer: "implement" },
            { id: "j2", type: "mcq", text: "What is the size of an int variable in Java?", options: ["8 bit", "16 bit", "32 bit", "64 bit"], answer: "32 bit" },
            { id: "j3", type: "coding", text: "Write a method `public int max(int a, int b)` that returns the larger number.", sampleIn: "4\n9", sampleOut: "9" },
            { id: "j4", type: "mcq", text: "What is the default value of a boolean variable?", options: ["true", "false", "0", "null"], answer: "false" },
            { id: "j5", type: "mcq", text: "Which method is the starting point of a Java application?", options: ["start()", "run()", "main()", "init()"], answer: "main()" },
            { id: "j6", type: "mcq", text: "Which access modifier allows access within the same package?", options: ["private", "public", "protected", "default"], answer: "default" },
            { id: "j7", type: "mcq", text: "What type of inheritance does Java primarily use?", options: ["Single", "Multiple", "Multilevel", "Hierarchical"], answer: "Single" },
            { id: "j8", type: "coding", text: "Write a method `public int square(int n)` returning the square.", sampleIn: "5", sampleOut: "25" },
            { id: "j9", type: "mcq", text: "Which collection allows duplicate elements?", options: ["Set", "Map", "List", "None"], answer: "List" },
            { id: "j10", type: "mcq", text: "What keyword is used to handle exceptions?", options: ["catch", "handle", "throw", "monitor"], answer: "catch" }
        ]
    },
    "WebDev": {
        topics: ["HTML Basics", "CSS Grid", "JS Events", "DOM", "Fetch API"],
        questions: [
            { id: "w1", type: "mcq", text: "What does HTML stand for?", options: ["Hyper Text Markup Language", "Home Tool Markup Language", "Hyperlinks Text Language", "Hyper Tool Markup Language"], answer: "Hyper Text Markup Language" },
            { id: "w2", type: "mcq", text: "Which CSS property is used to change the background color?", options: ["color", "bg-color", "background-color", "bgcolor"], answer: "background-color" },
            { id: "w3", type: "mcq", text: "Which tag is used to create a hyperlink?", options: ["<a>", "<link>", "<href>", "Url"], answer: "<a>" },
            { id: "w4", type: "mcq", text: "How do you select an element with id 'demo' in JS?", options: ["#demo", "getElementById('demo')", "getElement('demo')", "select('#demo')"], answer: "getElementById('demo')" },
            { id: "w5", type: "mcq", text: "What does CSS stand for?", options: ["Cascading Style Sheets", "Computer Style Sheets", "Creative Style Sheets", "Colorful Style Sheets"], answer: "Cascading Style Sheets" },
            { id: "w6", type: "mcq", text: "Inside which HTML element do we put the JavaScript?", options: ["<js>", "<scripting>", "<script>", "<javascript>"], answer: "<script>" },
            { id: "w7", type: "mcq", text: "How do you write 'Hello World' in an alert box?", options: ["alert('Hello World');", "msgBox('Hello World');", "msg('Hello World');", "alertBox('Hello World');"], answer: "alert('Hello World');" },
            { id: "w8", type: "coding", text: "Write a JS function `greeting(name)` that returns 'Hello, name!'", sampleIn: "'John'", sampleOut: "'Hello, John!'" },
            { id: "w9", type: "mcq", text: "Which property is used to align text to center in CSS?", options: ["text-align", "align-items", "justify-content", "center"], answer: "text-align" },
            { id: "w10", type: "mcq", text: "How do you add a comment in CSS?", options: ["// comment", "<!-- comment -->", "/* comment */", "' comment"], answer: "/* comment */" }
        ]
    },
    "DSA": {
        topics: ["Arrays", "Linked Lists", "Trees", "Graphs", "Sorting"],
        questions: [
            { id: "d1", type: "mcq", text: "What is the time complexity of searching in a Binary Search Tree (average case)?", options: ["O(1)", "O(n)", "O(log n)", "O(n log n)"], answer: "O(log n)" },
            { id: "d2", type: "mcq", text: "Which data structure operates on LIFO?", options: ["Queue", "Stack", "Tree", "Graph"], answer: "Stack" },
            { id: "d3", type: "coding", text: "Write code to find the maximum in an array `arr`.", sampleIn: "[1, 3, 2]", sampleOut: "3" },
            { id: "d4", type: "mcq", text: "What sorting algorithm compares adjacent elements and swaps them if they are in wrong order?", options: ["Merge Sort", "Quick Sort", "Bubble Sort", "Insertion Sort"], answer: "Bubble Sort" },
            { id: "d5", type: "mcq", text: "Which of the following uses a FIFO methodology?", options: ["Stack", "Hash Table", "Binary Tree", "Queue"], answer: "Queue" },
            { id: "d6", type: "mcq", text: "What is the worst case time complexity of Quick Sort?", options: ["O(n log n)", "O(n^2)", "O(log n)", "O(n)"], answer: "O(n^2)" },
            { id: "d7", type: "mcq", text: "A graph is a collection of...", options: ["Rows and Columns", "Vertices and Edges", "Nodes and Leaves", "Trees and Forests"], answer: "Vertices and Edges" },
            { id: "d8", type: "mcq", text: "Which traversal strategy visits the left node, the root, and then the right node?", options: ["Preorder", "Postorder", "Inorder", "Level-order"], answer: "Inorder" },
            { id: "d9", type: "mcq", text: "What data structure is typically used to implement recursion?", options: ["Queue", "Stack", "Linked List", "Array"], answer: "Stack" },
            { id: "d10", type: "mcq", text: "Which algorithm finds the shortest path in a weighted graph?", options: ["BFS", "DFS", "Dijkstra's Algorithm", "Kruskal's Algorithm"], answer: "Dijkstra's Algorithm" }
        ]
    },
    "Aptitude": {
        topics: ["Time & Work", "Percentages", "Ratio", "Probability", "Logic"],
        questions: [
            { id: "a1", type: "mcq", text: "If 5 machines make 5 widgets in 5 minutes, how long takes 100 machines to make 100 widgets?", options: ["100 minutes", "5 minutes", "50 minutes", "10 minutes"], answer: "5 minutes" },
            { id: "a2", type: "mcq", text: "What is 20% of 250?", options: ["50", "20", "25", "250"], answer: "50" },
            { id: "a3", type: "mcq", text: "The ratio of boys to girls is 3:2. If there are 15 boys, how many girls are there?", options: ["5", "15", "10", "20"], answer: "10" },
            { id: "a4", type: "mcq", text: "A coin is tossed two times. What is the probability of getting at least one Head?", options: ["1/4", "1/2", "3/4", "1"], answer: "3/4" },
            { id: "a5", type: "mcq", text: "Look at this series: 2, 6, 18, 54, ... What number should come next?", options: ["108", "148", "162", "216"], answer: "162" },
            { id: "a6", type: "mcq", text: "If NO is coded as OP, how is YES coded?", options: ["ZFT", "ZTG", "AFU", "BGT"], answer: "ZFT" },
            { id: "a7", type: "mcq", text: "A train running at 72 km/hr crosses a pole in 10s. What is the length of the train?", options: ["100m", "150m", "200m", "250m"], answer: "200m" },
            { id: "a8", type: "mcq", text: "What is the next prime number after 13?", options: ["15", "17", "19", "14"], answer: "17" },
            { id: "a9", type: "mcq", text: "If a watch shows 3:15, what is the angle between the hour and minute hands?", options: ["0", "7.5", "15", "22.5"], answer: "7.5" },
            { id: "a10", type: "mcq", text: "Find the odd one out: 3, 5, 11, 14, 17, 21", options: ["21", "17", "14", "3"], answer: "14" }
        ]
    }
};

// Global State
let currentState = {
    subject: null,
    topic: null,
    difficulty: null,
    questionCount: null,
    questions: [],
    currentQIndex: 0,
    answers: {}, // { questionId: "selectedOption_or_code" }
    timerInterval: null,
    timeLeft: 0
};

// DOM Elements
const views = {
    auth: document.getElementById('view-auth'),
    home: document.getElementById('view-home'),
    subject: document.getElementById('view-subject'),
    topic: document.getElementById('view-topic'),
    difficulty: document.getElementById('view-difficulty'),
    test: document.getElementById('view-test'),
    result: document.getElementById('view-result'),
    review: document.getElementById('view-review'),
    about: document.getElementById('view-about')
};

// Theme Toggle logic
const themeToggle = document.getElementById('theme-toggle');
if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
    document.body.setAttribute('data-theme', 'light');
    themeToggle.innerText = '😎';
}
themeToggle.addEventListener('click', () => {
    if (document.body.getAttribute('data-theme') === 'light') {
        document.body.removeAttribute('data-theme');
        themeToggle.innerText = '🌙';
    } else {
        document.body.setAttribute('data-theme', 'light');
        themeToggle.innerText = '😎';
    }
});

function switchView(viewName) {
    Object.values(views).forEach(v => v.classList.remove('active-view'));
    views[viewName].classList.add('active-view');
    
    // Update nav links implicitly
    document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
    if (viewName === 'home') {
        const h = document.getElementById('nav-home');
        if (h) h.classList.add('active');
    } else if (viewName === 'about') {
        const a = document.getElementById('nav-about');
        if (a) a.classList.add('active');
    }
}

// 1. Selection State Management
const subjectBtns = document.querySelectorAll('#subject-list .option-btn');
const topicCard = document.getElementById('topic-card');
const topicList = document.getElementById('topic-list');
const startCard = document.getElementById('start-card');
const diffBtns = document.querySelectorAll('.diff-btn');
const qcountBtns = document.querySelectorAll('.qcount-btn');
const btnStartTest = document.getElementById('btn-start-test');

// Step Navigation Events
document.getElementById('btn-start-flow').addEventListener('click', () => switchView('subject'));
document.getElementById('btn-back-home').addEventListener('click', () => switchView('home'));
document.getElementById('btn-back-subject').addEventListener('click', () => switchView('subject'));
document.getElementById('btn-back-topic').addEventListener('click', () => switchView('topic'));

subjectBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        // Reset previous
        subjectBtns.forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');

        currentState.subject = btn.dataset.subject;
        currentState.topic = null;
        currentState.difficulty = null;

        // Populate topics
        if (mockData[currentState.subject]) {
            topicList.innerHTML = '';
            mockData[currentState.subject].topics.forEach(t => {
                const tBtn = document.createElement('button');
                tBtn.className = 'option-btn';
                tBtn.innerText = `📄 ${t}`;
                tBtn.onclick = () => selectTopic(tBtn, t);
                topicList.appendChild(tBtn);
            });
            document.getElementById('selected-subject-display').innerText = currentState.subject;
            
            // Advance view
            setTimeout(() => switchView('topic'), 200);
        } else {
            alert("Topics coming soon for this subject!");
        }
    });
});

function selectTopic(btnElement, topicName) {
    const allTopicBtns = topicList.querySelectorAll('.option-btn');
    allTopicBtns.forEach(b => b.classList.remove('selected'));
    btnElement.classList.add('selected');

    currentState.topic = topicName;
    setTimeout(() => switchView('difficulty'), 200);
}

function checkStartReady() {
    if (currentState.difficulty && currentState.questionCount) {
        btnStartTest.disabled = false;
    } else {
        btnStartTest.disabled = true;
    }
}

diffBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        diffBtns.forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        currentState.difficulty = btn.dataset.level;
        checkStartReady();
    });
});

qcountBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        qcountBtns.forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        currentState.questionCount = parseInt(btn.dataset.count);
        checkStartReady();
    });
});

// 2. Exam Logic
let codeEditorInstance = null;

btnStartTest.addEventListener('click', () => {
    // Load matching questions and replicate based on selected count
    let baseQs = [...mockData[currentState.subject].questions];
    
    // Shuffle the base questions
    for (let i = baseQs.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [baseQs[i], baseQs[j]] = [baseQs[j], baseQs[i]];
    }

    currentState.questions = [];
    for (let i = 0; i < currentState.questionCount; i++) {
        let q = { ...baseQs[i % baseQs.length] };
        q.id = q.id + "-" + i;
        currentState.questions.push(q);
    }
    currentState.currentQIndex = 0;
    currentState.answers = {};

    // Set Timer based on difficulty
    let mins = currentState.difficulty === 'Easy' ? 5 : (currentState.difficulty === 'Medium' ? 10 : 20);
    startTimer(mins * 60);

    // Update Header
    document.getElementById('exam-title').innerText = `${currentState.subject} - ${currentState.topic}`;
    document.getElementById('exam-difficulty').innerText = currentState.difficulty;

    // Initialize CodeMirror if not done
    if (!codeEditorInstance) {
        codeEditorInstance = CodeMirror.fromTextArea(document.getElementById('code-editor'), {
            mode: currentState.subject === 'WebDev' ? 'htmlmixed' : 'python',
            theme: 'dracula',
            lineNumbers: true,
            autoCloseBrackets: true,
            matchBrackets: true,
            indentUnit: 4
        });

        // Save code to answers on change
        codeEditorInstance.on("change", function () {
            let qId = currentState.questions[currentState.currentQIndex].id;
            currentState.answers[qId] = codeEditorInstance.getValue();
        });
    }

    renderQuestionNavigator();
    loadQuestion(0);
    switchView('test');

    // Fix codemirror layout bug when display:none is removed
    setTimeout(() => codeEditorInstance.refresh(), 100);
});

function startTimer(seconds) {
    clearInterval(currentState.timerInterval);
    currentState.timeLeft = seconds;
    const timerDisplay = document.getElementById('countdown-timer');
    const timerContainer = document.querySelector('.timer-container');

    currentState.timerInterval = setInterval(() => {
        currentState.timeLeft--;
        let m = Math.floor(currentState.timeLeft / 60);
        let s = currentState.timeLeft % 60;
        timerDisplay.innerText = `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;

        if (currentState.timeLeft <= 60) {
            timerContainer.classList.add('urgent');
        }

        if (currentState.timeLeft <= 0) {
            clearInterval(currentState.timerInterval);
            submitTest();
        }
    }, 1000);
}

function renderQuestionNavigator() {
    const nav = document.getElementById('q-navigator');
    nav.innerHTML = '';
    currentState.questions.forEach((q, idx) => {
        const bubble = document.createElement('div');
        bubble.className = 'q-bubble';
        bubble.innerText = idx + 1;
        bubble.onclick = () => loadQuestion(idx);
        nav.appendChild(bubble);
    });
}

function updateNavigatorState() {
    const bubbles = document.querySelectorAll('.q-bubble');
    bubbles.forEach((b, idx) => {
        b.classList.remove('active');
        if (idx === currentState.currentQIndex) b.classList.add('active');

        let qId = currentState.questions[idx].id;
        if (currentState.answers[qId]) {
            b.classList.add('answered');
        }
    });
}

function loadQuestion(index) {
    currentState.currentQIndex = index;
    const q = currentState.questions[index];

    document.getElementById('current-q-num').innerText = index + 1;
    document.getElementById('total-q-num').innerText = currentState.questions.length;

    // Controls state
    document.getElementById('btn-prev-q').disabled = index === 0;

    let btnNext = document.getElementById('btn-next-q');
    if (index === currentState.questions.length - 1) {
        btnNext.innerText = 'Submit Test';
        btnNext.classList.replace('btn-primary', 'btn-danger');
    } else {
        btnNext.innerText = 'Next';
        btnNext.classList.replace('btn-danger', 'btn-primary');
    }

    // Show hiding sections
    const secMCQ = document.getElementById('mcq-section');
    const secCoding = document.getElementById('coding-section');

    if (q.type === 'mcq') {
        secMCQ.classList.remove('hidden');
        secCoding.classList.add('hidden');

        document.getElementById('question-text').innerText = q.text;
        const optContainer = document.getElementById('options-container');
        optContainer.innerHTML = '';

        q.options.forEach(opt => {
            const btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.innerText = opt;
            if (currentState.answers[q.id] === opt) {
                btn.classList.add('selected');
            }
            btn.onclick = () => {
                document.querySelectorAll('#options-container .option-btn').forEach(b => b.classList.remove('selected'));
                btn.classList.add('selected');
                currentState.answers[q.id] = opt;
                updateNavigatorState();
            };
            optContainer.appendChild(btn);
        });
    } else if (q.type === 'coding') {
        secMCQ.classList.add('hidden');
        secCoding.classList.remove('hidden');

        document.getElementById('coding-problem-text').innerText = q.text;
        document.getElementById('sample-in').innerText = q.sampleIn || 'None';
        document.getElementById('sample-out').innerText = q.sampleOut || 'None';

        // Restore code if any
        codeEditorInstance.setValue(currentState.answers[q.id] || '');
        // Hack for codemirror redraw
        setTimeout(() => codeEditorInstance.refresh(), 50);
    }

    updateNavigatorState();
}

document.getElementById('btn-next-q').addEventListener('click', () => {
    if (currentState.currentQIndex < currentState.questions.length - 1) {
        loadQuestion(currentState.currentQIndex + 1);
    } else {
        submitTest();
    }
});

document.getElementById('btn-prev-q').addEventListener('click', () => {
    if (currentState.currentQIndex > 0) {
        loadQuestion(currentState.currentQIndex - 1);
    }
});

document.getElementById('btn-submit-test').addEventListener('click', () => {
    if (confirm("Are you sure you want to submit early?")) {
        submitTest();
    }
});

// Run Code Mock
document.getElementById('btn-run-code').addEventListener('click', () => {
    const out = document.getElementById('code-output');
    out.innerText = "Running code in sandbox...\n";
    out.style.color = "var(--text-secondary)";

    setTimeout(() => {
        let code = codeEditorInstance.getValue();
        if (code.includes("def add") || code.includes("function add")) {
            out.innerText += "\n[Success] Output matched expected: 3";
            out.style.color = "var(--success)";
            // Mark as somewhat correctly answered
            currentState.answers[currentState.questions[currentState.currentQIndex].id] = code;
            updateNavigatorState();
        } else {
            out.innerText += "\n[Failed] SyntaxError or incorrect output.";
            out.style.color = "var(--danger)";
        }
    }, 1500);
});

// 3. Results Logic
function submitTest() {
    clearInterval(currentState.timerInterval);
    document.querySelector('.timer-container').classList.remove('urgent');

    let score = 0;
    currentState.questions.forEach(q => {
        if (q.type === 'mcq') {
            if (currentState.answers[q.id] === q.answer) score++;
        } else if (q.type === 'coding') {
            // Very naive check for mock data
            if (currentState.answers[q.id] && currentState.answers[q.id].length > 10) score++;
        }
    });

    let total = currentState.questions.length;
    let percentage = Math.round((score / total) * 100);

    document.getElementById('score-absolute').innerText = `${score}/${total}`;

    // Animate Circular Progress
    const circle = document.getElementById('score-circle');
    const text = document.getElementById('score-percentage');

    circle.classList.remove('pass', 'fail');
    if (percentage >= 50) circle.classList.add('pass');
    else circle.classList.add('fail');

    circle.setAttribute('stroke-dasharray', `${percentage}, 100`);

    // Animate numbers
    let currP = 0;
    let interval = setInterval(() => {
        text.textContent = `${currP}%`;
        if (currP >= percentage) {
            clearInterval(interval);
        } else {
            currP++;
        }
    }, 20);

    switchView('result');
}

document.getElementById('btn-home').addEventListener('click', () => {
    // Reset selection logic natively by reloading view state
    switchView('home');
    subjectBtns.forEach(b => b.classList.remove('selected'));
    diffBtns.forEach(b => b.classList.remove('selected'));
    btnStartTest.disabled = true;
});

// Review Answers Logic
document.getElementById('btn-review').addEventListener('click', () => {
    const reviewList = document.getElementById('review-list');
    reviewList.innerHTML = '';

    currentState.questions.forEach((q, idx) => {
        const userAnswer = currentState.answers[q.id];
        const isCorrect = q.type === 'mcq'
            ? userAnswer === q.answer
            : (userAnswer && userAnswer.length > 10);

        const card = document.createElement('div');
        card.className = 'review-card glass-card';
        card.style.borderLeft = `5px solid ${isCorrect ? 'var(--success)' : (userAnswer ? 'var(--danger)' : 'var(--warning)')}`;
        card.style.position = 'relative';

        // Status badge
        const statusText = isCorrect ? '✅ Correct' : (userAnswer ? '❌ Wrong' : '⚠️ Skipped');
        const statusColor = isCorrect ? 'var(--success)' : (userAnswer ? 'var(--danger)' : 'var(--warning)');

        if (q.type === 'mcq') {
            // Render options with color-coded highlights
            const optionsHTML = q.options.map(opt => {
                let bg = 'var(--bg-secondary)';
                let border = 'var(--glass-border)';
                let icon = '';
                if (opt === q.answer) { bg = 'rgba(16,185,129,0.2)'; border = 'var(--success)'; icon = ' ✔'; }
                if (opt === userAnswer && opt !== q.answer) { bg = 'rgba(239,68,68,0.2)'; border = 'var(--danger)'; icon = ' ✘'; }
                return `<div style="padding:10px 16px; border-radius:10px; border:1px solid ${border}; background:${bg}; font-size:0.95rem; color:var(--text-primary);">${opt}${icon}</div>`;
            }).join('');

            card.innerHTML = `
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
                    <span style="color:var(--accent-primary); font-weight:700; font-size:0.95rem;">Q${idx + 1} &nbsp;·&nbsp; MCQ</span>
                    <span style="color:${statusColor}; font-weight:700; font-size:0.9rem;">${statusText}</span>
                </div>
                <p style="font-size:1.1rem; font-weight:600; margin-bottom:16px; color:var(--text-primary);">${q.text}</p>
                <div style="display:flex; flex-direction:column; gap:10px;">${optionsHTML}</div>
                ${!isCorrect && userAnswer ? `<p style="margin-top:14px; font-size:0.9rem; color:var(--text-secondary);">Your answer: <strong style="color:var(--danger);">${userAnswer}</strong> &nbsp;|&nbsp; Correct: <strong style="color:var(--success);">${q.answer}</strong></p>` : ''}
                ${!userAnswer ? `<p style="margin-top:14px; font-size:0.9rem; color:var(--warning);">You did not answer this question.</p>` : ''}
            `;
        } else {
            // Coding question review
            const codeSnippet = userAnswer
                ? `<pre style="background:#000; color:#0f0; padding:12px; border-radius:8px; font-size:0.85rem; overflow-x:auto; white-space:pre-wrap; word-break:break-all;">${userAnswer.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</pre>`
                : `<p style="color:var(--warning); font-style:italic;">No code submitted.</p>`;

            card.innerHTML = `
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
                    <span style="color:var(--accent-primary); font-weight:700; font-size:0.95rem;">Q${idx + 1} &nbsp;·&nbsp; Coding</span>
                    <span style="color:${statusColor}; font-weight:700; font-size:0.9rem;">${statusText}</span>
                </div>
                <p style="font-size:1.05rem; font-weight:600; margin-bottom:12px; color:var(--text-primary);">${q.text}</p>
                <p style="font-size:0.9rem; color:var(--text-secondary); margin-bottom:8px;">Your submitted code:</p>
                ${codeSnippet}
            `;
        }

        reviewList.appendChild(card);
    });

    switchView('review');
});

document.getElementById('btn-back-results').addEventListener('click', () => {
    switchView('result');
});

// Init Navigation functionality
document.getElementById('nav-home').addEventListener('click', () => switchView('home'));
document.getElementById('nav-about').addEventListener('click', () => switchView('about'));

// Authentication Logic
const API_BASE = 'http://localhost:5000/api';

document.getElementById('show-register').addEventListener('click', (e) => {
    e.preventDefault();
    document.getElementById('login-card').classList.add('hidden');
    document.getElementById('register-card').classList.remove('hidden');
});

document.getElementById('show-login').addEventListener('click', (e) => {
    e.preventDefault();
    document.getElementById('register-card').classList.add('hidden');
    document.getElementById('login-card').classList.remove('hidden');
});

function showError(id, msg) {
    const el = document.getElementById(id);
    el.innerText = msg;
    el.style.display = 'block';
    setTimeout(() => el.style.display = 'none', 3000);
}

function loginSuccess() {
    document.getElementById('main-nav').style.display = 'flex';
    switchView('home');
}

// Ensure database is initialized before taking requests (optional but helpful)
fetch(`${API_BASE}/initialize`, { method: 'POST' }).catch(() => console.log('Init skipped or server off'));

document.getElementById('login-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button');
    btn.innerText = 'Verifying...';
    btn.disabled = true;
    
    try {
        const res = await fetch(`${API_BASE}/login`, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({
                email: document.getElementById('login-email').value,
                password: document.getElementById('login-password').value
            })
        });
        const data = await res.json();
        if(res.ok) {
            sessionStorage.setItem('user', JSON.stringify(data.user));
            loginSuccess();
        } else {
            showError('login-error', data.error || 'Login failed');
        }
    } catch(err) {
        showError('login-error', 'Server error. Is python app.py running?');
    }
    btn.innerText = 'Log In';
    btn.disabled = false;
});

document.getElementById('register-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button');
    btn.innerText = 'Creating...';
    btn.disabled = true;
    
    try {
        const res = await fetch(`${API_BASE}/signup`, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({
                username: document.getElementById('reg-username').value,
                email: document.getElementById('reg-email').value,
                password: document.getElementById('reg-password').value
            })
        });
        const data = await res.json();
        if(res.ok) {
            const el = document.getElementById('register-error');
            el.innerText = 'Account created successfully! Redirecting...';
            el.style.color = 'var(--success)';
            el.style.display = 'block';
            setTimeout(() => {
                el.style.display = 'none';
                el.style.color = 'var(--danger)';
                document.getElementById('register-card').classList.add('hidden');
                document.getElementById('login-card').classList.remove('hidden');
                document.getElementById('login-email').value = document.getElementById('reg-email').value;
                document.getElementById('register-form').reset();
            }, 1500);
        } else {
            showError('register-error', data.error || 'Signup failed');
        }
    } catch(err) {
        showError('register-error', 'Server error. Is python app.py running?');
    }
    btn.innerText = 'Sign Up';
    btn.disabled = false;
});

document.getElementById('nav-logout').addEventListener('click', () => {
    sessionStorage.removeItem('user');
    window.location.reload();
});

// Initial load check
if(!sessionStorage.getItem('user')) {
    switchView('auth');
    document.getElementById('main-nav').style.display = 'none';
} else {
    loginSuccess();
}
