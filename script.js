let rock ='rock ',paper = 'paper',scissors= 'scissors';
let humanScore =0,computerScore=0;

function getComputerChoice(paper,rock,scissors){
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
/*for (let index = 0; index < 10; index++) {
    console.log(getComputerChoice(rock,paper,scissors));    
}
    */
function getHumanChoice(){
    let choice = prompt("what's your choice","");
    return choice;
}
console.log(getHumanChoice());
