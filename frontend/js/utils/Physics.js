class Physics {
    static GRAVITY = 0.8;
    static JUMP_STRENGTH = -15;
    static GROUND_FRICTION = 0.9;
    
    static applyGravity(velocity) {
        return velocity + Physics.GRAVITY;
    }
    
    static jump() {
        return Physics.JUMP_STRENGTH;
    }
    
    static applyFriction(velocity) {
        return velocity * Physics.GROUND_FRICTION;
    }
    
    static isOnGround(y, groundY, height) {
        return y + height >= groundY;
    }
}

