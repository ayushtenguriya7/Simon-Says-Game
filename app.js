const game=["red","green","blue","yellow"];
let gameSequence=[];
let userSequence=[];

let started=false;
let level=0;

let h4=document.querySelector("h4");
function generateNext(){
    let next=Math.floor(Math.random()*4);
    return next;
}

function btnFlash(btn){
    btn.classList.add("flash");
    setTimeout(()=>{
        btn.classList.remove("flash");
    },200)
}

function userFlash(btn){
    btn.classList.add("userFlash");
    setTimeout(()=>{
        btn.classList.remove("userFlash");
    },300)
}

function levelUp(){
    userSequence=[];
    h4.innerText="Level : "+ (++level);
    let randIdx=generateNext();
    let randColor=game[randIdx];
    gameSequence.push(randColor);
    let randomBtn=document.querySelector(`#${randColor}`);
    btnFlash(randomBtn);
    console.log(gameSequence);
}

document.addEventListener("keypress",function(){ 
    if(!started){ 
        started=true;
        levelUp();
    }
})

function checkAns(idx){
    if(userSequence[idx]==gameSequence[idx]){
        if(userSequence.length==gameSequence.length){
            setTimeout(levelUp,1000);
        }
    }else{
        if(started){
            h4.innerText=`Game over Your score was ${level-1}! Press any key to start.`;
            let body=document.querySelector("body");
            body.style.backgroundColor="red";
            setTimeout(()=>{
                body.style.backgroundColor="white";
            },200)
            reset();
        }
    }
}

function reset(){
    started=false;
    level=0;
    gameSequence=[];
    userSequence=[];
}

function btnPress(){
    let btn=this;
    userFlash(btn);
    userSequence.push(btn.getAttribute("id"));
    console.log(userSequence);
    checkAns(userSequence.length-1);

}

let btns=document.querySelectorAll(".items");
for(let btn of btns){
    btn.addEventListener("click",btnPress);
}