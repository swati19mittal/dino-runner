class Obstacle {
    constructor(canvas, groundY, x = null) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.groundY = groundY;
        
        this.width = 30;
        this.height = 40;
        this.x = x !== null ? x : canvas.width;
        this.y = groundY - this.height;
        this.speed = 4;
        this.type = Math.random() > 0.7 ? 'cactus' : 'rock';
    }
    
    update(gameSpeed) {
        this.x -= this.speed * gameSpeed;
    }
    
    draw() {
        this.ctx.save();
        
        if (this.type === 'cactus') {
            this.drawCactus();
        } else {
            this.drawRock();
        }
        
        this.ctx.restore();
    }
    
    drawCactus() {
        // Main body
        this.ctx.fillStyle = '#2d5016';
        this.ctx.fillRect(this.x + 10, this.y, 10, this.height);
        
        // Left arm
        this.ctx.fillRect(this.x, this.y + 10, 8, 15);
        
        // Right arm
        this.ctx.fillRect(this.x + 22, this.y + 15, 8, 12);
        
        // Top section
        this.ctx.fillRect(this.x + 8, this.y - 5, 14, 8);
    }
    
    drawRock() {
        // Main rock body
        this.ctx.fillStyle = '#5a5a5a';
        this.ctx.beginPath();
        this.ctx.arc(this.x + this.width / 2, this.y + this.height / 2, this.width / 2, 0, Math.PI * 2);
        this.ctx.fill();
        
        // Highlight
        this.ctx.fillStyle = '#7a7a7a';
        this.ctx.beginPath();
        this.ctx.arc(this.x + this.width / 2 - 3, this.y + this.height / 2 - 3, this.width / 4, 0, Math.PI * 2);
        this.ctx.fill();
    }
    
    getCollisionBox() {
        return Collision.getCollisionBox(this.x, this.y, this.width, this.height);
    }
    
    isOffScreen() {
        return this.x + this.width < 0;
    }
}

