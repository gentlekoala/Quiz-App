const questions = [
    {
        question: "Which planet is known as the Red Planet?",
        options: ["Earth", "Mars", "Jupiter", "Venus"],
        answer: "Mars"
    },
    {
        question: "Who wrote the national anthem of India?",
        options: ["Rabindranath Tagore", "Bankim Chandra", "Sarojini Naidu", "Mahatma Gandhi"],
        answer: "Rabindranath Tagore"
    },
    {
        question: "Which is the largest ocean on Earth?",
        options: ["Atlantic", "Indian", "Pacific", "Arctic"],
        answer: "Pacific"
    },
    {
        question: "Who is known as the father of computers?",
        options: ["Charles Babbage", "Bill Gates", "Alan Turing", "Steve Jobs"],
        answer: "Charles Babbage"
    },
    {
        question: "What is the capital of Australia?",
        options: ["Sydney", "Melbourne", "Canberra", "Perth"],
        answer: "Canberra"
    }
];

let index = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const resultBox = document.getElementById("result-box");
const quizBox = document.getElementById("quiz-box");
const scoreEl = document.getElementById("score");
const answerList = document.getElementById("answerList");

function loadQuestion() {
    let q = questions[index];
    questionEl.textContent = q.question;

    optionsEl.innerHTML = "";
    q.options.forEach(opt => {
        let div = document.createElement("div");
        div.className = "option";
        div.textContent = opt;
        div.onclick = () => selectAnswer(opt);
        optionsEl.appendChild(div);
    });
}

function selectAnswer(selected) {
    if (selected === questions[index].answer) {
        score++;
    }
    index++;

    if (index < questions.length) {
        loadQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    quizBox.classList.add("hidden");
    resultBox.classList.remove("hidden");

    scoreEl.textContent = score;

    questions.forEach(q => {
        let li = document.createElement("li");
        li.textContent = q.question + " → " + q.answer;
        answerList.appendChild(li);
    });
}

nextBtn.onclick = () => {
    alert("Please select an answer!");
};

loadQuestion();
