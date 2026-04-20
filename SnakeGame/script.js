// const bord = document.querySelector(".bord");
// let scoreElement = document.querySelector(".btn-start");
// let modal = document.querySelector(".modal");
// let startGame = document.querySelector(".start-game");
// let gameOver = document.querySelector(".game-over");
// let resetButton = document.querySelector(".restart-btn");
// let startButton = document.querySelector(".start-btn");
// let highscoreelement = document.querySelector("#high-score");
// let scoreelement = document.querySelector("#score");
// let timeelement = document.querySelector("#time");

// let highscore = localStorage.getItem("highscore") || 0;
// highscoreelement.innerText = highscore;
// let score = 0;
// let time = `00:00`;


// const blockHeight = 50;
// const blockWidth = 50;


// const cols= Math.floor(bord.clientWidth / blockWidth);
// const rows= Math.floor(bord.clientHeight / blockHeight);


// const blocks = {};

// let snake = [{x:1,y:3},{x:1,y:4},{x:1,y:5}];
// let direction = "right";

// let intervalid = null;
// let timerintervalid = null;

// let food = {x:Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols)};



// // for(let i =0;i<rows *cols;i++){
// //     const block = document.createElement("div");
// //     block.classList.add("block");
// //     bord.appendChild(block);
// // }


// // creat blocks and store in blocks object with key as row-col and value as block element
// for (let row  = 0; row < rows; row++) {
//     for (let col  = 0; col < cols; col++) {
//         const block = document.createElement("div");
//         block.classList.add("block");
//         bord.appendChild(block);
//         // block.innerText = `${row}-${col}`;
//         blocks [`${row}-${col}`] = block;
//     }
// }


// function render () {
//     let head= null;

//     blocks[`${food.x}-${food.y}`].classList.add("food");


//     if(direction === "right"){
//         head = {x: snake[snake.length - 1].x, y: snake[snake.length - 1].y + 1};
//     }else if(direction === "left"){
//         head = {x: snake[snake.length - 1].x, y: snake[snake.length - 1].y - 1};    
//     }else if(direction === "up"){
//         head = {x: snake[snake.length - 1].x - 1, y: snake[snake.length - 1].y};        
//     }else if(direction === "down"){
//         head = {x: snake[snake.length - 1].x + 1, y: snake[snake.length - 1].y};        
//     }


//     // wall colision logic
//     if(head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols){
//         clearInterval(intervalid)
//         modal.style.display = "flex";
//         startGame.style.display = "none";
//         gameOver.style.display = "block";
       

//         return;
//     }



//     //food consume logic
//     if(head.x === food.x && head.y === food.y){
//          blocks[`${food.x}-${food.y}`].classList.remove("food");
//          food = {x:Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols)};
        
//         blocks[`${food.x}-${food.y}`].classList.add("food");
//         snake.push(head);

//         score += 10;
//         scoreelement.innerText = score;
//         if(score > highscore){
//             highscore = score;
//             localStorage.setItem("highscore", highscore);
//         }
         
//         return;
//     }

//     snake.forEach((segment) => {
//         blocks[`${segment.x}-${segment.y}`].classList.remove("fill");
//     });
//     snake.push(head);
//     snake.shift();



//     snake.forEach((segment) => {
//         blocks[`${segment.x}-${segment.y}`].classList.add("fill");
//     })
// }


//     // intervalid = setInterval(() => {
        
//     // render();

//     // }, 300);

// // add click event listener to start button to start the game
// startButton.addEventListener("click", () => {
//     modal.style.display = "none";


//     intervalid  = setInterval((render()) => {}, 300);

//     timerintervalid = setInterval(() => {
//        let [min, sec] = time.split(":").map(Number);
//        sec++;
//        if (sec >= 60) {
//            sec = 0;
//            min++;
//        }
//        time = `${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
//        timeelement.innerText = time;
//     }, 1000);

// });

// restartButton.addEventListener("click", restartgame)  

// function restartgame(){
//     blocks[`${food.x}-${food.y}`].classList.remove("food");
//     snake.forEach((segment) => {
//         blocks[`${segment.x}-${segment.y}`].classList.remove("fill");
//     });
//      score = 0;
//     time = `00:00`;

//     scoreelement.innerText = score;
//     timeelement.innerText = time;   
//     highscoreelement.innerText = highscore;
//     direction = "right";
//     modal.style.display = "none"; 
//     snake = [{x:1,y:3},{x:1,y:4},{x:1,y:5}];
//     food = {x:Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols)};
//     intervalid = setInterval(() => {
//         render();
//     }, 300);
//         time = "00:00";
//     timeelement.innerText = time;

//     timerintervalid = setInterval(() => {
//         let [min, sec] = time.split(":").map(Number);
//         sec++;
//         if (sec >= 60) {
//             sec = 0;
//             min++;
//         }
//         time = `${min.toString().padStart(2,'0')}:${sec.toString().padStart(2,'0')}`;
//         timeelement.innerText = time;
//     }, 1000);
// }



