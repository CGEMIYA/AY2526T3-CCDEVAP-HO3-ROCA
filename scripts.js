let num1, num2, operator, correctAnswer;
let score=0;

const operators=["+","-","*"];


const question = document.getElementById('question');
const answerInput = document.getElementById('answer');
const scoreUser = document.getElementById('score');
const messageDiv = document.getElementById('message');
const divQuestions = document.getElementById('div-questions');
const divSuccess = document.getElementById('div-success');

function generateQuestion() {
    num1 = Math.floor(Math.random() * 11); // 0-10
    num2 = Math.floor(Math.random() * 11); // 0-10
    operator = operators[Math.floor(Math.random() * operators.length)];

    // Display the question
    question.innerText = `${num1} ${operator} ${num2}`;

    // Calculate correct answer
    if (operator === "+") correctAnswer = num1 + num2;
    else if (operator === "-") correctAnswer = num1 - num2;
    else if (operator === "*") correctAnswer = num1 * num2;
}

function checkAnswer(){
    const answer=Number(answerInput.value);


    if(answer===correctAnswer){
        score++
        messageDiv.innerText="Correct";
        messageDiv.style.color="green";
        scoreUser.innerText=score;
    } else {
        messageDiv.innerText="Wrong";
        messageDiv.style.color="red";
    }

    answerInput.value="";

    if(score>=5){
        divQuestions.style.display='none';
        divSuccess.style.display='block';
    } else{
        generateQuestion();
    }

}

function playAgain(){
    score=0;
    scoreUser.innerText=score;
    messageDiv.innerText="";
    divQuestions.style.display='block';
    divSuccess.style.display='none';
    generateQuestion();
}

generateQuestion();