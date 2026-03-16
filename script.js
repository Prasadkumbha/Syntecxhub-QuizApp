const quizData = [

{
    question: "Which language runs in the browser?",
    a: "Java",
    b: "C",
    c: "JavaScript",
    d: "Python",
    correct: "c"
},

{
    question: "Which Company Developed JavaScript?",
    a: "Google",
    b: "Microsoft",
    c: "Netscape",
    d: "IBM",
    correct: "c"
},

{
    question: "Which Company created Java?",
    a: "Sun Microsystems",
    b: "Facebook",
    c: "Oracle",
    d: "Google",
    correct: "a"
},

{
    question: "What does HTML stand for?",
    a: "Hypertext Markup Language",
    b: "Hyperloop Machine Language",
    c: "Helicopters Terminals Motorboats Lamborghinis",
    d: "Home Tool Markup Language",
    correct: "a"
},

{
    question: "What does CSS stand for?",
    a: "Central Style Sheets",
    b: "Cascading Style Sheets",
    c: "Cascading Simple Sheets",
    d: "Cars SUVs Sailboats",
    correct: "b"
},

{
    question: "What are some commonly used Spring Boot annotations?",
    a: "@SpringBootApplication, @Value, @RestController, @Autowired",
    b: "@XML Configuration, @DevTools, application.properties",
    c: "@RequestMapping, @Service, @Repository",
    d: "All the Above",
    correct: "a"
},

{
    question: "Is Java 100% Object-Oriented Programming language?",
    a: "Yes",
    b: "No",
    c: "Both",
    d: "It is a data type",
    correct: "b"
}

];

let currentQuiz = 0;
let score = 0;

const questionEl = document.getElementById("question");
const a_text = document.getElementById("a_text");
const b_text = document.getElementById("b_text");
const c_text = document.getElementById("c_text");
const d_text = document.getElementById("d_text");

const nextBtn = document.getElementById("nextBtn");
const submitBtn = document.getElementById("submitBtn");

loadQuiz();

function loadQuiz(){

    deselectAnswers();

    const currentData = quizData[currentQuiz];

    questionEl.innerText = currentData.question;

    a_text.innerText = currentData.a;
    b_text.innerText = currentData.b;
    c_text.innerText = currentData.c;
    d_text.innerText = currentData.d;

    if(currentQuiz === quizData.length - 1){
        nextBtn.style.display = "none";
        submitBtn.style.display = "inline-block";
    }
}

function getSelected(){

    const answers = document.querySelectorAll("input[name='answer']");
    let answer = undefined;

    answers.forEach(a => {
        if(a.checked){
            answer = a.value;
        }
    });

    return answer;
}

function deselectAnswers(){

    document.querySelectorAll("input[name='answer']").forEach(a => {
        a.checked = false;
    });
}

nextBtn.addEventListener("click", () => {

    const answer = getSelected();

    if(answer){

        if(answer === quizData[currentQuiz].correct){
            score++;
        }

        currentQuiz++;
        loadQuiz();
    }

});

submitBtn.addEventListener("click", () => {

    const answer = getSelected();

    if(answer === quizData[currentQuiz].correct){
        score++;
    }

    document.getElementById("quiz").style.display = "none";
    document.getElementById("result").classList.remove("hidden");

    document.getElementById("score").innerText =
    `You scored ${score} out of ${quizData.length}`;
});

function restartQuiz(){
    location.reload();
}