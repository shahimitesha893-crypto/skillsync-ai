// Quiz data
const quizData = [
    {
        question: "What type of tasks do you enjoy most?",
        options: [
            { text: "Solving complex problems and writing code", scores: { developer: 3, analyst: 1, designer: 0, manager: 1 } },
            { text: "Analyzing data and finding patterns", scores: { developer: 1, analyst: 3, designer: 0, manager: 1 } },
            { text: "Creating visual designs and user interfaces", scores: { developer: 0, analyst: 0, designer: 3, manager: 1 } },
            { text: "Leading teams and organizing projects", scores: { developer: 1, analyst: 1, designer: 1, manager: 3 } }
        ]
    },
    {
        question: "Which programming language are you most comfortable with?",
        options: [
            { text: "JavaScript, Python, or similar", scores: { developer: 3, analyst: 2, designer: 1, manager: 0 } },
            { text: "SQL, R, or data analysis tools", scores: { developer: 1, analyst: 3, designer: 0, manager: 1 } },
            { text: "None, I prefer design tools", scores: { developer: 0, analyst: 0, designer: 3, manager: 2 } },
            { text: "I don't code, but I understand project management", scores: { developer: 0, analyst: 1, designer: 1, manager: 3 } }
        ]
    },
    {
        question: "How do you prefer to work?",
        options: [
            { text: "Individually on technical challenges", scores: { developer: 3, analyst: 2, designer: 2, manager: 0 } },
            { text: "With data and spreadsheets", scores: { developer: 1, analyst: 3, designer: 0, manager: 1 } },
            { text: "Collaboratively on creative projects", scores: { developer: 1, analyst: 0, designer: 3, manager: 2 } },
            { text: "Coordinating with multiple people", scores: { developer: 1, analyst: 1, designer: 1, manager: 3 } }
        ]
    },
    {
        question: "What motivates you most in a job?",
        options: [
            { text: "Building innovative solutions", scores: { developer: 3, analyst: 1, designer: 2, manager: 1 } },
            { text: "Making data-driven decisions", scores: { developer: 1, analyst: 3, designer: 0, manager: 2 } },
            { text: "Creating beautiful and user-friendly experiences", scores: { developer: 1, analyst: 0, designer: 3, manager: 1 } },
            { text: "Achieving team goals and deadlines", scores: { developer: 1, analyst: 1, designer: 1, manager: 3 } }
        ]
    },
    {
        question: "How comfortable are you with mathematics and statistics?",
        options: [
            { text: "Very comfortable, I enjoy it", scores: { developer: 2, analyst: 3, designer: 0, manager: 1 } },
            { text: "Somewhat comfortable", scores: { developer: 2, analyst: 2, designer: 1, manager: 2 } },
            { text: "Not very comfortable", scores: { developer: 1, analyst: 0, designer: 2, manager: 2 } },
            { text: "I avoid it if possible", scores: { developer: 0, analyst: 0, designer: 3, manager: 1 } }
        ]
    },
    {
        question: "Do you enjoy learning new technologies?",
        options: [
            { text: "Yes, constantly", scores: { developer: 3, analyst: 2, designer: 2, manager: 1 } },
            { text: "Sometimes, when needed", scores: { developer: 2, analyst: 2, designer: 2, manager: 2 } },
            { text: "Rarely, I prefer stable environments", scores: { developer: 0, analyst: 1, designer: 1, manager: 3 } },
            { text: "No, I focus on people and processes", scores: { developer: 0, analyst: 0, designer: 0, manager: 3 } }
        ]
    },
    {
        question: "How important is creativity in your work?",
        options: [
            { text: "Extremely important", scores: { developer: 2, analyst: 0, designer: 3, manager: 1 } },
            { text: "Somewhat important", scores: { developer: 2, analyst: 1, designer: 2, manager: 2 } },
            { text: "Not very important", scores: { developer: 2, analyst: 2, designer: 0, manager: 2 } },
            { text: "Not important at all", scores: { developer: 1, analyst: 3, designer: 0, manager: 1 } }
        ]
    },
    {
        question: "What is your experience level with computers and software?",
        options: [
            { text: "Expert - I can troubleshoot and build systems", scores: { developer: 3, analyst: 2, designer: 1, manager: 1 } },
            { text: "Advanced - I use many tools daily", scores: { developer: 2, analyst: 2, designer: 2, manager: 2 } },
            { text: "Intermediate - I use basic software", scores: { developer: 1, analyst: 1, designer: 2, manager: 2 } },
            { text: "Beginner - I need help with most things", scores: { developer: 0, analyst: 0, designer: 1, manager: 1 } }
        ]
    },
    {
        question: "How do you handle ambiguous situations?",
        options: [
            { text: "I research and find the best technical solution", scores: { developer: 3, analyst: 2, designer: 1, manager: 1 } },
            { text: "I analyze available data to make decisions", scores: { developer: 1, analyst: 3, designer: 0, manager: 2 } },
            { text: "I brainstorm creative approaches", scores: { developer: 1, analyst: 0, designer: 3, manager: 1 } },
            { text: "I consult with others and plan step-by-step", scores: { developer: 1, analyst: 1, designer: 1, manager: 3 } }
        ]
    },
    {
        question: "What type of impact do you want to have?",
        options: [
            { text: "Creating efficient and scalable systems", scores: { developer: 3, analyst: 1, designer: 1, manager: 1 } },
            { text: "Providing insights that drive business decisions", scores: { developer: 1, analyst: 3, designer: 0, manager: 1 } },
            { text: "Improving user experiences and satisfaction", scores: { developer: 1, analyst: 0, designer: 3, manager: 1 } },
            { text: "Leading successful projects and teams", scores: { developer: 1, analyst: 1, designer: 1, manager: 3 } }
        ]
    }
];

