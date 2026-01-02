class GameState {
  constructor() {
    this.highScore = 0;
    this.currentScore = 0;
    this.gameSpeed = 1;
    this.createdAt = Date.now();
  }

  updateHighScore(score) {
    this.currentScore = score;
    if (score > this.highScore) {
      this.highScore = score;
    }
  }

  getHighScore() {
    return this.highScore;
  }

  getCurrentScore() {
    return this.currentScore;
  }

  setGameSpeed(speed) {
    this.gameSpeed = Math.max(0.5, Math.min(3, speed));
  }

  getGameSpeed() {
    return this.gameSpeed;
  }

  getState() {
    return {
      highScore: this.highScore,
      currentScore: this.currentScore,
      gameSpeed: this.gameSpeed
    };
  }
}

module.exports = GameState;

