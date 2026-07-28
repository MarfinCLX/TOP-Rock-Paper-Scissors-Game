console.log("hello world")

function getComputerChoice() {
let choice = Math.floor(Math.random() * 3) + 1;

if (choice === 1) {
    return "Rock";
} else if (choice === 2) {
    return "Scissors";
} else if (choice === 3) {
    return "Paper";
}

};

 /* function getHumanChoice() {
    let choice = prompt("Please, choose one: Rock, Paper or Scissors");
    return choice; 
} */

const rockChoice = document.querySelector('#rock_choice');
const paperChoice = document.querySelector('#paper_choice');
const scissorsChoice = document.querySelector('#scissors_choice'); 


let humanScore = 0;
let computerScore = 0;

function playGame() { 

let rounds = 4;
for (rounds; rounds >= 0; rounds--) {

function playRound(humanChoice, computerChoice) {

    if ((humanChoice === "Rock" && computerChoice === "Scissors") || (humanChoice === "Paper" && computerChoice === "Rock") ||
     (humanChoice === "Scissors" && computerChoice === "Paper")) {
        humanScore++;
        console.log(`
            You win!
            Your choice ${humanChoice}.
            Computer choice ${computerChoice}.
            Human Score: ${humanScore}.
            Computer Score: ${computerScore}.
            Rounds left: ${rounds}.
            `)
     } else if ((humanChoice === "Scissors" && computerChoice === "Rock") || (humanChoice === "Rock" && computerChoice === "Paper") ||
     (humanChoice === "Paper" && computerChoice === "Scissors")) {
        computerScore++;
        console.log(`
            You lost!
            Your choice ${humanChoice}.
            Computer choice ${computerChoice}.
            Human Score: ${humanScore}.
            Computer Score: ${computerScore}.
            Rounds left: ${rounds}.
            `)
     } else if ((humanChoice === "Scissors" && computerChoice === "Scissors") || (humanChoice === "Rock" && computerChoice === "Rock") || 
     (humanChoice === "Paper" && computerChoice === "Paper")) {
        console.log(`
            It's a draw!
            Your choice ${humanChoice}.
            Computer choice ${computerChoice}.
            Human Score: ${humanScore}.
            Computer Score: ${computerScore}.
            Rounds left: ${rounds}.
            `)
             };
        };

     //const buttons = document.querySelectorAll("button");
     const computerSelection = getComputerChoice();

      // buttons.forEach(button => {

        rockChoice.addEventListener("click", () => {
             playRound("Rock", computerSelection);
        });
        paperChoice.addEventListener("click", () => {
            playRound("Paper", computerSelection);
        });

        scissorsChoice.addEventListener("click", () => { 
            playRound("Scissors", computerSelection); 
        });

     //  });
        // const buttons = document.querySelectorAll("button");

      /*  buttons.forEach(button => {
            button.addEventListener("click", playRound(humanSelection, computerSelection));
        });

      if (rounds === 0 && humanScore > computerScore) {
            console.log("Congratulations! You won the game!");
        } else if (rounds === 0 && humanScore < computerScore) {
            console.log("You lost the game! Reload the page and try again.");
        } else if (rounds === 0 && humanScore === computerScore) {
            console.log("It's a tie!");
        }; */
    };
}; 

playGame();