// Career data
const careers = {
    developer: {
        name: "Software Developer",
        requiredSkills: ["Programming", "Problem Solving", "Algorithms", "Version Control", "Debugging"],
        roadmap: [
            "Learn basic programming (Python/JavaScript)",
            "Master data structures and algorithms",
            "Build personal projects",
            "Learn frameworks and tools",
            "Contribute to open source",
            "Get professional experience"
        ]
    },
    analyst: {
        name: "Data Analyst",
        requiredSkills: ["Statistics", "SQL", "Data Visualization", "Excel", "Python/R", "Business Intelligence"],
        roadmap: [
            "Learn basic statistics and math",
            "Master Excel and data manipulation",
            "Learn SQL for databases",
            "Study data visualization tools",
            "Practice with real datasets",
            "Learn advanced analytics techniques"
        ]
    },
    designer: {
        name: "UX/UI Designer",
        requiredSkills: ["User Research", "Wireframing", "Prototyping", "Design Tools", "Color Theory", "Typography"],
        roadmap: [
            "Learn design fundamentals",
            "Master design tools (Figma, Adobe XD)",
            "Study user experience principles",
            "Practice wireframing and prototyping",
            "Learn user research methods",
            "Build a design portfolio"
        ]
    },
    manager: {
        name: "Project Manager",
        requiredSkills: ["Leadership", "Communication", "Planning", "Risk Management", "Agile/Scrum", "Budgeting"],
        roadmap: [
            "Develop leadership skills",
            "Learn project management fundamentals",
            "Study Agile and Scrum methodologies",
            "Practice communication and stakeholder management",
            "Learn risk assessment and mitigation",
            "Gain experience managing small projects"
        ]
    }
};

// Global variables
let currentQuestion = 0;
let answers = [];
let scores = { developer: 0, analyst: 0, designer: 0, manager: 0 };

// DOM elements
const landingSection = document.getElementById('landing');
const quizSection = document.getElementById('quiz');
const resultsSection = document.getElementById('results');
const startBtn = document.getElementById('start-btn');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const progress = document.getElementById('progress');
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = document.querySelector('.theme-icon');

// Initialize the app
function init() {
    startBtn.addEventListener('click', startQuiz);
    prevBtn.addEventListener('click', previousQuestion);
    nextBtn.addEventListener('click', nextQuestion);
    themeToggle.addEventListener('click', toggleTheme);
    
    // Load saved theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        updateThemeIcon();
    }
    
    loadQuestion();
}

// Toggle theme
function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    updateThemeIcon();
}

// Update theme icon
function updateThemeIcon() {
    const isDark = document.body.classList.contains('dark-mode');
    themeIcon.textContent = isDark ? '☀️' : '🌙';
}

// Start the quiz
function startQuiz() {
    landingSection.classList.remove('active');
    quizSection.classList.add('active');
}

// Load current question
function loadQuestion() {
    const question = quizData[currentQuestion];
    questionText.textContent = question.question;
    optionsContainer.innerHTML = '';

    question.options.forEach((option, index) => {
        const optionElement = document.createElement('div');
        optionElement.className = 'option';
        optionElement.textContent = option.text;
        optionElement.addEventListener('click', () => selectOption(index));
        optionsContainer.appendChild(optionElement);
    });

    updateUI();
}

// Select an option
function selectOption(index) {
    answers[currentQuestion] = index;
    const options = document.querySelectorAll('.option');
    options.forEach((option, i) => {
        option.classList.toggle('selected', i === index);
    });
}

// Previous question
function previousQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        loadQuestion();
    }
}

// Next question
function nextQuestion() {
    if (answers[currentQuestion] !== undefined) {
        currentQuestion++;
        if (currentQuestion < quizData.length) {
            loadQuestion();
        } else {
            showResults();
        }
    }
}

// Update UI elements
function updateUI() {
    progress.textContent = `${currentQuestion + 1} / ${quizData.length}`;
    prevBtn.disabled = currentQuestion === 0;
    nextBtn.textContent = currentQuestion === quizData.length - 1 ? 'Finish' : 'Next';

    // Highlight selected option if exists
    const options = document.querySelectorAll('.option');
    options.forEach((option, i) => {
        option.classList.toggle('selected', answers[currentQuestion] === i);
    });
}

