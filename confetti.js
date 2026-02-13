class Confetti {
    constructor() {
        this.canvas = document.getElementById('confetti');
        this.ctx = this.canvas.getContext('2d');
        this.confetti = [];
        this.animationId = null;
        
        this.resizeCanvas();
        window.addEventListener('resize', () => this.resizeCanvas());
        
        this.createConfetti();
        this.animate();
    }
    
    resizeCanvas() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }
    
    createConfetti() {
        for (let i = 0; i < 100; i++) {
            this.confetti.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height - this.canvas.height,
                vx: (Math.random() - 0.5) * 2,
                vy: Math.random() * 3 + 2,
                size: Math.random() * 8 + 4,
                rotation: Math.random() * Math.PI * 2,
                rotationSpeed: (Math.random() - 0.5) * 0.2,
                type: Math.random() > 0.5 ? 'heart' : 'square',
                color: this.getRandomColor()
            });
        }
    }
    
    getRandomColor() {
        const colors = ['#FF1744', '#FF5252', '#FF6E40', '#FF9800', '#FFC107', '#FFD54F', '#FFEB3B'];
        return colors[Math.floor(Math.random() * colors.length)];
    }
    
    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.confetti.forEach((piece, index) => {
            // Update position
            piece.x += piece.vx;
            piece.y += piece.vy;
            piece.rotation += piece.rotationSpeed;
            
            // Add gravity
            piece.vy += 0.1;
            
            // Add air resistance
            piece.vx *= 0.99;
            
            // Remove if off screen
            if (piece.y > this.canvas.height) {
                this.confetti.splice(index, 1);
            } else {
                this.drawConfetti(piece);
            }
        });
        
        // Create more confetti if needed
        if (this.confetti.length < 100) {
            this.confetti.push({
                x: Math.random() * this.canvas.width,
                y: -10,
                vx: (Math.random() - 0.5) * 2,
                vy: Math.random() * 3 + 2,
                size: Math.random() * 8 + 4,
                rotation: Math.random() * Math.PI * 2,
                rotationSpeed: (Math.random() - 0.5) * 0.2,
                type: Math.random() > 0.5 ? 'heart' : 'square',
                color: this.getRandomColor()
            });
        }
        
        if (this.confetti.length > 0) {
            this.animationId = requestAnimationFrame(() => this.animate());
        }
    }
    
    drawConfetti(piece) {
        this.ctx.save();
        this.ctx.translate(piece.x, piece.y);
        this.ctx.rotate(piece.rotation);
        
        this.ctx.fillStyle = piece.color;
        
        if (piece.type === 'heart') {
            this.drawHeart(0, 0, piece.size / 2);
        } else {
            this.ctx.fillRect(-piece.size / 2, -piece.size / 2, piece.size, piece.size);
        }
        
        this.ctx.restore();
    }
    
    drawHeart(x, y, size) {
        this.ctx.beginPath();
        this.ctx.moveTo(x, y + size / 2);
        this.ctx.bezierCurveTo(x - size, y - size / 2, x - size * 1.5, y + size / 2, x, y + size * 1.5);
        this.ctx.bezierCurveTo(x + size * 1.5, y + size / 2, x + size, y - size / 2, x, y + size / 2);
        this.ctx.fill();
    }
}

// Initialize confetti animation when page loads
window.addEventListener('load', () => {
    new Confetti();
});
