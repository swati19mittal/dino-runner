class Background {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.trees = [];
        this.clouds = [];
        this.grass = [];
        this.sunRays = [];
        this.groundY = canvas.height - 50;
        this.scrollSpeed = 2;
        this.parallaxLayers = 4; // Back trees, mid trees, front trees, grass
        
        this.initTrees();
        this.initClouds();
        this.initGrass();
        this.initSunRays();
    }
    
    initTrees() {
        // Create multiple tree layers for parallax effect
        for (let layer = 0; layer < 3; layer++) {
            const trees = [];
            const count = layer === 0 ? 8 : layer === 1 ? 6 : 4; // More trees in back
            const baseHeight = layer === 0 ? 120 : layer === 1 ? 180 : 250; // Taller in front
            const baseWidth = layer === 0 ? 40 : layer === 1 ? 60 : 80;
            const speed = this.scrollSpeed * (layer === 0 ? 0.2 : layer === 1 ? 0.5 : 0.8);
            
            for (let i = 0; i < count; i++) {
                trees.push({
                    x: (this.canvas.width / count) * i + Math.random() * 100,
                    baseY: this.groundY,
                    height: baseHeight + Math.random() * 40,
                    trunkWidth: baseWidth * 0.15 + Math.random() * 5,
                    foliageWidth: baseWidth + Math.random() * 30,
                    foliageHeight: baseHeight * 0.6 + Math.random() * 20,
                    speed: speed,
                    layer: layer,
                    color: layer === 0 ? '#2d5016' : layer === 1 ? '#3d6026' : '#4d7036',
                    trunkColor: layer === 0 ? '#5d4037' : layer === 1 ? '#6d5037' : '#7d6047'
                });
            }
            this.trees.push(trees);
        }
    }
    
    initClouds() {
        for (let i = 0; i < 4; i++) {
            this.clouds.push({
                x: Math.random() * this.canvas.width * 2,
                y: 30 + Math.random() * 80,
                width: 100 + Math.random() * 80,
                height: 50 + Math.random() * 40,
                speed: 0.3 + Math.random() * 0.4,
                opacity: 0.6 + Math.random() * 0.2
            });
        }
    }
    
    initGrass() {
        for (let i = 0; i < 200; i++) {
            this.grass.push({
                x: Math.random() * this.canvas.width * 2,
                y: this.groundY + Math.random() * 10,
                height: 3 + Math.random() * 5,
                width: 1,
                speed: this.scrollSpeed * 1.2
            });
        }
    }
    
    initSunRays() {
        // Create sun rays filtering through trees
        for (let i = 0; i < 3; i++) {
            this.sunRays.push({
                x: 100 + i * 250,
                width: 30 + Math.random() * 20,
                opacity: 0.1 + Math.random() * 0.1,
                speed: this.scrollSpeed * 0.3
            });
        }
    }
    
    update(gameSpeed) {
        // Update trees with parallax
        this.trees.forEach((layer, layerIndex) => {
            layer.forEach(tree => {
                tree.x -= tree.speed * gameSpeed;
                if (tree.x + tree.foliageWidth < 0) {
                    tree.x = this.canvas.width + Math.random() * 200;
                }
            });
        });
        
        // Update clouds
        this.clouds.forEach(cloud => {
            cloud.x -= cloud.speed * gameSpeed;
            if (cloud.x + cloud.width < 0) {
                cloud.x = this.canvas.width + Math.random() * 300;
            }
        });
        
        // Update grass
        this.grass.forEach(blade => {
            blade.x -= blade.speed * gameSpeed;
            if (blade.x < -10) {
                blade.x = this.canvas.width + Math.random() * 100;
            }
        });
        
        // Update sun rays
        this.sunRays.forEach(ray => {
            ray.x -= ray.speed * gameSpeed;
            if (ray.x + ray.width < 0) {
                ray.x = this.canvas.width + Math.random() * 300;
            }
        });
    }
    
    draw() {
        // Draw sky gradient (forest atmosphere - warmer, more golden)
        const gradient = this.ctx.createLinearGradient(0, 0, 0, this.groundY);
        gradient.addColorStop(0, '#87CEEB');
        gradient.addColorStop(0.3, '#98D8E8');
        gradient.addColorStop(0.6, '#B8E6D8');
        gradient.addColorStop(1, '#D4E8C8');
        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(0, 0, this.canvas.width, this.groundY);
        
        // Draw sun rays (light filtering through trees)
        this.sunRays.forEach(ray => {
            const rayGradient = this.ctx.createLinearGradient(ray.x, 0, ray.x + ray.width, 0);
            rayGradient.addColorStop(0, `rgba(255, 255, 200, 0)`);
            rayGradient.addColorStop(0.5, `rgba(255, 255, 200, ${ray.opacity})`);
            rayGradient.addColorStop(1, `rgba(255, 255, 200, 0)`);
            this.ctx.fillStyle = rayGradient;
            this.ctx.fillRect(ray.x, 0, ray.width, this.groundY);
        });
        
        // Draw clouds
        this.clouds.forEach(cloud => {
            this.ctx.fillStyle = `rgba(255, 255, 255, ${cloud.opacity})`;
            this.drawCloud(cloud.x, cloud.y, cloud.width, cloud.height);
        });
        
        // Draw trees (back to front for proper layering)
        this.trees.forEach((layer, layerIndex) => {
            layer.forEach(tree => {
                this.drawTree(tree);
            });
        });
        
        // Draw forest floor with texture
        this.drawForestFloor();
        
        // Draw grass
        this.drawGrass();
    }
    
    drawTree(tree) {
        const trunkX = tree.x + tree.foliageWidth / 2 - tree.trunkWidth / 2;
        const trunkY = tree.baseY - tree.height * 0.4;
        const trunkHeight = tree.height * 0.4;
        const foliageX = tree.x;
        const foliageY = tree.baseY - tree.height;
        
        // Draw trunk shadow
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
        this.ctx.fillRect(trunkX + 2, tree.baseY - 2, tree.trunkWidth, 5);
        
        // Draw trunk
        const trunkGradient = this.ctx.createLinearGradient(trunkX, trunkY, trunkX + tree.trunkWidth, trunkY);
        trunkGradient.addColorStop(0, this.darkenColor(tree.trunkColor, 0.2));
        trunkGradient.addColorStop(0.5, tree.trunkColor);
        trunkGradient.addColorStop(1, this.darkenColor(tree.trunkColor, 0.2));
        this.ctx.fillStyle = trunkGradient;
        this.ctx.fillRect(trunkX, trunkY, tree.trunkWidth, trunkHeight);
        
        // Draw trunk highlight
        this.ctx.fillStyle = this.lightenColor(tree.trunkColor, 0.3);
        this.ctx.fillRect(trunkX, trunkY, tree.trunkWidth * 0.3, trunkHeight);
        
        // Draw foliage (tree top) with multiple layers for depth
        this.drawFoliage(foliageX, foliageY, tree.foliageWidth, tree.foliageHeight, tree.color, tree.layer);
    }
    
    drawFoliage(x, y, width, height, baseColor, layer) {
        // Main foliage shape
        this.ctx.beginPath();
        this.ctx.ellipse(x + width / 2, y + height / 2, width / 2, height / 2, 0, 0, Math.PI * 2);
        
        // Create gradient for foliage
        const foliageGradient = this.ctx.createRadialGradient(
            x + width / 2, y + height / 2, 0,
            x + width / 2, y + height / 2, width / 2
        );
        foliageGradient.addColorStop(0, this.lightenColor(baseColor, 0.3));
        foliageGradient.addColorStop(0.5, baseColor);
        foliageGradient.addColorStop(1, this.darkenColor(baseColor, 0.3));
        
        this.ctx.fillStyle = foliageGradient;
        this.ctx.fill();
        
        // Add texture with smaller circles (leaves)
        this.ctx.fillStyle = this.darkenColor(baseColor, 0.1);
        for (let i = 0; i < 8; i++) {
            const leafX = x + width / 2 + (Math.random() - 0.5) * width * 0.8;
            const leafY = y + height / 2 + (Math.random() - 0.5) * height * 0.8;
            this.ctx.beginPath();
            this.ctx.arc(leafX, leafY, 3 + Math.random() * 3, 0, Math.PI * 2);
            this.ctx.fill();
        }
        
        // Add highlight
        this.ctx.fillStyle = this.lightenColor(baseColor, 0.4);
        this.ctx.beginPath();
        this.ctx.ellipse(x + width * 0.3, y + height * 0.3, width * 0.2, height * 0.2, 0, 0, Math.PI * 2);
        this.ctx.fill();
    }
    
    drawForestFloor() {
        // Base ground color (forest floor - darker, richer)
        const floorGradient = this.ctx.createLinearGradient(0, this.groundY, 0, this.canvas.height);
        floorGradient.addColorStop(0, '#5d4037');
        floorGradient.addColorStop(0.3, '#4e342e');
        floorGradient.addColorStop(1, '#3e2723');
        this.ctx.fillStyle = floorGradient;
        this.ctx.fillRect(0, this.groundY, this.canvas.width, this.canvas.height - this.groundY);
        
        // Add texture with random spots (leaves, dirt patches)
        for (let i = 0; i < 50; i++) {
            const spotX = (i * 20) % this.canvas.width;
            const spotY = this.groundY + Math.random() * 20;
            this.ctx.fillStyle = `rgba(${60 + Math.random() * 20}, ${40 + Math.random() * 20}, ${30 + Math.random() * 20}, 0.3)`;
            this.ctx.beginPath();
            this.ctx.arc(spotX, spotY, 2 + Math.random() * 3, 0, Math.PI * 2);
            this.ctx.fill();
        }
        
        // Ground line with shadow
        this.ctx.strokeStyle = '#3e2723';
        this.ctx.lineWidth = 3;
        this.ctx.beginPath();
        this.ctx.moveTo(0, this.groundY);
        this.ctx.lineTo(this.canvas.width, this.groundY);
        this.ctx.stroke();
        
        // Highlight line
        this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
        this.ctx.lineWidth = 1;
        this.ctx.beginPath();
        this.ctx.moveTo(0, this.groundY + 1);
        this.ctx.lineTo(this.canvas.width, this.groundY + 1);
        this.ctx.stroke();
    }
    
    drawGrass() {
        this.ctx.fillStyle = '#4a7c59';
        this.grass.forEach(blade => {
            this.ctx.fillRect(blade.x, blade.y, blade.width, -blade.height);
        });
    }
    
    drawCloud(x, y, width, height) {
        this.ctx.beginPath();
        this.ctx.arc(x, y, height / 2, 0, Math.PI * 2);
        this.ctx.arc(x + width * 0.3, y, height * 0.7, 0, Math.PI * 2);
        this.ctx.arc(x + width * 0.6, y, height * 0.6, 0, Math.PI * 2);
        this.ctx.arc(x + width, y, height / 2, 0, Math.PI * 2);
        this.ctx.fill();
    }
    
    // Helper functions for color manipulation
    lightenColor(color, amount) {
        const rgb = this.hexToRgb(color);
        if (!rgb) return color;
        return `rgb(${Math.min(255, rgb.r + amount * 50)}, ${Math.min(255, rgb.g + amount * 50)}, ${Math.min(255, rgb.b + amount * 50)})`;
    }
    
    darkenColor(color, amount) {
        const rgb = this.hexToRgb(color);
        if (!rgb) return color;
        return `rgb(${Math.max(0, rgb.r - amount * 50)}, ${Math.max(0, rgb.g - amount * 50)}, ${Math.max(0, rgb.b - amount * 50)})`;
    }
    
    hexToRgb(hex) {
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result ? {
            r: parseInt(result[1], 16),
            g: parseInt(result[2], 16),
            b: parseInt(result[3], 16)
        } : null;
    }
    
    getGroundY() {
        return this.groundY;
    }
}
