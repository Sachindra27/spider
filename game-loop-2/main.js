import Box from "./box.js";

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const randomX = Math.random() * (500 - 100);
const randomY = Math.random() * (500 - 100);
const box = new Box(ctx, randomX, randomY);


const boxes =[]
for(let i=0; i<10; i++){
    const randomX = Math.random() * (500 - 100);
    const randomY = Math.random() * (500 - 100);
    boxes.push(new Box(ctx, randomX, randomY));
}

function loop(){
    requestAnimationFrame(loop);
    ctx.clearRect(0,0,500,500);

    for(let i =0; i<boxes.length; i++){
        boxes[i].update();
        boxes[i].draw();
    }

}
loop();