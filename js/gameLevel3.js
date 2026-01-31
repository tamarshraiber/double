"use strict"

//מערך כתובות של תמונות
let cardElementArr =
[
    '../img/airpods.png', '../img/ale.png', '../img/ananas.png', '../img/artik.png',
    '../img/ba.png', '../img/bag.png', '../img/baloons.png', '../img/bee.png',
    '../img/boba_arnav.png', '../img/cadoraaretz.png', '../img/candy2.png',
    '../img/cardim.png', '../img/cat.png', '../img/chary.png', '../img/chocolate.png',
    '../img/crown.png', '../img/cup.png', '../img/diamond.png',
    '../img/dli.png', '../img/dobby.png', '../img/dolfin.png', '../img/donats1.png',
    '../img/donats3.png', '../img/duck.png', '../img/fish.png', '../img/flag.png',
    '../img/galgal.png', '../img/gift.png', '../img/gift2.png', '../img/glasses.png',
    '../img/glida.png', '../img/hat.png', '../img/heart.png', '../img/homlet.png',
    '../img/karton.png', '../img/lemp.png', '../img/lion.png', '../img/oel.png',
    '../img/onion.png', '../img/orange.png', '../img/pencil.png', '../img/pencilcase.png',
    '../img/sabres.png', '../img/ship.png', '../img/solam.png', '../img/tale.png',
    '../img/telefon.png', '../img/tot.png', '../img/tree2.png', '../img/watch.png',
    '../img/water.png', '../img/watermelon.png', '../img/yanshof.png'
  ]

// יצירת מטריצה להצגת האלמנטים בצורה מסודרת על הכרטיס
let mat = [[], [], []];

//מערך מועתק לשינויים
let copy = copyCardElementArr(cardElementArr)

//אתחול טיימר
let timerInterval;
timer()

//העתקת המערך למערך עזר 
function copyCardElementArr(cardElementArr) {
    let copy = [];
    for (let index = 0; index < cardElementArr.length; index++) {
        copy[index] = cardElementArr[index];
    }
    return copy;
}

//הגדרת משתנים
let image;
let num;
let r;
let score = 0;

//מערכי כתובות של תמונות הקלפים המרונדמות
let card1Arr = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
let card2Arr = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
random1(copy);
random2(copy);

// רנדום האלמנט השווה
function random1(copy) {
    num = (Math.floor(Math.random() * copy.length));
    card1Arr[0] = copy[num];
    card2Arr[0] = copy[num];
    copy.splice(num, 1);
}

//רנדום שאר האלמנטים של הקלף
function random2(copy) {
    for (let index = 1; index < card1Arr.length; index++) {
        r = (Math.floor(Math.random() * copy.length));
        card1Arr[index] = copy[r];
        copy.splice(r, 1);
    }

    // image העתקת הכתובת של התמונה למשתנה
    image = card1Arr[0]
    r = (Math.floor(Math.random() * card1Arr.length));
    let change;
    change = card1Arr[0];
    card1Arr[0] = card1Arr[r];
    card1Arr[r] = change;

    //הצגת האלמנטים על הכרטיסים בדף
    for (let index = 0; index < card1Arr.length; index++) {
        let img = document.createElement("img");
        img.style.height = "10vh"
        img.style.width = "8vw"
        img.src = card1Arr[index];
        img.classList.add('ci')
        img.style.transform = "rotate(0.5turn)"
        img.addEventListener("click", check)
        document.getElementById("card_container1").appendChild(img)
    }

    for (let index = 1; index < card2Arr.length; index++) {
        r = (Math.floor(Math.random() * copy.length));
        card2Arr[index] = copy[r];
        copy.splice(r, 1);
    }

    r = (Math.floor(Math.random() * card2Arr.length));
    change = card2Arr[0];
    card2Arr[0] = card2Arr[r];
    card2Arr[r] = change;

    for (let index = 0; index < card2Arr.length; index++) {
        let img = document.createElement("img");
        img.style.height = "10vh"
        img.style.width = "8vw"
        img.src = card2Arr[index];
        img.classList.add('ci')
        img.addEventListener("click", check)
        document.getElementById("card_container2").appendChild(img);
    }
}

