let options = ["rock", "paper", "scissors"];

function playGame(userChoise) {
  let computerIndex = Math.floor(Math.random() * 3);
  let computerChoise = options[computerIndex];

  document.getElementById("user").innerText = "Your choice : " + userChoise;
  document.getElementById("computer").innerText = "Computer choice : " + computerChoise;

  if (
    (userChoise == "rock" && computerChoise == "scissors") ||
    (userChoise == "paper" && computerChoise == "rock") ||
    (userChoise == "scissors" && computerChoise == "paper")
  ) {
    document.getElementById("result").innerText = "You won 😊";
  } 
  else if (
    (userChoise == "rock" && computerChoise == "paper") ||
    (userChoise == "paper" && computerChoise == "scissors") ||
    (userChoise == "scissors" && computerChoise == "rock")
  ) {
    document.getElementById("result").innerText = "You lost 😢";
  } 
  else {
    document.getElementById("result").innerText = "Draw 😐";
  }
}