let rock ='rock',paper = 'paper',scissors= 'scissors';
let humanScore =0,computerScore=0;
let humanChoice='';
let computerChoice='';

let container = document.querySelector('#container');
let score = document.querySelector('#score');
let result = document.querySelector('#result');

function getComputerChoice(){
    let rand = Math.random();
    switch (true) {
        case (rand < 0.33):
            return paper;
        case (rand < 0.66):
            return rock;
        default:
        return scissors;
    }
}
  container.addEventListener('click', (event) => {
    let target = event.target;
    if (target.tagName !== 'BUTTON') return;
    switch (target.id) {
        case 'rock':
            humanChoice='rock';
            console.log(humanChoice);
            playRound(humanChoice,getComputerChoice());
            break;
        case 'paper':
            humanChoice='paper';
            playRound(humanChoice,getComputerChoice());
            break;
        case 'scissors':
            humanChoice='scissors';
            playRound(humanChoice,getComputerChoice());
            break;
        default:
            humanChoice='';
            playRound(humanChoice,getComputerChoice());
            break;
    }
});

function playRound(humanChoice, computerChoice){
    if(humanScore === 5 || computerScore=== 5) return;
    switch (true) {
        case (humanChoice === 'paper' && computerChoice === 'scissors'):
            {  
                computerScore++;
                score.textContent=`You Lose ! paper gets cut by scissors --- your score : ${humanScore} , C: ${computerScore}`;
            }
            break;
        case (humanChoice === 'scissors' && computerChoice === 'rock'):
            {
                computerScore++;
                score.textContent=`You Lose ! scissors gets rocked by rock --- your score : ${humanScore} , C: ${computerScore}`;
            }
            break;
        case (humanChoice === 'rock' && computerChoice=== 'paper'):
            {
                computerScore++;
              score.textContent=`You Lose ! rock gets eaten by paper --- your score : ${humanScore} , C: ${computerScore}`;
            }
            break;
        case (humanChoice === computerChoice):{
                 score.textContent=`Tie your score : ${humanScore} , C: ${computerScore}`;
            } 
            break;
            default:{
            humanScore++;
         score.textContent= `You win ! ${humanChoice} beats ${computerChoice} --- your score : ${humanScore} , C: ${computerScore}`;
         if(gameEnds(humanScore,computerScore)) gameEnds();
    }
    break;
}
}
function gameEnds(humanScore,computerScore){
    if(humanScore === 5 || computerScore === 5){
        result.textContent=`Game Ends! results = Human: ${humanScore} --- C: ${computerScore}`;
        return true;
    }
    else return false;
}
