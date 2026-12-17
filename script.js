const cats = {
    orange: {
        name: "Orange Cat",
        emoji: "🐈",
        tagline: "Chaotic sunshine in cat form.",
        description: "You're playful, spontaneous, and full of energy. You bring fun wherever you go, and even ordinary days can turn into little adventures. You might be a bit unpredictable, but that's part of your charm."
    },
    tuxedo: {
        name: "Tuxedo Cat",
        emoji: "🐈‍⬛",
        tagline: "A charming little gentleman.",
        description: "You're expressive, confident, and have a natural way of getting people's attention. You enjoy good company but still appreciate having your own space. A little dramatic? Maybe. Memorable? Definitely."
    },
    white: {
        name: "White Cat",
        emoji: "🤍",
        tagline: "A graceful little dreamer.",
        description: "You're thoughtful, gentle, and imaginative. You notice little things that others might miss, and you often enjoy peaceful moments. You have a quiet way of making things feel a little softer."
    },
    void: {
        name: "Void Cat",
        emoji: "🐈‍⬛",
        tagline: "Mysterious outside, silly inside.",
        description: "You're independent, observant, and sometimes hard to read. You may take a while to open up, but there's a playful and affectionate side that people discover when they get to know you."
    },
    tortie: {
        name: "Tortie Cat",
        emoji: "🧡",
        tagline: "A creative soul with many layers.",
        description: "You're expressive, imaginative, and full of interesting ideas. You don't always follow the usual path, and you like doing things in your own way. Your personality has plenty of different sides."
    },
    calico: {
        name: "Calico Cat",
        emoji: "🐱",
        tagline: "A colorful little personality.",
        description: "You're adaptable, lively, and full of different interests. You can fit into many situations while still keeping your own personality. You bring warmth and variety wherever you go."
    },
    gray: {
        name: "Gray Cat",
        emoji: "🩶",
        tagline: "The quiet little intellectual.",
        description: "You're observant, practical, and thoughtful. You prefer understanding a situation before jumping into it. You may enjoy your own space, but you notice more than people realize."
    },
    cream: {
        name: "Cream Cat",
        emoji: "🐈",
        tagline: "A cozy little sweetheart.",
        description: "You're warm, patient, and considerate. You appreciate familiar comforts and the small things that make a day better. People can count on your gentle and steady presence."
    }
};

