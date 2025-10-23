const area=document.getElementById("gameArea");
const scoreEl=document.getElementById("score");
const timerEl=document.getElementById("timer");
const levelEl=document.getElementById("level");
const startBtn=document.getElementById("startBtn");
const rulesBtn=document.getElementById("rulesBtn");
const ping=document.getElementById("ping");
const alertSnd=document.getElementById("alert");
const modal=document.getElementById("rulesModal");
const closeRules=document.getElementById("closeRules");

let score=0,timeLeft=30,level=1,gameRunning=false,spawnInterval=null,timerCountdown=null;

/* ---------- Modal Controls ---------- */
rulesBtn.onclick=()=>{modal.style.display="flex";};
closeRules.onclick=()=>{modal.style.display="none";};
window.onclick=(e)=>{if(e.target===modal)modal.style.display="none";};

/* ---------- Game Logic ---------- */
function startGame(){
  if(gameRunning)return;
  modal.style.display="none";
  gameRunning=true;score=0;timeLeft=30;level=1;
  scoreEl.textContent=0;timerEl.textContent=timeLeft;levelEl.textContent=level;
  area.innerHTML="";
  spawnInterval=setInterval(spawnObjects,1000);
  timerCountdown=setInterval(updateTimer,1000);
}
function endGame(){
  gameRunning=false;
  clearInterval(spawnInterval);
  clearInterval(timerCountdown);
  area.innerHTML="";
  const msg=document.createElement("div");
  msg.className="hud";
  msg.style.position="absolute";
  msg.style.top="40%";msg.style.left="50%";
  msg.style.transform="translate(-50%,-50%)";
  msg.style.background="#000";msg.style.color="#00ff99";
  msg.style.padding="1rem 2rem";msg.style.borderRadius="12px";
  msg.style.boxShadow="0 0 20px #00ff99";
  msg.innerHTML=`<h2>Game Over!</h2><p>Score ${score}</p>`;
  area.appendChild(msg);
  localStorage.setItem("safetyReflexHigh",
    Math.max(score,parseInt(localStorage.getItem("safetyReflexHigh")||0)));
}
function updateTimer(){
  timeLeft--;timerEl.textContent=timeLeft;if(timeLeft<=0)endGame();
}
function spawnObjects(){
  if(!gameRunning)return;
  const isSafe=Math.random()<0.6;
  const obj=document.createElement("div");
  obj.className=isSafe?"safe":"hazard";
  obj.style.left=Math.random()*(area.clientWidth-60)+"px";
  obj.style.top=Math.random()*(area.clientHeight-60)+"px";
  obj.textContent=isSafe?"🟢":"⚡";
  area.appendChild(obj);
  obj.onclick=()=>handleClick(obj,isSafe);
  setTimeout(()=>obj.remove(),1500-level*50);
}
function handleClick(el,isSafe){
  if(!gameRunning)return;
  if(isSafe){
    score+=10;scoreEl.textContent=score;
    ping.currentTime=0;ping.play();
    el.classList.add("flash-safe");
  }else{
    timeLeft-=2;if(timeLeft<0)timeLeft=0;
    timerEl.textContent=timeLeft;
    alertSnd.currentTime=0;alertSnd.play();
    el.classList.add("flash-danger");
  }
  el.style.pointerEvents="none";
  setTimeout(()=>el.remove(),300);
  if(score>level*100){level++;levelEl.textContent=level;increaseDifficulty();}
}
function increaseDifficulty(){
  clearInterval(spawnInterval);
  const speed=Math.max(400,1000-level*100);
  spawnInterval=setInterval(spawnObjects,speed);
}
startBtn.onclick=startGame;
