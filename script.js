const choices = document.querySelectorAll(".choice")
const msg = document.querySelector("#msg")
const compScore = document.querySelector("#comp-score")
const userScore = document.querySelector("#user-score")

let user = 0
let comp = 0

const showWinner = (userWin, computerChoice, userChoice) => {
    if (userWin) {
        user++
        userScore.innerHTML = user
        msg.innerHTML = `You Win! your ${userChoice} beats ${computerChoice}`
        msg.style.backgroundColor = "Green"
    } else {
        comp++
        compScore.innerHTML = comp
        msg.innerHTML = `You Lose! ${computerChoice} beats your ${userChoice}`
        msg.style.backgroundColor = "Red"
    }
}

const drawGame = () =>{
    msg.innerHTML = "Game was Draw"
    msg.style.backgroundColor = 'Orange'
}

const playGame = (userChoice) => {
    console.log("user Choice: ", userChoice)
    const computerChoice = compChoice()
    console.log("comp choice:", computerChoice)
    if (userChoice === computerChoice) {
        console.log("Game was Draw")
        drawGame()
    } else {
        let userWin = true

        if (userChoice === 'rock') {
            userWin = computerChoice === 'paper' ? false : true
        } else if (userChoice === 'paper') {
            userWin = computerChoice === 'scissors' ? false : true
        } else {
            userWin = computerChoice === 'rock' ? false : true
        }
        showWinner(userWin, computerChoice, userChoice)
    }

}

const compChoice = () => {
    let options = ['rock', 'paper', 'scissors']
    let random = Math.floor(Math.random() * 3)
    return options[random]
}

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        let userChoice = choice.getAttribute("id")
        playGame(userChoice)
    })
})

