let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#reset");
let newgamebtn = document.querySelector("#newgame");
let msgcontainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");


let turnO = true; //playerX , playerO


const winPatterns = {
    // 0 : [0,1,2],
    // 1 :[0,3,6],
    // 2 :[0,4,8],
    // 3 :[1,4,7],
    // 4 :[2,5,8],
    // 5 :[2,4,6],
    // 6 :[3,4,5],
    // 7 :[6,7,8]



    0:[0,1,2], // row 1
    1:[3,4,5], // row 2
    2:[6,7,8], // row 3
    3:[0,3,6], // column 1
    4:[1,4,7], // column 2
    5:[2,5,8], // column 3
    6:[0,4,8], // diagonal
    7:[2,4,6]  // diagonal
};

const checkDraw = () => {
    let draw = true;
    for(let box of boxes){
        if(box.innerText === ""){
            draw = false;
            break;
        }
    }
    return draw;
};


const resetGame = () => {
    turnO = true;
    enablebtn();
    msgcontainer.classList.add("hide");
};


boxes.forEach((box) => {
    box.addEventListener("click",() =>{
        console.log("box was clicked");
        if (turnO) {
            box.innerText = "O";
            turnO = false;
        }
        else {
            box.innerText = "X";
            turnO = true;
        }
        box.disabled = true;

        checkWinner();

    });
});

const disablebtn = () => {
    for(let box of boxes){
        box.disabled = true;
    }
}

const enablebtn = () => {
    for(let box of boxes){
        box.disabled = false;
        box.innerText= "";
    }
}

const showWinner = (winner) => {
    msg.innerText = `Congratulation, Winner is ${winner}`;
    msgcontainer.classList.remove("hide")
    disablebtn();
}

    const checkWinner = () => {
            for(let pattern of Object.values(winPatterns)){
                let pos1val = boxes[pattern[0]].innerText;
                 let pos2val = boxes[pattern[1]].innerText;
                 let pos3val = boxes[pattern[2]].innerText;

                 if (pos1val != "" && pos2val != "" && pos3val != "") {
                    if(pos1val === pos2val && pos2val === pos3val){
                    console.log("winner");
                    showWinner(pos1val);
                 }
            }
            }
            if(checkDraw()){
                msg.innerText = "Game Draw";
                msgcontainer.classList.remove("hide");
            }
        };

        newgamebtn.addEventListener("click",resetGame);
        resetbtn.addEventListener("click",resetGame);