
const canvas=
document.getElementById("gameCanvas");
const ctx=canvas.getContext("2d");


canvas.width=window.innerWidth;
canvas.height=window.innerHeight;


const groundHeight=5;

let runAngle = 0;

let runSpeed = 0.15;

let groundX=0;

let obstacles=[];

let score=0;
let highScore=localStorage.getItem("highScore")||0;

let gameOver=false;

let groundLevel=canvas.height - 40;

function spawnObstacle(){
   obstacles.push({
     x:canvas.width,
     y:groundLevel - 40,
     width:30,
     height:40
   });
}

  setInterval(spawnObstacle,2000);
     

let stars=[];

for(let i=0;i<50;i++){
   stars.push({
    x:Math.random()*canvas.width,
    y:Math.random()*canvas.height,
    size:2
  });
}

let player={
   x:100,
   y:groundLevel-75,
   width:40,
   height:75,
   velocityY:0,
   gravity:0.8,
   jumpPower:-15,
   grounded:true
};

function update(){

  if(gameOver)return;
  
  runAngle += runSpeed;

  player.velocityY+=player.gravity;
  player.y+=player.velocityY;

 if(player.y>=groundLevel-player.height){
  player.y=groundLevel-player.height;
  player.velocityY=0;
  player.grounded=true;
 }

  groundX-=5;
if(groundX<=-40){
    groundX=0;
  }
   
   stars.forEach(star=>{
    star.x-=5;
    if(star.x<0){
        star.x=canvas.width;
        star.y=Math.random()*canvas.height;
   }
  });

score+=1;



  obstacles.forEach(ob=>{
    ob.x-=5;
  });

   obstacles.forEach(ob=>{
     if(
         player.x<ob.x + ob.width && 
         player.x + player.width > ob.x &&
         player.y < ob.y + ob.height &&
         player.y + player.height > ob.y
         ){
            gameOver=true;

   if(score>highScore){
      highScore=score;
      localStorage.setItem("highScore",highScore);
        }
        
    }
  });
}

function draw(){
  ctx.clearRect(0,0,canvas.width,canvas.height);

   ctx.fillStyle = "#000";
   ctx.fillRect(0,0,canvas.width,canvas.height);


   ctx.fillStyle="white";
   stars.forEach(star=>{
     ctx.fillRect(star.x,star.y,star.size,star.size);
});
  
  ctx.strokeStyle="white";
  ctx.lineWidth=3;

  //head 
  ctx.beginPath();
  ctx.arc(player.x+20,player.y+15,10,0,Math.PI*2);
  ctx.stroke();
  
  //body
  ctx.beginPath();
  ctx.moveTo(player.x+20,player.y+25);
  ctx.lineTo(player.x+20,player.y+55);
  ctx.stroke();

  let legSwing = Math.sin(runAngle) * 15;
  let armSwing = Math.sin(runAngle) * 15;

  if(!player.grounded){
     legSwing = 0;
     armSwing = 0;
}

  // Arms
  ctx.beginPath();
  ctx.moveTo(player.x+20, player.y+35);
  ctx.lineTo(player.x+20 + armSwing, player.y+45);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(player.x+20, player.y+35);
  ctx.lineTo(player.x+20 - armSwing, player.y+45);
  ctx.stroke();

  // Legs
  ctx.beginPath();
  ctx.moveTo(player.x+20, player.y+55);
  ctx.lineTo(player.x+20 + legSwing, player.y+75);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(player.x+20, player.y+55);
  ctx.lineTo(player.x+20 - legSwing, player.y+75);
  ctx.stroke();

   
 

   ctx.fillStyle="lime";
 
  for(let i=0;i<canvas.width;i+=40){
      ctx.fillRect(i+groundX,groundLevel,20,groundHeight);
  }
     obstacles.forEach(ob=>{

    // Trunk
ctx.fillStyle = "#5c3a21";
ctx.fillRect(ob.x + 13, ob.y, 8, 40);

// Leaves Layer 1 (bottom)
ctx.fillStyle = "#1f7a1f";
ctx.beginPath();
ctx.arc(ob.x + 17, ob.y - 5, 18, 0, Math.PI * 2);
ctx.fill();

// Leaves Layer 2 (middle)
ctx.fillStyle = "#239b23";
ctx.beginPath();
ctx.arc(ob.x + 17, ob.y - 20, 14, 0, Math.PI * 2);
ctx.fill();

// Leaves Layer 3 (top)
ctx.fillStyle = "#2ecc2e";
ctx.beginPath();
ctx.arc(ob.x + 17, ob.y - 32, 10, 0, Math.PI * 2);
ctx.fill();
  });

   if(gameOver){
     
    ctx.fillStyle="rgba(0,0,0,0.6)";
    ctx.fillRect(0,0,canvas.width,canvas.height);

    ctx.fillStyle="red";
    ctx.font="50px Arial";
    ctx.textAlign="center";
    ctx.fillText("Game Over", canvas.width/2,
    canvas.height/2);

    ctx.font="20px Arial";
    ctx.fillStyle="white";
    ctx.fillText("Press R to Restart", canvas.width/2,canvas.height/2+40);
    
    // Restart Button
ctx.fillStyle = "white";
ctx.fillRect(canvas.width/2 - 60, canvas.height/2 + 60, 120, 40);

ctx.fillStyle = "black";
ctx.font = "20px Arial";
ctx.textAlign = "center";
ctx.fillText("RESTART", canvas.width/2, canvas.height/2 + 87);
 
   }


    ctx.fillStyle="white";
    ctx.font="20px Arial";
    ctx.textAlign="left";
    ctx.fillText("Score:" + score,20,30);

    ctx.fillText("High Score:" + highScore,20,55);
}

function gameLoop(){
 update();
 draw();
 requestAnimationFrame(gameLoop);
}

 gameLoop();
  
  
 document.addEventListener("keydown",function(e){
   if(e.code==="Space" && player.grounded){
     player.velocityY=player.jumpPower;
     player.grounded=false;
   }
});

  document.addEventListener("keydown", function(e){
     if(e.code==="KeyR" && gameOver){
        location.reload();
     }
 });

document.addEventListener("keydown", function(e){
   if(e.code==="Space" && player.grounded){
      player.velocityY = player.jumpPower;
      player.grounded = false;
   }
});

canvas.addEventListener("touchstart", function(e){
   e.preventDefault();
   if(player.grounded && !gameOver){
      player.velocityY = player.jumpPower;
      player.grounded = false;
   }
}, { passive:false });

canvas.addEventListener("click", function(e){
   if(gameOver){
      location.reload();
   }
});