//פונקציה שבודקת את הבחירה
function check(event) {
    let atrib = event.target.getAttribute("src");
    if (atrib == image) {
        let sound = new Audio('../music/corect.mp3');
        sound.play();
        score += 3;
        updateScoreDisplay();
        show_image('image');
        restart(cardElementArr)
    }
    else {
        game_over();
    }
}

//פונקציה ששמוחקת את האלמנטים מהכרטיסים
function delete_cards() {
    const images = document.querySelectorAll('.ci');
    images.forEach(img => {
        img.remove();
    });
}

//פונקציה שמאתחלת כרטיסים חדשים
function restart(cardElementArr) {
    setTimeout(() => {
        delete_cards()
        let copy = copyCardElementArr(cardElementArr)
        random1(copy)
        random2(copy)
    }, 1000)
    clearInterval(timerInterval)
    timer()
}

//פונקציה שמעלה אימוג'י
function show_image(imageId) {
    let im = document.getElementById(imageId);
    im.style.display = 'block';
    setTimeout(function () {
        im.style.display = 'none';
    }, 1000);
    return;
}

//פונקצית טיימר
function timer() {
    let seconds = 12;
    const timerDisplay = document.getElementById('timer');
    timerDisplay.style.backgroundColor = "transparent";
    function countdown() {
        timerDisplay.textContent = seconds;
        if (seconds <= 2) {
            timerDisplay.style.color = 'white';
            timerDisplay.style.backgroundColor = 'rgb(126, 10, 114)';
        }
        if (seconds <= 0) {
            clearInterval(timer);
            game_over();
        } else {
            seconds--;
        }
    }
    timerInterval = setInterval(countdown, 1000);
}

//פונקצית סיום משחק
function openPopup(popup) {
    popup.classList.add("open-popup");
}

//פונקצית סיום משחק
function game_over() {
    let sound = new Audio('../music/fall.mp3');
    sound.play();

    delete_cards();
    stopTimer();

    let scores = JSON.parse(localStorage.getItem("scores")) || { 1: Infinity, 2: Infinity, 3: Infinity };

    if (!scores[3] || scores[3] < score) {
        scores[3] = score;
    }

    localStorage.setItem("scores", JSON.stringify(scores));

    let popup = document.createElement("div");
    popup.classList.add('popup');
    document.body.appendChild(popup);

    let h2 = document.createElement("h2");
    h2.classList.add('h2');
    h2.textContent = "Game Over!";
    popup.appendChild(h2);

    let p = document.createElement('p');
    p.classList.add('p');
    p.textContent = "אולי בפעם הבאה...";
    popup.appendChild(p);

    const nameInput = localStorage.getItem("name")

    let p1 = document.createElement("p");
    p1.classList.add('p1');
    p.textContent = nameInput + "  הניקוד שלך הוא:  " + score.toString();

    let a = document.createElement("a");
    a.classList.add('menu_button');
    a.textContent = "למשחק נוסף";
    a.href = "../html/gameLevel3.html";
    popup.appendChild(a);

    let br = document.createElement("br");
    popup.appendChild(br)

    let c = document.createElement("a");
    c.classList.add('menu_button');
    c.textContent = "לדף השיאים";
    c.href = "../html/records.html";
    popup.appendChild(c);

    openPopup(popup);

    // הוספת אנימציה למעבר בין הרמות
    popup.style.transition = "all 1s ease";
    popup.style.opacity = "0";
    setTimeout(() => {
        popup.style.opacity = "1";
    }, 100);
}

//פונקציה שעוצרת את הטיימר
function stopTimer() {
    clearInterval(timerInterval);
}

//עדכון תצוגת הניקוד על המסך
function updateScoreDisplay() {
    let scoreDisplay = document.getElementById("scoreDisplay");
    scoreDisplay.textContent = "ניקוד: " + score;
}

//פונקציה שמעלה את הניקוד
function increaseScore() {
    score++;
    scoreSpan.textContent = score;
}

