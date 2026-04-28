// Hero Abstract Orbital System
class AbstractOrbitalSystem {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) return;
        this.ctx = this.canvas.getContext('2d');
        
        this.particles = [];
        this.nodes = [];
        this.numNodes = 6;
        
        this.init();
        this.animate();
        
        window.addEventListener('resize', () => this.resize());
    }
    
    init() {
        this.resize();
        // Create subtle background particles
        for(let i=0; i<50; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                size: Math.random() * 1.5,
                speedY: (Math.random() - 0.5) * 0.5,
                opacity: Math.random() * 0.5
            });
        }
        
        // Create abstract orbital nodes
        for(let i=0; i<this.numNodes; i++) {
            this.nodes.push({
                angle: (Math.PI * 2 / this.numNodes) * i,
                radius: 150 + Math.random() * 200,
                speed: 0.001 + Math.random() * 0.002,
                size: 2 + Math.random() * 3
            });
        }
    }
    
    resize() {
        const parent = this.canvas.parentElement;
        this.canvas.width = parent.clientWidth;
        this.canvas.height = parent.clientHeight;
        this.centerX = this.canvas.width * 0.7; // Offset to right
        this.centerY = this.canvas.height * 0.5;
    }
    
    animate() {
        requestAnimationFrame(() => this.animate());
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Draw grid
        this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
        this.ctx.lineWidth = 1;
        
        // Update & Draw Nodes
        this.nodes.forEach((node, i) => {
            node.angle += node.speed;
            
            // Isometric math
            const x = this.centerX + Math.cos(node.angle) * node.radius;
            const y = this.centerY + Math.sin(node.angle) * (node.radius * 0.5);
            
            // Draw Orbit line
            this.ctx.beginPath();
            this.ctx.ellipse(this.centerX, this.centerY, node.radius, node.radius * 0.5, 0, 0, Math.PI * 2);
            this.ctx.strokeStyle = 'rgba(0, 229, 255, 0.05)';
            this.ctx.stroke();
            
            // Draw connection to center
            this.ctx.beginPath();
            this.ctx.moveTo(this.centerX, this.centerY);
            this.ctx.lineTo(x, y);
            this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
            this.ctx.stroke();
            
            // Draw node dot
            this.ctx.beginPath();
            this.ctx.arc(x, y, node.size, 0, Math.PI * 2);
            this.ctx.fillStyle = i % 2 === 0 ? '#00e5ff' : '#651fff';
            this.ctx.fill();
            
            // Glow
            this.ctx.shadowBlur = 10;
            this.ctx.shadowColor = this.ctx.fillStyle;
            this.ctx.fill();
            this.ctx.shadowBlur = 0;
        });
        
        // Draw Center
        this.ctx.beginPath();
        this.ctx.arc(this.centerX, this.centerY, 4, 0, Math.PI * 2);
        this.ctx.fillStyle = '#ffffff';
        this.ctx.fill();
    }
}

// Aether Lab Waveform Generator
class WaveformVisualizer {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) return;
        this.ctx = this.canvas.getContext('2d');
        this.time = 0;
        this.isAnomaly = false;
        
        this.init();
        this.animate();
        window.addEventListener('resize', () => this.resize());
        
        // ScrollTrigger to induce anomaly
        gsap.to(this, {
            scrollTrigger: {
                trigger: ".aether-lab",
                start: "top center",
                onEnter: () => this.isAnomaly = true,
                onLeaveBack: () => this.isAnomaly = false
            }
        });
    }
    
    init() {
        this.resize();
    }
    
    resize() {
        const parent = this.canvas.parentElement;
        this.canvas.width = parent.clientWidth;
        this.canvas.height = parent.clientHeight;
    }
    
    animate() {
        requestAnimationFrame(() => this.animate());
        this.time += 0.05;
        
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.ctx.beginPath();
        
        const centerY = this.canvas.height / 2;
        const amplitudeBase = 15;
        const anomalyMultiplier = this.isAnomaly ? 3 : 1;
        
        for(let x = 0; x < this.canvas.width; x++) {
            // Complex wave function
            let y = Math.sin(x * 0.02 + this.time) * amplitudeBase;
            y += Math.sin(x * 0.05 - this.time * 1.5) * (amplitudeBase * 0.5);
            
            // Add noise if anomaly
            if (this.isAnomaly && x > this.canvas.width * 0.4 && x < this.canvas.width * 0.8) {
                y += (Math.random() - 0.5) * 40;
                document.getElementById('ehi-val').innerText = 'EHI: 4.82 [ANOMALY]';
                document.getElementById('ehi-val').style.color = '#ff0055';
            } else if (!this.isAnomaly) {
                document.getElementById('ehi-val').innerText = 'EHI: 0.94 [NOMINAL]';
                document.getElementById('ehi-val').style.color = 'var(--accent-cyan)';
            }
            
            if(x === 0) this.ctx.moveTo(x, centerY + y);
            else this.ctx.lineTo(x, centerY + y);
        }
        
        this.ctx.strokeStyle = this.isAnomaly ? '#ff0055' : '#00e5ff';
        this.ctx.lineWidth = 2;
        this.ctx.stroke();
    }
}

window.AbstractOrbitalSystem = AbstractOrbitalSystem;
window.WaveformVisualizer = WaveformVisualizer;
