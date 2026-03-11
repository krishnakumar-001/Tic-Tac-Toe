let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGamebtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turn_O = true ; //player-X,player-Y

// Array{1d and 2d}
// let array1d = [1,2,3,4,5,5,56,542,87];
// let array2d = [  [1,2,3,4],['apple','guava','litchi'],['dog','cat','cow'] ];
// console.log(array1d," element at index 2 :",array1d[2]);
// console.log(array2d);
// console.log(array2d[1][0]);

const winPattern =[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];

const resetGame = () =>{
    turn_O = true;
    enableBoxes();
    msgContainer.classList.add("hide");
}

boxes.forEach((box) =>{
    box.addEventListener("click", () => {
        // console.log("box was clicked");
        // box.innerText = "abcd";
        if (turn_O) { //playerO
        box.innerText = "O";
        turn_O = false;
        } else{//playerX
            box.innerText="X";
            turn_O=true;
        }
        box.disabled = true;

        checkWinner();
    });
});

const disableBoxes =()=>{
    for (const box of boxes) {
        box.disabled = true;
    }
}

const enableBoxes =()=>{
    for (const box of boxes) {
        box.disabled = false;
        box.innerText="";
    }
}

const showWinner = (winner)=>{
    msg.innerText =`Congratulations, Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableBoxes();
};



const checkWinner = () =>{
    for (let pattern of winPattern) {
        // console.log(pattern[0],pattern[1],pattern[2]);
        // console.log(
        //     boxes[pattern[0]].innerText,
        //     boxes[pattern[1]].innerText,
        //     boxes[pattern[2]].innerText
        // );
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;

        if (pos1Val !="" && pos2Val != "" && pos3Val != "") {
            if(pos1Val === pos2Val && pos2Val === pos3Val){
                console.log("winner is : ",pos1Val);
                showWinner(pos1Val);
            }
        }
    }
}

newGamebtn.addEventListener("click",resetGame);
resetBtn.addEventListener("click",resetGame);
