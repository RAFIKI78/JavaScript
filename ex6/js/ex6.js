let canvas = document.getElementById("canvas");
let ctx = canvas.getContext("2d");
// fillRect(posX, posY, width, height); --> Rectangle
ctx.fillStyle = "Red";
ctx.fillRect(100, 90, 80, 55);

ctx.fillStyle = "Black";
ctx.fillRect(110, 100, 20, 15);
ctx.fillRect(150, 100, 20, 15);
ctx.fillRect(134, 120, 15, 25);

// Triangle
ctx.beginPath();
ctx.moveTo(140, 60);
ctx.lineTo(90, 90);
ctx.lineTo(190, 90);
ctx.closePath();

// Relleno
ctx.fillStyle = "#60a5fa";
ctx.fill();

// Triangle blanc
ctx.fillStyle = "white";
ctx.fillRect(115, 75, 50, 15);

// Fiquem un text
ctx.font = "7px Arial";
ctx.fillStyle = "black";
ctx.fillText("KAME HOUSE", 116, 85);

// Fiquem un cercle
ctx.beginPath();
// 
ctx.arc(250, 25, 22, 0, Math.PI * 2);

// Pintem el cercle
ctx.fillStyle = "Yellow";
ctx.fill();

// Antena
ctx.fillStyle = "Black";
ctx.fillRect(139, 36, 2, 25)
//Cercle antena
ctx.beginPath();
ctx.arc(140, 35, 2, 0, Math.PI * 2);
ctx.fillStyle = "Black";
ctx.fill();

// Arbres
ctx.fillStyle = "#BA834E";
ctx.fillRect(40, 95, 6, 50)
ctx.beginPath();
ctx.arc(43, 95, 18, Math.PI, 0);
ctx.fillStyle = "Green";
ctx.fill();

ctx.fillStyle = "#BA834E";
ctx.fillRect(240, 95, 6, 50)
ctx.beginPath();
ctx.arc(243, 95, 18, Math.PI, 0);
ctx.fillStyle = "Green";
ctx.fill();

