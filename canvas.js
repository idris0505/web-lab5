const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');


ctx.beginPath();
ctx.arc(200, 200, 100, 0, Math.PI * 2);
ctx.fillStyle = 'yellow';
ctx.fill();
ctx.stroke();


ctx.beginPath();
ctx.arc(160, 170, 10, 0, Math.PI * 2);
ctx.fillStyle = 'black';
ctx.fill();


ctx.beginPath();
ctx.arc(240, 170, 10, 0, Math.PI * 2);
ctx.fill();


ctx.beginPath();
ctx.arc(200, 200, 60, 0.7, Math.PI/1.3); 
ctx.stroke();

ctx.beginPath();
ctx.moveTo(200, 200);
ctx.lineTo(200, 230);
ctx.lineWidth = 1;
ctx.strokeStyle = 'black';
ctx.stroke();

ctx.font = '20px Arial';
ctx.fillText('The Canvas brought me to life!', 50, 350);