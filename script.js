// ТЕМА
document.getElementById("theme-toggle").onclick = () => {
    document.body.classList.toggle("light");
};

// БУРГЕР
document.getElementById("burger").onclick = () => {
    document.getElementById("nav-menu").classList.toggle("active");
};

// СКРОЛЛ
function scrollToSection(id){
    document.getElementById(id).scrollIntoView({behavior:"smooth"});
}

// КАЛЬКУЛЯТОР
function calculate(){
    let cpu = +document.getElementById("cpu").value;
    let gpu = +document.getElementById("gpu").value;
    let ram = +document.getElementById("ram").value;

    let total = cpu + gpu + ram;

    document.getElementById("result").innerHTML =
        "Цена: " + total + " lei";
}

// ВИКТОРИНА
const questions = [
    {
        q: "Что такое CPU?",
        a: ["Видеокарта", "Процессор", "ОЗУ"],
        correct: 1
    },
    {
        q: "Что делает GPU?",
        a: ["Считает", "Графика", "Память"],
        correct: 1
    }
];

let current = 0;
let score = 0;

function loadQuestion(){
    let q = questions[current];
    document.getElementById("question").innerText = q.q;

    let answersHTML = "";
    q.a.forEach((ans, i) => {
        answersHTML += `<button onclick="answer(${i})">${ans}</button>`;
    });

    document.getElementById("answers").innerHTML = answersHTML;
}

function answer(i){
    if(i === questions[current].correct){
        score++;
    }

    current++;

    if(current < questions.length){
        loadQuestion();
    } else {
        document.getElementById("score").innerText =
            "Результат: " + score;
    }
}

loadQuestion();

// МОДАЛЬНОЕ ОКНО
function openModal(src){
    document.getElementById("modal").style.display = "flex";
    document.getElementById("modal-img").src = src;
}

function closeModal(){
    document.getElementById("modal").style.display = "none";
}
// анимация появления
const blocks = document.querySelectorAll(".block");

window.addEventListener("scroll", () => {
    blocks.forEach(block => {
        const pos = block.getBoundingClientRect().top;

        if(pos < window.innerHeight - 100){
            block.classList.add("show");
        }
    });
});