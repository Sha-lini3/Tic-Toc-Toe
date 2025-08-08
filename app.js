let boxes=document.querySelectorAll(".box");
let Btn=document.querySelector("#btn");
let msgcontainer= document.querySelector(".msg-container");
let msg=document.querySelector("#msg");

let turnX=true; //playerX ,playerO;
const winPatterns=[ // generate array.
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];
const replay=()=>{
    trueX=true; // above condition reset.
    enableBoxes();// call for new start.
       msgcontainer.classList.add("msg-container");  // now add our msg for new start.

};
 boxes.forEach((box)=>{
     
box.addEventListener("click",()=>{
    console.log("box was clicked");
    if(turnX){
    box.innerText="X";
    turnX=false; // for next time it would be false.
    }else{
        box.innerText="O";
        turnX=true;
    }
    box.disabled=true; // jisse O and X baar baar change na ho.
    checkWinner(); //jaise hi above operations honge iske pass call jayegi.
 });
});
const disableBoxes=()=>{ // now we have to disable  remaining boxes so that winner does't change.
    for(let box of boxes){
        box.disabled= true;
    }
};
const enableBoxes=()=>{
for(let box of boxes){
        box.disabled= false;
        box.innerText=""; // now all boxes are empty for next trial.
    }
};

const showWinner=(WINNER)=>{
    msg.innerText=`Congrats🎊,you win the match!!`;
    msgcontainer.classList.remove("msg-container"); //after winner we hide this msg.
    disableBoxes(); // we call this funct.

};
const checkWinner =()=>{
    for(let pattern of winPatterns) {//we operate a loop
    // console.log(pattern);
    // now we determine the position using pattern.
 //console.log(pattern[0],pattern[1],pattern[2]); these are indices of pattern
  
  let pos1Val=boxes[pattern[0]].innerText;
   let pos2Val=boxes[pattern[1]].innerText;
   let pos3Val=boxes[pattern[2]].innerText;
  


if(pos1Val!=""&& pos2Val!=""&&pos3Val!=""){
    if(pos1Val==pos2Val && pos2Val==pos3Val){
        console.log("WINNER");
        showWinner(pos1Val);
    }
   }
    }
};
btn.addEventListener("click",replay);
 
