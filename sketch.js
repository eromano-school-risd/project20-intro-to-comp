let s;
let m;
let h;


function setup() {
  createCanvas(400, 400);
  
}

function draw() {
  background(220);
  
  translate(width/2, height/2)
  
  s = second();
  sM = map(s, 0, 59, 0, 255);
  
  m = minute();
  mM = map(m, 0, 59, 100, 300);
  
  h = hour();
  hM = map(h % 12, 0, 12, 200, 400);
  
  
  textSize(sM)
  fill(0,200,0,100)
  textAlign(CENTER,CENTER)
  text(s, 0, 0)
  
  textSize(mM)
  fill(0,0,200,100)
  textAlign(CENTER,CENTER)
  text(m, 0, 0)
  
  textSize(hM)
  fill(200,0,0,100)
  textAlign(CENTER,CENTER)
  text(h, 0, 0)
 
 
}