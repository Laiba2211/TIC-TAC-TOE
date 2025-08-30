let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector(".reset_btn");
let newGameBtn = document.querySelector(".new_btn");
let msgcontainer = document.querySelector(".msg_container");  // ✅ querySelectorAll ki jagah querySelector
let msg = document.querySelector(".msg");
let turnO = true; 

const winpatterns = [            
  [0,1,2],
  [0,3,6],
  [0,4,8],
  [1,4,7],
  [2,5,8],
  [2,4,6],
  [3,4,5],
  [6,7,8]
];

const resetGame=()=>{
  turnO=true;
  enabledboxes();
  msgcontainer.classList.add("hide");  

}
// har box ke liye event
boxes.forEach(box => {
  box.addEventListener("click", () => {
    if (turnO) {
      box.innerText = "O";  // O ka turn
      turnO = false;
    } else {
      box.innerText = "X";  // X ka turn
      turnO = true;
    }
    box.disabled = true;

    checkWinner();   // ✅ check winner call
  });
});
  const disabledboxes=()=>{
    for(let box of boxes){
      box.disabled=true;
    }
  }

    const enabledboxes=()=>{
    for(let box of boxes){
      box.disabled=false;
      box.innerText= "";
    }
  }
   
// winner show karne ka function
const showWinner = (winner) => {
  msg.innerHTML = `🎉 Congratulations, Winner is ${winner} 🎉`; // ✅ O ya X dono show honge
  msgcontainer.classList.remove("hide");  // ✅ classList small c use hota hai
   disabledboxes();
}

// winner check karne ka function
function checkWinner() {
  for (let pattern of winpatterns) {
    let pos1val = boxes[pattern[0]].innerText;
    let pos2val = boxes[pattern[1]].innerText;
    let pos3val = boxes[pattern[2]].innerText;

    if (pos1val !== "" && pos2val !== "" && pos3val !== "") {
      if (pos1val === pos2val && pos2val === pos3val) {
        showWinner(pos1val);  // ✅ yahan se winner pass ho jayega (O ya X)
      }
    }
  }
}

newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);

