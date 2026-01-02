class Game {
    constructor() {
        this.canvas = document.getElementById('game-canvas');
        this.ctx = this.canvas.getContext('2d');
        this.setupCanvas();
        
        this.background = new Background(this.canvas);
        this.dino = new Dino(this.canvas, this.background.getGroundY());
        this.obstacles = [];
        
        this.gameState = 'start'; // start, playing, gameover
        this.score = 0;
        this.highScore = 0;
        this.gameSpeed = 1;
        this.obstacleTimer = 0;
        this.obstacleInterval = 120;
        
        this.sessionId = `session_${Date.now()}`;
        
        this.setupEventListeners();
        this.initGame();
        this.gameLoop();
    }
    
    setupCanvas() {
        this.canvas.width = 800;
        this.canvas.height = 400;
    }
    
    setupEventListeners() {
        document.addEventListener('keydown', (e) => {
            if (e.code === 'Space' || e.key === ' ') {
                e.preventDefault();
                this.handleSpaceKey();
            } else if (e.key === 'ArrowDown') {
                e.preventDefault();
                if (this.gameState === 'playing') {
                    this.dino.duck();
                }
            }
        });
        
        document.addEventListener('keyup', (e) => {
            if (e.key === 'ArrowDown') {
                this.dino.stopDuck();
            }
        });
    }
    
    handleSpaceKey() {
        if (this.gameState === 'start') {
            this.startGame();
        } else if (this.gameState === 'playing') {
            this.dino.jump();
        } else if (this.gameState === 'gameover') {
            this.restartGame();
        }
    }
    
    async initGame() {
        try {
            // Initialize game session with backend
            const response = await fetch('http://localhost:3000/api/game/session', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ sessionId: this.sessionId })
            });
            
            const data = await response.json();
            this.highScore = data.gameState.highScore || 0;
            this.updateScoreDisplay();
        } catch (error) {
            console.warn('Backend not available, running in offline mode');
            this.highScore = parseInt(localStorage.getItem('dinoHighScore') || '0');
            this.updateScoreDisplay();
        }
    }
    
    startGame() {
        this.gameState = 'playing';
        document.getElementById('start-overlay').classList.add('hidden');
        this.score = 0;
        this.gameSpeed = 1;
        this.obstacles = [];
        this.obstacleTimer = 0;
        this.dino.reset();
    }
    
    restartGame() {
        this.startGame();
        document.getElementById('game-over-overlay').classList.add('hidden');
    }
    
    update() {
        if (this.gameState !== 'playing') return;
        
        // Update entities
        this.background.update(this.gameSpeed);
        this.dino.update();
        
        // Update obstacles
        this.obstacles.forEach(obstacle => obstacle.update(this.gameSpeed));
        this.obstacles = this.obstacles.filter(obstacle => !obstacle.isOffScreen());
        
        // Spawn obstacles
        this.obstacleTimer++;
        if (this.obstacleTimer >= this.obstacleInterval) {
            this.spawnObstacle();
            this.obstacleTimer = 0;
            // Decrease interval as game progresses (increase difficulty)
            this.obstacleInterval = Math.max(60, this.obstacleInterval - 0.5);
        }
        
        // Check collisions
        this.checkCollisions();
        
        // Update score
        this.score += 0.1 * this.gameSpeed;
        this.updateScoreDisplay();
        
        // Increase game speed gradually
        this.gameSpeed = Math.min(2.5, 1 + this.score / 1000);
    }
    
    spawnObstacle() {
        const lastObstacle = this.obstacles[this.obstacles.length - 1];
        const minDistance = 200;
        const startX = lastObstacle && lastObstacle.x > this.canvas.width - minDistance
            ? lastObstacle.x + minDistance
            : this.canvas.width;
        
        this.obstacles.push(new Obstacle(this.canvas, this.background.getGroundY(), startX));
    }
    
    checkCollisions() {
        const dinoBox = this.dino.getCollisionBox();
        
        for (let obstacle of this.obstacles) {
            const obstacleBox = obstacle.getCollisionBox();
            if (Collision.checkRectCollision(dinoBox, obstacleBox)) {
                this.gameOver();
                break;
            }
        }
    }
    
    async gameOver() {
        this.gameState = 'gameover';
        const finalScore = Math.floor(this.score);
        
        document.getElementById('final-score').textContent = finalScore;
        document.getElementById('game-over-overlay').classList.remove('hidden');
        
        // Save score to backend
        try {
            await fetch('http://localhost:3000/api/game/score', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    sessionId: this.sessionId,
                    score: finalScore
                })
            });
            
            // Update high score from backend response
            const response = await fetch(`http://localhost:3000/api/game/highscore/${this.sessionId}`);
            const data = await response.json();
            this.highScore = data.highScore || this.highScore;
        } catch (error) {
            // Fallback to localStorage
            if (finalScore > this.highScore) {
                this.highScore = finalScore;
                localStorage.setItem('dinoHighScore', this.highScore.toString());
            }
        }
        
        this.updateScoreDisplay();
    }
    
    updateScoreDisplay() {
        document.getElementById('current-score').textContent = Math.floor(this.score);
        document.getElementById('high-score').textContent = this.highScore;
    }
    
    draw() {
        // Clear canvas
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Draw background
        this.background.draw();
        
        // Draw obstacles
        this.obstacles.forEach(obstacle => obstacle.draw());
        
        // Draw dino
        this.dino.draw();
    }
    
    gameLoop() {
        this.update();
        this.draw();
        requestAnimationFrame(() => this.gameLoop());
    }
}

// Initialize game when page loads
window.addEventListener('load', () => {
    new Game();
});

