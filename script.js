// source dekhne walo pehle hi bta du 50% code maine likha hai aur 50% code Ai se likhwaya hai maine because AI is my bitch

const score = document.querySelector('#score');
const time = document.querySelector('#time');
const squares = document.querySelectorAll(".square");
const start = document.querySelector("#start");
const reset = document.querySelector("#reset");

let result = 0;
let hitPosition;
let currentTime = 60;
let timerId = null;

start.addEventListener("click", startGame);


function startGame() {
    function randomSquare() {
        squares.forEach(square => {
            square.classList.remove("emoji");
        });

        let randomSquare = squares[Math.floor(Math.random() * squares.length)];
        randomSquare.classList.add("emoji");
        hitPosition = randomSquare.id;
    }

    squares.forEach(square => {
        square.addEventListener("mousedown", () => {

            if (square.id == hitPosition) {
                result++;
                score.textContent = result;
                hitPosition = null;


                if (result >= 10) {
                    clearInterval(countDownTimerId);
                    clearInterval(timerId);
                    winner();
                }
            }
        });
    });

    function moveEmoji() {
        timerId = setInterval(randomSquare, 1000);
    }
    moveEmoji();

    function countDown() {
        currentTime--;
        time.textContent = currentTime + " sec";

        if (currentTime == 0) {
            clearInterval(countDownTimerId);
            clearInterval(timerId);

            if (result < 10) {
                alert(`Game Over! Your final Score Is ${result}🥺`);
                location.reload();
            }
        }
    }

    let countDownTimerId = setInterval(countDown, 1000);

    gameRunning = true;
    initGame();
}

// confetti and play again button 
function winner() {
    confetti({
        particleCount: 1500,
        spread: 150,
        origin: { y: 0.8 }
    });

    const winBox = document.createElement("div");
    winBox.classList.add('winner');

    winBox.innerHTML = `
        🎉 You Win! 🎉<br>
        Score: ${result}<br>
        <p class="description">Now, babita ji yours. Go and enjoy!!😏</p>
        <button id="playAgainBtn" class="playAgain">
            Play Again
        </button>
    `;

    document.body.appendChild(winBox);

    document.addEventListener("click", (e) => {
        if (e.target.id === "playAgainBtn") {
            document.querySelector(".winner")?.remove();
            result = 0;
            currentTime = 60;
            score.textContent = result;
            time.textContent = currentTime + " sec";
            startGame();
        }
    });
}

// reset button
document.addEventListener("click", (e) => {
    if (e.target.id === "reset") {
        location.reload();
    }
});