// // add keydown event listener to change direction of snake
// addEventListener("keydown", (event) => {
//     if(event.key === "ArrowRight" && direction !== "left"){
//         direction = "right";
//     }else if(event.key === "ArrowLeft" && direction !== "right"){
//         direction = "left";
//     }else if(event.key === "ArrowUp" && direction !== "down"){
//         direction = "up";
//     }else if(event.key === "ArrowDown" && direction !== "up"){
//         direction = "down";
//     }
// });


    

// const bord = document.querySelector(".bord");
// let modal = document.querySelector(".modal");
// let startGame = document.querySelector(".start-game");
// let gameOver = document.querySelector(".game-over");

// let resetButton = document.querySelector(".restart-btn");
// let startButton = document.querySelector(".start-btn");

// let highscoreelement = document.querySelector("#high-score");
// let scoreelement = document.querySelector("#score");
// let timeelement = document.querySelector("#time");

// let highscore = localStorage.getItem("highscore") || 0;
// highscoreelement.innerText = highscore;

// let score = 0;
// let time = "00:00";

// const blockHeight = 50;
// const blockWidth = 50;

// const cols = Math.floor(bord.clientWidth / blockWidth);
// const rows = Math.floor(bord.clientHeight / blockHeight);

// const blocks = {};

// let snake = [{x:1,y:3},{x:1,y:4},{x:1,y:5}];
// let direction = "right";

// let intervalid = null;
// let timerintervalid = null;

// let food = randomFood();

// // CREATE GRID
// for (let row = 0; row < rows; row++) {
//     for (let col = 0; col < cols; col++) {
//         const block = document.createElement("div");
//         block.classList.add("block");
//         bord.appendChild(block);
//         blocks[`${row}-${col}`] = block;
//     }
// }

// // RANDOM FOOD
// function randomFood(){
//     return {
//         x: Math.floor(Math.random() * rows),
//         y: Math.floor(Math.random() * cols)
//     };
// }

// // RENDER GAME
// function render () {

//     // clear old food
//     document.querySelectorAll(".food").forEach(el => el.classList.remove("food"));
//     blocks[`${food.x}-${food.y}`].classList.add("food");

//     let head;

//     if(direction === "right"){
//         head = {x: snake.at(-1).x, y: snake.at(-1).y + 1};
//     }else if(direction === "left"){
//         head = {x: snake.at(-1).x, y: snake.at(-1).y - 1};
//     }else if(direction === "up"){
//         head = {x: snake.at(-1).x - 1, y: snake.at(-1).y};
//     }else if(direction === "down"){
//         head = {x: snake.at(-1).x + 1, y: snake.at(-1).y};
//     }

//     // WALL COLLISION
//     if(head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols){
//         clearInterval(intervalid);
//         clearInterval(timerintervalid);

//         modal.style.display = "flex";
//         startGame.style.display = "none";
//         gameOver.style.display = "block";
//         return;
//     }

//     // SELF COLLISION
//     if(snake.some(seg => seg.x === head.x && seg.y === head.y)){
//         clearInterval(intervalid);
//         clearInterval(timerintervalid);

//         modal.style.display = "flex";
//         startGame.style.display = "none";
//         gameOver.style.display = "block";
//         return;
//     }

//     // FOOD
//     if(head.x === food.x && head.y === food.y){
//         snake.push(head);

//         score += 10;
//         scoreelement.innerText = score;

//         if(score > highscore){
//             highscore = score;
//             localStorage.setItem("highscore", highscore);
//             highscoreelement.innerText = highscore;
//         }

//         food = randomFood();
//     } else {
//         snake.push(head);
//         snake.shift();
//     }

//     // CLEAR SNAKE
//     document.querySelectorAll(".fill").forEach(el => el.classList.remove("fill"));

//     // DRAW SNAKE
//     snake.forEach(seg => {
//         blocks[`${seg.x}-${seg.y}`].classList.add("fill");
//     });
// }

// // START GAME
// startButton.addEventListener("click", () => {

//     modal.style.display = "none";

//     score = 0;
//     time = "00:00";

//     scoreelement.innerText = score;
//     timeelement.innerText = time;

//     snake = [{x:1,y:3},{x:1,y:4},{x:1,y:5}];
//     direction = "right";
//     food = randomFood();

//     clearInterval(intervalid);
//     clearInterval(timerintervalid);

//     intervalid = setInterval(render, 300);

//     timerintervalid = setInterval(() => {
//         let [min, sec] = time.split(":").map(Number);
//         sec++;
//         if(sec >= 60){
//             sec = 0;
//             min++;
//         }
//         time = `${String(min).padStart(2,"0")}:${String(sec).padStart(2,"0")}`;
//         timeelement.innerText = time;
//     }, 1000);
// });

// // RESTART GAME
// resetButton.addEventListener("click", () => {

//     modal.style.display = "none";

