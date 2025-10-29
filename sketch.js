let x, y, d, r, g, b, xDir, yDir, speed, angle, aSpeed;


function setup() {
// Create a canvas that fills the entire browser window
createCanvas(windowWidth, windowHeight);

angleMode(DEGREES);

x = random(width);
y = random(height);
d = random(30,100);

xDir = random(-1,1);
yDir = random(-1,1);

speed = 3;

r = 242;
g = 193;
b = 58;

angle = 0;
aSpeed = 5;

}

function draw() {
background(90,105,157,10);

d = sinMap(5,15);

r = sinMap(20,255);
g = sinMap(100,150);
b = sinMap(50,50);


display(r,g,b);
keepInCanvas();
update(speed);

angle += aSpeed;
}




//////----------MY FUNCTIONS----///////

function display(cR, cG, cB){
let numShapes = 4;
fill(cR,cG,cB);

for (i = numShapes; i > 0; i--)
{
    circle(x*i,y+5,d-i);
    let offsetX =1;
    let offsetY =2;
    let offsetD =5;
    fill ('red');
}

}

function keepInCanvas(){

/// keep inside bounds
if ((x > width)||(x < 0))
{
xDir = -xDir;
}
if ((y > height)||(y < 0))
{
yDir = -yDir;
}
}

function update(s){

x += xDir*s;
y += yDir*s;

}

function sinMap(start2,stop2){
let myMap;

myMap = map(sin(angle),-1,1,start2,stop2);

return myMap;
}