const questions = [
    {
        question: "Your friends suddenly invite you somewhere. What's your reaction?",
        answers: [
            { text: "YES! Let's go. I'll figure out the rest later.", type: "orange" },
            { text: "Sounds nice. Who's going, and what's the plan?", type: "tuxedo" },
            { text: "Maybe! I'd like to know the details first.", type: "gray" },
            { text: "I'd rather stay somewhere cozy today.", type: "cream" }
        ]
    },
    {
        question: "You finally get a whole day to yourself. What do you do?",
        answers: [
            { text: "Try something new just because I can.", type: "orange" },
            { text: "Enjoy my hobbies and let my imagination wander.", type: "white" },
            { text: "Catch up on things I've been meaning to do.", type: "gray" },
            { text: "Relax, snack, and enjoy my favorite comforts.", type: "cream" }
        ]
    },
    {
        question: "In a group conversation, you're usually the one who...",
        answers: [
            { text: "Keeps everyone laughing with random comments.", type: "orange" },
            { text: "Naturally keeps the conversation going.", type: "tuxedo" },
            { text: "Listens closely and notices little details.", type: "gray" },
            { text: "Makes sure everyone feels included.", type: "calico" }
        ]
    },
    {
        question: "Someone gives you an unexpected compliment. You...",
        answers: [
            { text: "Get excited and give them one back!", type: "calico" },
            { text: "Say thank you, but secretly think about it all day.", type: "white" },
            { text: "Make a joke to hide how happy I am.", type: "tortie" },
            { text: "Smile and quietly appreciate it.", type: "void" }
        ]
    },
    {
        question: "Which place sounds the most appealing?",
        answers: [
            { text: "A lively place full of things to explore.", type: "orange" },
            { text: "A cute café with interesting people.", type: "tuxedo" },
            { text: "A peaceful garden or quiet library.", type: "white" },
            { text: "A cozy room with soft blankets and snacks.", type: "cream" }
        ]
    },
    {
        question: "When plans don't go the way you expected, you...",
        answers: [
            { text: "Improvise! Something fun might happen anyway.", type: "orange" },
            { text: "Look for another way to make it work.", type: "calico" },
            { text: "Take a moment to think things through.", type: "gray" },
            { text: "Step back and give myself some quiet time.", type: "void" }
        ]
    },
    {
        question: "Which little thing makes you happiest?",
        answers: [
            { text: "A spontaneous adventure with friends.", type: "orange" },
            { text: "A meaningful conversation.", type: "white" },
            { text: "Discovering something interesting.", type: "tortie" },
            { text: "A peaceful day with familiar comforts.", type: "cream" }
        ]
    },
    {
        question: "A friend asks for your help. What do you usually do?",
        answers: [
            { text: "Show up immediately and figure it out together.", type: "calico" },
            { text: "Listen carefully and offer thoughtful advice.", type: "white" },
            { text: "Find a practical solution to the problem.", type: "gray" },
            { text: "Stay by their side and make them feel supported.", type: "cream" }
        ]
    },
    {
        question: "What's your approach to meeting new people?",
        answers: [
            { text: "Start chatting like we've known each other forever.", type: "orange" },
            { text: "Make a good impression and see where it goes.", type: "tuxedo" },
            { text: "Observe first, then open up when I'm comfortable.", type: "void" },
            { text: "Find something we have in common.", type: "calico" }
        ]
    },
    {
        question: "Choose a word that feels most like you.",
        answers: [
            { text: "Playful", type: "orange" },
            { text: "Charming", type: "tuxedo" },
            { text: "Dreamy", type: "white" },
            { text: "Mysterious", type: "void" }
        ]
    },
    {
        question: "If you could learn any new skill, what would you choose?",
        answers: [
            { text: "Something creative, like painting or music.", type: "tortie" },
            { text: "Something adventurous that gets me moving.", type: "orange" },
            { text: "Something useful that challenges my mind.", type: "gray" },
            { text: "Something relaxing that I can enjoy at home.", type: "cream" }
        ]
    },
    {
        question: "How do you usually handle your feelings?",
        answers: [
            { text: "I express them openly when they come.", type: "tortie" },
            { text: "I talk them out with someone I trust.", type: "calico" },
            { text: "I process them privately first.", type: "void" },
            { text: "I take my time and reflect on them.", type: "white" }
        ]
    },
    {
        question: "Your ideal weekend sounds like...",
        answers: [
            { text: "Going somewhere I've never been.", type: "orange" },
            { text: "Meeting friends and making memories.", type: "tuxedo" },
            { text: "Doing my hobbies in peace.", type: "gray" },
            { text: "Staying in and recharging.", type: "cream" }
        ]
    },
    {
        question: "When you have an idea, what happens next?",
        answers: [
            { text: "I get excited and want to try it right away.", type: "orange" },
            { text: "I imagine all the different possibilities.", type: "tortie" },
            { text: "I think about how to make it happen.", type: "gray" },
            { text: "I share it with people and build on it together.", type: "calico" }
        ]
    },
    {
        question: "Which description would your close friends probably choose?",
        answers: [
            { text: "The funny one who makes things interesting.", type: "orange" },
            { text: "The confident one with a little drama.", type: "tuxedo" },
            { text: "The quiet one with a surprising silly side.", type: "void" },
            { text: "The comforting one everyone can talk to.", type: "cream" }
        ]
    }
];

