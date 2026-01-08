let rock ='rock ',paper = 'paper',scissors= 'scissors';
let humanScore =0,computerScore=0;
const humanChoice='';
const computerChoice='';

let playBtn = document.querySelector('button');
let score = document.querySelector('#score');
let result = document.querySelector('#result')
// let paperBtn = document.querySelector('');
// let scissorsBtn = document.querySelector('');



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

function getHumanChoice(){
   document.addEventListener('click', (event) => {
    let target = event.target;
    switch (target.id) {
        case 'rock':
            humanChoice='rock';
            break;
        case 'paper':
            humanChoice='paper';
            break;
        case 'scissors':
            humanChoice='scissors';
            break;
        default:
            humanChoice='';
            break;
    }
});
return humanChoice;
}

function playRound(humanChoice, computerChoice){
     humanChoice= getHumanChoice();
     computerChoice=getComputerChoice();
     
    switch (true) {
        case (humanChoice === 'paper' && computerChoice === 'scissors'):
            {  
                computerScore++;
                return score.textContent=`You Lose ! paper gets cut by scissors your score : ${humanScore} , C: ${computerScore}`;
            }
        case (humanChoice === 'scissors' && computerChoice === 'rock'):
            {
                computerScore++;
                return score.textContent=`You Lose ! scissors gets rocked by rock your score : ${humanScore} , C: ${computerScore}`;
            }
        case (humanChoice === 'rock' && computerChoice=== 'paper'):
            {
                computerScore++;
                return score.textContent=`You Lose ! rock gets eaten by paper your score : ${humanScore} , C: ${computerScore}`;
            }
        case (humanChoice === computerChoice):{
                 return score.textContent=`Tie your score : ${humanScore} , C: ${computerScore}`;
            } 
            default:{
            humanScore++;
            return score.textContent= `You win ! ${humanChoice} beats ${computerChoice}`;
    }
}
}

// function playGame(){
//     for (let i = 0; i < 5; i++) {
//      playRound(humanChoice, computerChoice);
//      console.log(`human score is ${humanScore} and computer score is ${computerScore}`);
//     }
// }
// console.log(playGame());