//     snake = [{x:1,y:3},{x:1,y:4},{x:1,y:5}];
//     direction = "right";
//     food = randomFood();

//     score = 0;
//     time = "00:00";

//     scoreelement.innerText = score;
//     timeelement.innerText = time;

//     clearInterval(intervalid);
//     clearInterval(timerintervalid);

//     intervalid = setInterval(render, 300);

//     timerintervalid = setInterval(() => {
//         let [min, sec] = time.split(":").map(Number);
//         sec++;
//         if(sec >= 60){
//             sec = 0;
//             min++;
//         }
//         time = `${String(min).padStart(2,"0")}:${String(sec).padStart(2,"0")}`;
//         timeelement.innerText = time;
//     }, 1000);
// });

// // CONTROLS
// addEventListener("keydown", (event) => {
//     if(event.key === "ArrowRight" && direction !== "left"){
//         direction = "right";
//     }else if(event.key === "ArrowLeft" && direction !== "right"){
//         direction = "left";
//     }else if(event.key === "ArrowUp" && direction !== "down"){
//         direction = "up";
//     }else if(event.key === "ArrowDown" && direction !== "up"){
//         direction = "down";
//     }
// });




const bord = document.querySelector(".bord");
let modal = document.querySelector(".modal");
let startGame = document.querySelector(".start-game");
let gameOver = document.querySelector(".game-over");

let startButton = document.querySelector(".start-btn"); // FIXED
let resetButton = document.querySelector(".restart-btn");

let highscoreelement = document.querySelector("#high-score");
let scoreelement = document.querySelector("#score");
let timeelement = document.querySelector("#time");

let highscore = localStorage.getItem("highscore") || 0;
highscoreelement.innerText = highscore;

let score = 0;
let time = "00:00";

const rows = 50;
const cols = 50;

const blocks = {};

let snake = [{x:1,y:3},{x:1,y:4},{x:1,y:5}];
let direction = "right";

let intervalid = null;
let timerintervalid = null;

let food = randomFood();

// CREATE GRID
for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
        const block = document.createElement("div");
        block.classList.add("block");
        bord.appendChild(block);
        blocks[`${row}-${col}`] = block;
    }
}

function randomFood(){
    return {
        x: Math.floor(Math.random() * rows),
        y: Math.floor(Math.random() * cols)
    };
}

function render(){

    document.querySelectorAll(".food").forEach(el => el.classList.remove("food"));
    blocks[`${food.x}-${food.y}`].classList.add("food");

    let head = {...snake[snake.length - 1]};

    if(direction === "right") head.y++;
    if(direction === "left") head.y--;
    if(direction === "up") head.x--;
    if(direction === "down") head.x++;

    // collision
    if(head.x < 0 || head.y < 0 || head.x >= rows || head.y >= cols){
        gameEnd();
        return;
    }

    if(snake.some(s => s.x === head.x && s.y === head.y)){
        gameEnd();
        return;
    }

    if(head.x === food.x && head.y === food.y){
        snake.push(head);
        score += 10;
        scoreelement.innerText = score;

        if(score > highscore){
            highscore = score;
            localStorage.setItem("highscore", highscore);
            highscoreelement.innerText = highscore;
        }

        food = randomFood();
    } else {
        snake.push(head);
        snake.shift();
    }

    document.querySelectorAll(".fill").forEach(el => el.classList.remove("fill"));

    snake.forEach(seg => {
        blocks[`${seg.x}-${seg.y}`].classList.add("fill");
    });
}

function gameEnd(){
    clearInterval(intervalid);
    clearInterval(timerintervalid);

    modal.style.display = "flex";
    startGame.style.display = "none";
    gameOver.style.display = "block";
}

// START
startButton.addEventListener("click", () => {

    modal.style.display = "none";

    score = 0;
    time = "00:00";

    scoreelement.innerText = score;
    timeelement.innerText = time;

    snake = [{x:1,y:3},{x:1,y:4},{x:1,y:5}];
    direction = "right";
    food = randomFood();

    clearInterval(intervalid);
    clearInterval(timerintervalid);

    intervalid = setInterval(render, 200);

    timerintervalid = setInterval(() => {
        let [min, sec] = time.split(":").map(Number);
        sec++;
        if(sec >= 60){
            sec = 0;
            min++;
        }
        time = `${String(min).padStart(2,"0")}:${String(sec).padStart(2,"0")}`;
        timeelement.innerText = time;
    }, 1000);
});

// RESTART
resetButton.addEventListener("click", () => {
    modal.style.display = "none";
    startGame.style.display = "block";
    gameOver.style.display = "none";

    startButton.click(); // restart
});

// CONTROLS
document.addEventListener("keydown", (e) => {
    if(e.key === "ArrowRight" && direction !== "left") direction = "right";
    if(e.key === "ArrowLeft" && direction !== "right") direction = "left";
    if(e.key === "ArrowUp" && direction !== "down") direction = "up";
    if(e.key === "ArrowDown" && direction !== "up") direction = "down";
});