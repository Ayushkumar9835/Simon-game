let gameseq=[];
let userseq=[];
let started=false;
let level=0;
let btns=["yellow","red","green","blue"];
let h2=document.querySelector("h2");
 document.addEventListener("keydown", function() {
    if(started==false){
    started=true;
levelup();

 }
});
function gameflash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },250)
}
function userflash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");
    },250)
}

function levelup() {
    userseq=[];
    level++;
    h2.innerText="level "+level;
    let randomindex=Math.floor(Math.random()*3);
    let randomcolor=btns[randomindex];
    gameseq.push(randomcolor);
    console.log(gameseq);
    let randombtn=document.querySelector(`.${randomcolor}`);
    gameflash(randombtn);
}
function check(userseq,gameseq,idx){
    if(userseq[idx]==gameseq[idx]){
        if (userseq.length==gameseq.length){
           setTimeout(levelup, 1000);
        }

    }
    else{
        h2.innerHTML=`Game Over, Your score is <br> ${level} </br>. Press Any Key to Restart`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor="white";
        }, 150);
        started=false;
        level=0;
        gameseq=[];
        userseq=[];
    }
}

function btnpress(){
    let btn=this;
    userflash(btn);
    userseq.push(btn.getAttribute("id"));
    console.log(userseq);
    check(userseq,gameseq,userseq.length-1);
}

let btns0=document.querySelectorAll(".box");
for (btn of btns0) {
 btn.addEventListener("click", btnpress);
}







// let btns=document.querySelectorAll(".box");
// for (btn of btns) {
//  btn.addEventListener("click", function() {
//    let
//  });
// }
