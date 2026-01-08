let rock ='rock ',paper = 'paper',scissors= 'scissors';
let humanScore =0,computerScore=0;
const humanChoice='';
const computerChoice='';

let rockBtn = document.querySelector('rock');
let paperBtn = document.querySelector('paper');
let scissorsBtn = document.querySelector('scissors');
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
    let choice = prompt("what's your choice","");
    
    return choice.toLowerCase();
}



function playRound(humanChoice, computerChoice){
     humanChoice= getHumanChoice();
     computerChoice=getComputerChoice();
     
    switch (true) {
        case (humanChoice === 'paper' && computerChoice === 'scissors'):
            {  
                computerScore++;
                return console.log("You Lose ! paper gets cut by scissors");
            }
        case (humanChoice === 'scissors' && computerChoice === 'rock'):
            {
                computerScore++;
                return console.log("You Lose ! scissors gets rocked by rock");
            }
        case (humanChoice === 'rock' && computerChoice=== 'paper'):
            {
                computerScore++;
                return console.log("You Lose ! rock gets eaten by paper");
            }
        case (humanChoice === computerChoice):{
                         return console.log("Tie");
            } 
            default:{
            humanScore++;
            return console.log(`You win ! ${humanChoice} beats ${computerChoice}`);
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