// Calculate scores and show results
function showResults() {
    // Calculate scores
    answers.forEach((answerIndex, questionIndex) => {
        const question = quizData[questionIndex];
        const selectedOption = question.options[answerIndex];
        Object.keys(selectedOption.scores).forEach(career => {
            scores[career] += selectedOption.scores[career];
        });
    });

    // Sort careers by score
    const sortedCareers = Object.keys(scores).sort((a, b) => scores[b] - scores[a]);

    // Show top 2-3 careers
    const topCareers = sortedCareers.slice(0, 3);

    quizSection.classList.remove('active');
    resultsSection.classList.add('active');

    displayCareerSuggestions(topCareers);
    displaySkillAnalysis(topCareers);
    displayRoadmap(topCareers[0]); // Show roadmap for top career
}

// Display career suggestions
function displayCareerSuggestions(careerKeys) {
    const container = document.getElementById('career-suggestions');
    container.innerHTML = '';

    careerKeys.forEach(careerKey => {
        const career = careers[careerKey];
        const card = document.createElement('div');
        card.className = 'career-card';
        card.innerHTML = `
            <h4>${career.name}</h4>
            <p>Based on your assessment, this career aligns well with your skills and interests.</p>
            <div class="progress-bar">
                <div class="progress-fill" style="width: ${(scores[careerKey] / 30) * 100}%"></div>
            </div>
            <p>Match Score: ${Math.round((scores[careerKey] / 30) * 100)}%</p>
        `;
        container.appendChild(card);
    });
}

// Display skill analysis
function displaySkillAnalysis(careerKeys) {
    const container = document.getElementById('skill-analysis');
    container.innerHTML = '<h3>Skill Gap Analysis</h3>';

    careerKeys.forEach(careerKey => {
        const career = careers[careerKey];
        const careerDiv = document.createElement('div');
        careerDiv.innerHTML = `<h4>${career.name}</h4>`;

        // Infer user skills from answers (simplified)
        const userSkills = inferUserSkills();

        career.requiredSkills.forEach(skill => {
            const skillLower = skill.toLowerCase();
            const hasSkill = userSkills.some(userSkill => 
                skillLower.includes(userSkill) || userSkill.includes(skillLower)
            );
            const skillItem = document.createElement('div');
            skillItem.className = `skill-item ${hasSkill ? 'present' : 'missing'}`;
            skillItem.innerHTML = `
                <span>${skill}</span>
                <span>${hasSkill ? '✓' : '✗'}</span>
            `;
            careerDiv.appendChild(skillItem);
        });

        container.appendChild(careerDiv);
    });
}

// Infer user skills from quiz answers (simplified logic)
function inferUserSkills() {
    const skills = [];
    answers.forEach((answerIndex, questionIndex) => {
        // Question 1: Tasks enjoyed
        if (questionIndex === 0) {
            if (answerIndex === 0) skills.push('problem solving', 'programming');
            if (answerIndex === 1) skills.push('data analysis', 'statistics');
            if (answerIndex === 2) skills.push('design tools', 'creativity');
            if (answerIndex === 3) skills.push('leadership', 'communication');
        }
        // Question 2: Programming comfort
        if (questionIndex === 1) {
            if (answerIndex === 0) skills.push('programming', 'javascript', 'python');
            if (answerIndex === 1) skills.push('sql', 'data analysis');
            if (answerIndex === 2) skills.push('design tools');
            if (answerIndex === 3) skills.push('project management');
        }
        // Question 4: Math comfort
        if (questionIndex === 4) {
            if (answerIndex <= 1) skills.push('statistics', 'mathematics');
        }
        // Question 7: Computer experience
        if (questionIndex === 7) {
            if (answerIndex <= 1) skills.push('debugging', 'version control', 'software tools');
        }
        // Question 8: Handling ambiguity
        if (questionIndex === 8) {
            if (answerIndex === 0) skills.push('research', 'technical problem solving');
            if (answerIndex === 1) skills.push('data analysis', 'decision making');
            if (answerIndex === 2) skills.push('creativity', 'brainstorming');
            if (answerIndex === 3) skills.push('planning', 'communication');
        }
    });
    return [...new Set(skills)]; // Remove duplicates
}

// Display roadmap
function displayRoadmap(careerKey) {
    const container = document.getElementById('roadmap');
    container.innerHTML = '<h3>Career Roadmap</h3>';

    const career = careers[careerKey];
    career.roadmap.forEach((step, index) => {
        const stepDiv = document.createElement('div');
        stepDiv.className = 'roadmap-step';
        stepDiv.innerHTML = `
            <span>${index + 1}</span>
            <h5>${step}</h5>
        `;
        container.appendChild(stepDiv);
    });
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', init);