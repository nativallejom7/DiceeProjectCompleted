if (performance.getEntriesByType("navigation")[0].type === "reload") {
    rollDice();
}

function rollDice() {
    randomNumber1 = Math.floor(Math.random() * 6) + 1;
    randomNumber2 = Math.floor(Math.random() * 6) + 1;
    randomImage1 = "./images/dice" + randomNumber1 + ".png"
    randomImage2 = "./images/dice" + randomNumber2 + ".png"

    document.querySelector(".img1").setAttribute("src", randomImage1);
    document.querySelectorAll("img")[1].setAttribute("src", randomImage2); 

    //if player 1 wins
    if (randomNumber1 > randomNumber2){
        document.querySelector("h1").innerHTML = "Player 1 Wins!";
    }
    //if player 2 wins
    else if (randomNumber1 < randomNumber2){
        document.querySelector("h1").innerHTML = "Player 2 Wins!";
    }
    //if draw
    else{
        document.querySelector("h1").innerHTML = "It's a Draw!";
    }
}