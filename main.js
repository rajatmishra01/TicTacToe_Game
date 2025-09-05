let boxs = document.querySelectorAll('.box');
let reset =  document.querySelectorAll("#reset");
let newgame = document.querySelector("#newgame");
let mes = document.querySelector("#mes");
let mescontainer = document.querySelector(".mescontainer")

let turnO =  true; // plyaer x and player o

const winPat = [[0,3,6],[0,1,2],[0,4,8],[1,4,7],[2,5,8],[2,4,6],[3,4,5],[6,7,0]]


boxs.forEach((box)=> {
    box.addEventListener("click", ()=>{
        console.log("box was clicked!");
        if(turnO){
            box.innerText = "O";
            turnO=false;
        
        }

        else{
            box.innerText = "X";
            turnO=true;
        }
        box.disabled=true;
        checkWinner();
    });
});


const resetgame = ()=>{
    turnO=true;
    enablboxs();
    mescontainer.classList.add("hide");
};

const disablboxs = () =>{
    for(let box of boxs){
        box.disabled=true;
    }
};

const enablboxs = () =>{
    for(let box of boxs){
        box.disabled=false;
        box.innerText="";
    }
};


const showWinner = (winner) =>{
    mes.innerText=`Congratulations, Winner is ${winner}`;
    mescontainer.classList.remove("hide");
    disablboxs();
};

const checkWinner = () =>{
    for(let pattern of winPat){
        let pos1Val = boxs[pattern[0]].innerText;
        let pos2Val = boxs[pattern[1]].innerText;
        let pos3Val = boxs[pattern[2]].innerText;

        if(pos1Val!="" && pos2Val!="" && pos3Val!=""){
            if(pos1Val===pos2Val && pos2Val===pos3Val){
                showWinner(pos1Val);
            }            
        }


    }
};

newgame.addEventListener("click" , resetgame);
reset.addEventListener("click" ,resetgame);