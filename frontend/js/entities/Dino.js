class Dino {
    constructor(canvas, groundY) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.groundY = groundY;
        
        this.width = 50;
        this.height = 60;
        this.x = 80;
        this.y = groundY - this.height;
        this.velocityY = 0;
        this.isJumping = false;
        this.isDucking = false;
        
        this.animationFrame = 0;
        this.animationSpeed = 0.15;
    }
    
    jump() {
        if (!this.isJumping) {
            this.velocityY = Physics.jump();
            this.isJumping = true;
        }
    }
    
    duck() {
        this.isDucking = true;
    }
    
    stopDuck() {
        this.isDucking = false;
    }
    
    update() {
        // Apply gravity
        this.velocityY = Physics.applyGravity(this.velocityY);
        this.y += this.velocityY;
        
        // Ground collision
        if (this.y + this.height >= this.groundY) {
            this.y = this.groundY - this.height;
            this.velocityY = 0;
            this.isJumping = false;
        }
        
        // Update animation
        this.animationFrame += this.animationSpeed;
    }
    
    draw() {
        this.ctx.save();
        
        const currentHeight = this.isDucking ? this.height * 0.6 : this.height;
        const offsetY = this.isDucking ? this.height * 0.4 : 0;
        
        // Draw pixelated T-Rex
        this.ctx.fillStyle = '#2c3e50';
        
        // Body
        this.ctx.fillRect(this.x + 10, this.y + offsetY + 15, 30, 25);
        
        // Head
        this.ctx.fillRect(this.x + 5, this.y + offsetY + 10, 20, 20);
        
        // Eye
        this.ctx.fillStyle = '#fff';
        this.ctx.fillRect(this.x + 8, this.y + offsetY + 15, 4, 4);
        this.ctx.fillStyle = '#000';
        this.ctx.fillRect(this.x + 9, this.y + offsetY + 16, 2, 2);
        
        // Legs (animated)
        const legOffset = Math.floor(this.animationFrame) % 2 === 0 ? 0 : 5;
        this.ctx.fillStyle = '#2c3e50';
        
        if (!this.isDucking) {
            // Front leg
            this.ctx.fillRect(this.x + 15, this.y + 40, 8, 20);
            // Back leg
            this.ctx.fillRect(this.x + 30 + legOffset, this.y + 40, 8, 20);
        } else {
            // Ducking legs
            this.ctx.fillRect(this.x + 15, this.y + offsetY + 35, 8, 10);
            this.ctx.fillRect(this.x + 30, this.y + offsetY + 35, 8, 10);
        }
        
        // Tail
        this.ctx.fillRect(this.x + 40, this.y + offsetY + 20, 10, 8);
        
        this.ctx.restore();
    }
    
    getCollisionBox() {
        const currentHeight = this.isDucking ? this.height * 0.6 : this.height;
        const offsetY = this.isDucking ? this.height * 0.4 : 0;
        
        return Collision.getCollisionBox(
            this.x + 5,
            this.y + offsetY + 10,
            this.width - 10,
            currentHeight - 10
        );
    }
    
    reset() {
        this.y = this.groundY - this.height;
        this.velocityY = 0;
        this.isJumping = false;
        this.isDucking = false;
        this.animationFrame = 0;
    }
}

