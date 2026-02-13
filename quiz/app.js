import { ref, set } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-database.js";

function saveScore(score){
   const id = new Date(); // unique id

   set(ref(db, 'scores/' + id), {
       score: score
   });
}




var questions = [
  {
     question: "1) Which of the following is used to declare a variable in JavaScript?",
        option1: "a) int",
        option2: "b) declare",
        option3: "c) var",
        option4: "d) string",
        correctAnswer: "c) var"
    
  },

    {
        question: "2) What does HTML stand for?",
        option1: "a) Hyperlinks and Text Markup Language",
        option2: "b) Home Tool Markup Language",
        option3: "c) HyperText Markup Language",
        option4: "d) Hyper Tool Multi Language",
        correctAnswer: "c) HyperText Markup Language"
    },
     {
        question: "3) Which language is used for styling web pages?",
        option1: "a) HTML",
        option2: "b) JavaScript",
        option3: "c) CSS",
        option4: "d) PHP",
        correctAnswer:"c) CSS"
    },
    {
        question: "4) Which tag is used to create a hyperlink in HTML?",
        option1: "a) &lt;link&gt",
        option2: "b) &lt;a&gt;",
        option3: "c) &lt;href>",
        option4: "d) &lt;url>",
        correctAnswer: "b) &lt;a&gt;"
    },
    {
        question: "5) Which keyword is used to declare a variable in JavaScript?",
        option1: "a) var",
        option2: "b) int",
        option3: "c) string",
        option4: "d) value",
        correctAnswer: "a) var"
    },
     {
        question: "6) Which symbol is used for single-line comments in JavaScript?",
        option1: "a) !-- --",
        option2: "b) //",
        option3: "c) /* */",
        option4: "d) #",
        correctAnswer:"b) //"
    },
   
     {
        question: "7)What is the correct way to write a JavaScript array?",
        option1: "a) var colors = ['red', 'green', 'blue']",
        option2: "b) var colors = 'red', 'green', 'blue'",
        option3: "c) var colors = {red, green, blue}",
        option4: "d) var colors = (red, green, blue)",
        correctAnswer: "a) var colors = ['red', 'green', 'blue']"
    },
     {
        question: "8) What is the file extension of JavaScript?",
        option1: "a) .html",
        option2: "b) .css",
        option3: "c) .js",
        option4: "d) .java",
        correctAnswer: "c) .js"
    },
    {
        question: "9) Which CSS property changes text color?",
        option1: "a) font-color",
        option2: "b) text-color",
        option3: "c) color",
        option4: "d) background-color",
       correctAnswer: "c) color"
    },
     {
        question: "10) Which one is a web browser?",
        option1: "a) Google",
        option2: "b) Chrome",
        option3: "c) HTML",
        option4: "d) JavaScript",
       correctAnswer: "b) Chrome"
    }

 
];


let question = document.getElementById("question");
let answerButtons = document.getElementById("answer-buttons");
let option1 = document.getElementById("option1")
let option2 = document.getElementById("option2")
let option3 = document.getElementById("option3")
let option4 = document.getElementById("option4")
let nextbtn = document.getElementById("nextbtn");


let score = 0;
let currentQuestionIndex = 0;
let index = 0;


function showQuestion(){
    let currentQuestion = questions[currentQuestionIndex];

  question.innerHTML = currentQuestion.question;
  question.className= "q"
  option1.innerHTML = currentQuestion.option1;
  option2.innerHTML = currentQuestion.option2;
  option3.innerHTML = currentQuestion.option3;
  option4.innerHTML = currentQuestion.option4;


 option1.disabled = false;
option2.disabled = false;
option3.disabled = false;
option4.disabled = false;

    option1.style.background = "";
    option2.style.background = "";
    option3.style.background = "";
    option4.style.background = "";

   nextbtn.style.display = "none";
}


function checkAnswer(btn){
    if(btn.innerHTML === questions[currentQuestionIndex].correctAnswer){
     score++;
      btn.style.background = "green";
 }else {
      btn.style.background = "red";
  }
  nextbtn.style.display = "inline-block";

  option1.disabled = true;
    option2.disabled = true;
    option3.disabled = true;
    option4.disabled = true;
}


function nextQuestion(){
currentQuestionIndex++;

if(currentQuestionIndex<questions.length){
showQuestion();
}else{
    alert("Quiz Is Finished")
question.innerHTML="Your Score is " +score;
question.className = "scoree"
// database
saveScore(score);


      option1.style.display = "none";
        option2.style.display = "none";
        option3.style.display = "none";
        option4.style.display = "none";
        nextbtn.style.display = "none"; 
  }
}


showQuestion();


window.checkAnswer = checkAnswer;
window.nextQuestion = nextQuestion;
























