const directions =[1,-1];

class Box {
  constructor(ctx, x, y) {
    this.ctx = ctx;
    this.position = {
      x: x,
      y: y,
    };

    this.size = {
      width: 100,
      height: 100,
    };

    // this.color = "red";
    this.speed = 0.5;
    this.direction = {
      x: directions[Math.floor(Math.random() * directions.length)],
      y: directions[Math.floor(Math.random() * directions.length)],
  
    };

    this.image = new Image();
    this.image.src = "spider.png";
  }

  draw() {
    this.ctx.beginPath();
    this.ctx.drawImage(
      this.image,
      this.position.x,
      this.position.y,
      this.size.width,
      this.size.height
    );
    // this.ctx.fillStyle = this.color;
    // this.ctx.fill();
  }

  update() {
    this.checkBorderCollision();
    // write code here during class
    this.position.x = this.position.x + 2 * this.speed * this.direction.x ;
    this.position.y = this.position.y + 2 * this.speed * this.direction.y;
  }

  checkBorderCollision() {
  // Right wall
  if (this.position.x + this.size.width >= 500) {
    this.direction.x = -1;
  }
  // Left wall
  else if (this.position.x <= 0) {
    this.direction.x = 1;
  }

  // Bottom wall
  if (this.position.y + this.size.height >= 500) {
    this.direction.y = -1;
  }
  // Top wall
  else if (this.position.y <= 0) {
    this.direction.y = 1;
  }
}

}

export default Box;
