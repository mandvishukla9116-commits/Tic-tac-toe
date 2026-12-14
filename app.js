 let boxes = document.querySelectorAll(".box");
 let resetBtn = document.querySelector("#reset-btn");
 let newGameBtn = document.querySelector("#new-btn");
 let msgContainer = document.querySelector(".msg-container");
 let msg = document.querySelector("#msg");
 let startBtn = document.querySelector("#start-btn");
 let playerOneSelect = document.querySelector("#player-one-symbol");
 let playerTwoSelect = document.querySelector("#player-two-symbol");
 let choiceError = document.querySelector("#choice-error");
 let turnStatus = document.querySelector("#turn-status");
 let symbolPicker = document.querySelector(".symbol-picker");

 let playerOneSymbol = "X";
 let playerTwoSymbol = "O";
 let currentPlayer = 1;
 let gameStarted = false;

 const winPatterns = [
   [0, 1, 2],
   [0, 3, 6],
   [0, 4, 8],
   [1, 4, 7],
   [2, 5, 8],
   [2, 4, 6],
   [3, 4, 5],
   [6, 7, 8],
 ];

 const disableBoxes = () => {
   for (let box of boxes) {
     box.disabled = true;
   }
 };

 const enableBoxes = () => {
   for (let box of boxes) {
     box.disabled = false;
     box.innerText = "";
   }
 };

 const resetGame = () => {
   currentPlayer = 1;
   msgContainer.classList.add("hide");

   if (gameStarted) {
     enableBoxes();
     turnStatus.innerText = `Player 1's turn (${playerOneSymbol})`;
   } else {
     disableBoxes();
     turnStatus.innerText = "Choose symbols to start";
   }
 };

 const showWinner = (winner) => {
   const winningPlayer = winner === playerOneSymbol ? "Player 1" : "Player 2";
   msg.innerText = `Congratulations! Winner is ${winningPlayer} (${winner})`;
   msgContainer.classList.remove("hide");
   disableBoxes();
   turnStatus.innerText = `${winningPlayer} wins!`;
 };

 const checkWinner = () => {
   for (let pattern of winPatterns) {
     let pos1Val = boxes[pattern[0]].innerText;
     let pos2Val = boxes[pattern[1]].innerText;
     let pos3Val = boxes[pattern[2]].innerText;

     if (pos1Val !== "" && pos1Val === pos2Val && pos2Val === pos3Val) {
       showWinner(pos1Val);
       return true;
     }
   }

   const isDraw = [...boxes].every((box) => box.innerText !== "");
   if (isDraw) {
     msg.innerText = "It's a draw!";
     msgContainer.classList.remove("hide");
     disableBoxes();
     turnStatus.innerText = "It's a draw!";
   }

   return isDraw;
 };

 boxes.forEach((box) => {
   box.addEventListener("click", () => {
     if (!gameStarted) return;

     box.innerText = currentPlayer === 1 ? playerOneSymbol : playerTwoSymbol;
     box.disabled = true;
     const gameOver = checkWinner();

     if (gameStarted && !gameOver) {
       currentPlayer = currentPlayer === 1 ? 2 : 1;
       const symbol = currentPlayer === 1 ? playerOneSymbol : playerTwoSymbol;
       turnStatus.innerText = `Player ${currentPlayer}'s turn (${symbol})`;
     }
   });
 });

 resetBtn.addEventListener("click", resetGame);
 newGameBtn.addEventListener("click", () => {
   gameStarted = false;
   symbolPicker.classList.remove("hide");
   msgContainer.classList.add("hide");
   disableBoxes();
   turnStatus.innerText = "Choose symbols to start";
 });

 const startGame = () => {
   playerOneSymbol = playerOneSelect.value;
   playerTwoSymbol = playerTwoSelect.value;

   if (playerOneSymbol === playerTwoSymbol) {
     choiceError.innerText = "Players must choose different symbols.";
     return;
   }

   choiceError.innerText = "";
   currentPlayer = 1;
   gameStarted = true;
   symbolPicker.classList.add("hide");
   resetGame();
 };

 startBtn.addEventListener("click", startGame);

 disableBoxes();