const welcomeScreen = document.getElementById("welcome-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startButton = document.getElementById("start-button");
const restartButton = document.getElementById("restart-button");
const backButton = document.getElementById("back-button");

const questionText = document.getElementById("question-text");
const answerButtons = document.getElementById("answer-buttons");
const questionCounter = document.getElementById("question-counter");
const progressBar = document.getElementById("progress-bar");

const mainCatMeme = document.getElementById("main-cat-meme");
const mainCatName = document.getElementById("main-cat-name");
const mainCatTagline = document.getElementById("main-cat-tagline");
const mainCatDescription = document.getElementById("main-cat-description");
const matchList = document.getElementById("match-list");

let currentQuestion = 0;
let userAnswers = [];

function showScreen(screen) {
    welcomeScreen.classList.add("hidden");
    quizScreen.classList.add("hidden");
    resultScreen.classList.add("hidden");

    screen.classList.remove("hidden");
}

function startQuiz() {
    currentQuestion = 0;
    userAnswers = [];

    showScreen(quizScreen);
    displayQuestion();
}

function displayQuestion() {
    const current = questions[currentQuestion];

    questionText.textContent = current.question;

    questionCounter.textContent =
        `${String(currentQuestion + 1).padStart(2, "0")} / ${questions.length}`;

    progressBar.style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;

    answerButtons.innerHTML = "";

    current.answers.forEach((answer, index) => {
        const button = document.createElement("button");

        button.className = "answer-button";
        button.textContent = `${String.fromCharCode(65 + index)}. ${answer.text}`;

        button.addEventListener("click", () => {
            selectAnswer(answer.type);
        });

        answerButtons.appendChild(button);
    });

    backButton.style.visibility =
        currentQuestion === 0 ? "hidden" : "visible";
}

function selectAnswer(type) {
    userAnswers[currentQuestion] = type;

    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        displayQuestion();
    } else {
        showResults();
    }
}

function goBack() {
    if (currentQuestion > 0) {
        currentQuestion--;
        displayQuestion();
    }
}

function calculateResults() {
    const scores = {};

    Object.keys(cats).forEach(type => {
        scores[type] = 0;
    });

    userAnswers.forEach(type => {
        scores[type]++;
    });

    return Object.keys(scores).sort((a, b) => {
        return scores[b] - scores[a];
    });
}

function showResults() {
    const rankedCats = calculateResults();
    const topCat = rankedCats[0];

    const mainCat = cats[topCat];

    mainCatMeme.src = `${topCat}.gif`;
    mainCatMeme.alt = `${mainCat.name} meme`; 
    mainCatName.textContent = mainCat.name;
    mainCatTagline.textContent = mainCat.tagline;
    mainCatDescription.textContent = mainCat.description;

    matchList.innerHTML = "";

    rankedCats.slice(0, 3).forEach((type, index) => {
        const cat = cats[type];
        const score = userAnswers.filter(answer => answer === type).length;
        const percentage = Math.round((score / questions.length) * 100);

        const item = document.createElement("div");
        item.className = "match-item";

        const emoji = document.createElement("div");
        emoji.className = "match-emoji";
        emoji.textContent = cat.emoji;

        const info = document.createElement("div");
        info.className = "match-info";

        const name = document.createElement("div");
        name.className = "match-name";
        name.textContent = `${index + 1}. ${cat.name}`;

        const tagline = document.createElement("div");
        tagline.className = "match-tagline";
        tagline.textContent = cat.tagline;

        const percent = document.createElement("div");
        percent.className = "match-percent";
        percent.textContent = `${percentage}%`;

        info.appendChild(name);
        info.appendChild(tagline);

        item.appendChild(emoji);
        item.appendChild(info);
        item.appendChild(percent);

        matchList.appendChild(item);
    });

    showScreen(resultScreen);
}

function restartQuiz() {
    currentQuestion = 0;
    userAnswers = [];
    progressBar.style.width = "0%";

    showScreen(welcomeScreen);
}

startButton.addEventListener("click", startQuiz);
backButton.addEventListener("click", goBack);
restartButton.addEventListener("click", restartQuiz);
