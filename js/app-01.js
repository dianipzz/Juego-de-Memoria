const cards = document.querySelectorAll('.card');

let matchedCards = 0;
let cardOne, cardTwo = null;
let disabledDeck = false;

function flipCard(e) {
    let clickedCard = e.target; // cada vez que el usuario haga click
    if(clickedCard !== cardOne && !disabledDeck) {  
        clickedCard.classList.add("flip");
        if(!cardOne) {
            return cardOne = clickedCard;
        }
        cardTwo = clickedCard;
        disabledDeck = true; // deshabilitar el deck para evitar más clicks
        const cardOneImg = cardOne.querySelector("img").src;
        const cardTwoImg = cardTwo.querySelector("img").src;

        matchCards(cardOneImg, cardTwoImg);
    }
}

function matchCards(img1, img2) {
    if (img1 === img2) {
        matchedCards++;
        if(matchedCards == 8) {
            setTimeout (() => {
                return shuffleCards();
            }, 1000);
        }
        cardOne.removeEventListener('click', flipCard);
        cardTwo.removeEventListener('click', flipCard);
        cardOne = cardTwo = "";
        return disabledDeck = false;
    }
    setTimeout(() => {
        cardOne.classList.add("shake");
        cardTwo.classList.add("shake");
    }, 400);

    setTimeout(() => {
        cardOne.classList.remove("shake", "flip");
        cardTwo.classList.remove("shake", "flip");
        cardOne = cardTwo = "";
        disabledDeck = false;
    }, 1200);
}

function shuffleCards() {
    matchedCards = 0;
    cardOne = cardTwo = "";
    disabledDeck = false;
    let arr = [1, 2, 3, 4, 5, 6, 7, 8, 1, 2, 3, 4, 5, 6, 7, 8];
    arr.sort(() => Math.random() > 0.5 ? 1 : -1);

    cards.forEach((card, index) => {
        card.classList.remove("flip");
        let imgTag = card.querySelector("img");
        imgTag.src = `./src/${arr[index]}.png`;
        card.addEventListener('click', flipCard);
    });
}

shuffleCards(); // Inicializar el juego 

 cards.forEach(card => {
    card.addEventListener('click', flipCard);
 });