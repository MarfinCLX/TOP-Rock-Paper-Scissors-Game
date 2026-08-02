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

let humanScore = 0;
let computerScore = 0;

function playGame() { 

let rounds = 0;

function playRound(humanChoice, computerChoice) {

    const result = document.querySelector('#result');

    if ((humanChoice === "Rock" && computerChoice === "Scissors") || (humanChoice === "Paper" && computerChoice === "Rock") ||
     (humanChoice === "Scissors" && computerChoice === "Paper")) {
        humanScore++;
        rounds++;
        result.innerHTML = `
            You win!
            Your choice: ${humanChoice}.
            Computer choice: ${computerChoice}.
            Human Score: ${humanScore}.
            Computer Score: ${computerScore}.
            Rounds played: ${rounds}.
            `;
     } else if ((humanChoice === "Scissors" && computerChoice === "Rock") || (humanChoice === "Rock" && computerChoice === "Paper") ||
     (humanChoice === "Paper" && computerChoice === "Scissors")) {
        computerScore++;
        rounds++;
        result.innerHTML = `
            You lost!
            Your choice: ${humanChoice}.
            Computer choice: ${computerChoice}.
            Human Score: ${humanScore}.
            Computer Score: ${computerScore}.
            Rounds played: ${rounds}.
            `;
     } else if ((humanChoice === "Scissors" && computerChoice === "Scissors") || (humanChoice === "Rock" && computerChoice === "Rock") || 
     (humanChoice === "Paper" && computerChoice === "Paper")) {
        rounds++,
        result.innerHTML = `
            It's a draw!
            Your choice: ${humanChoice}.
            Computer choice: ${computerChoice}.
            Human Score: ${humanScore}.
            Computer Score: ${computerScore}.
            Rounds played: ${rounds}.
            `;
             };

             const finalResult = document.querySelector('#final-result')

             if (humanScore === 5) {
            finalResult.innerHTML = `
            <br>
            Congratulations! You won the game! 
            Your choice: ${humanChoice}.
            Computer choice: ${computerChoice}.
            Human final Score: ${humanScore}.
            Computer final Score: ${computerScore}.
            Rounds played: ${rounds}.
            <br>
            `;
            return;
        } else if (computerScore === 5) {
            finalResult.innerHTML = ` 
            <br>
            You lost the game! Reload the page and try again.
            Your choice: ${humanChoice}.
            Computer choice: ${computerChoice}.
            Human final Score: ${humanScore}.
            Computer final Score: ${computerScore}.
            Rounds played: ${rounds}.
            <br>
            `;
            return;
        }
    };

        function getComputerSelection () {
        return getComputerChoice();
        };
        const rockChoice = document.querySelector('#rock_choice');
        const paperChoice = document.querySelector('#paper_choice');
        const scissorsChoice = document.querySelector('#scissors_choice'); 

        rockChoice.addEventListener("click", () => {
             playRound("Rock", getComputerSelection());
        });
        paperChoice.addEventListener("click", () => {
            playRound("Paper", getComputerSelection());
        });

        scissorsChoice.addEventListener("click", () => { 
            playRound("Scissors", getComputerSelection()); 
        }); 
}; 

playGame();