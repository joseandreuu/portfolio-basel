// 3D Orbital Node System
class OrbitalSystem {
    constructor(containerId, canvasId) {
        this.container = document.getElementById(containerId);
        this.canvas = document.getElementById(canvasId);
        
        if (!this.container || !this.canvas) return;
        
        this.ctx = this.canvas.getContext('2d');
        
        
        // 5 Nodes: Strategy (Center) + 4/5 Orbiting
        this.nodes = [
            { id: 'strategy', label: 'Product Strategy', desc: 'Central positioning & narrative', x: 0, y: 0, radius: 0, angle: 0, speed: 0, isCenter: true },
            { id: 'growth', label: 'Growth Intelligence', desc: 'Analytics & acquisition loops', x: 0, y: 0, radius: 100, angle: 0, speed: 0.005 },
            { id: 'web', label: 'Web Systems', desc: 'Frontend architecture & deployment', x: 0, y: 0, radius: 150, angle: Math.PI / 2.5, speed: 0.004 },
            { id: 'cyber', label: 'Cybersecurity', desc: 'Compliance & B2B messaging', x: 0, y: 0, radius: 200, angle: Math.PI, speed: 0.003 },
            { id: 'ops', label: 'Business Ops', desc: 'Operational reality & processes', x: 0, y: 0, radius: 250, angle: Math.PI * 1.5, speed: 0.002 },
            { id: 'aether', label: 'Deep-Tech / Aether', desc: 'Signal intelligence & research', x: 0, y: 0, radius: 300, angle: Math.PI * 1.8, speed: 0.0015 }
        ];
        
        this.domNodes = {};
        this.centerX = 0;
        this.centerY = 0;
        
        this.init();
        this.animate();
        
        window.addEventListener('resize', () => this.resize());
    }
    
    init() {
        this.resize();
        
        // Create DOM elements for nodes
        this.nodes.forEach(node => {
            const el = document.createElement('div');
            el.className = `orbital-node ${node.isCenter ? 'node-center' : ''}`;
            el.innerHTML = `
                ${node.label}
                ${!node.isCenter ? `<div class="node-desc">${node.desc}</div>` : ''}
            `;
            
            // Pulse animation for outer nodes
            if (!node.isCenter) {
                gsap.to(el, {
                    scale: 1.05,
                    duration: 1 + Math.random(),
                    repeat: -1,
                    yoyo: true,
                    ease: "sine.inOut"
                });
            }
            
            this.container.appendChild(el);
            this.domNodes[node.id] = el;
        });
    }
    
    resize() {
        const parent = this.canvas.parentElement;
        this.canvas.width = parent.clientWidth;
        this.canvas.height = parent.clientHeight;
        this.centerX = this.canvas.width / 2;
        this.centerY = this.canvas.height / 2;
    }
    
    animate() {
        requestAnimationFrame(() => this.animate());
        
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Draw Orbits
        this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
        this.ctx.lineWidth = 1;
        [100, 150, 200, 250, 300].forEach(r => {
            this.ctx.beginPath();
            // Create a slight isometric perspective
            this.ctx.ellipse(this.centerX, this.centerY, r, r * 0.5, 0, 0, Math.PI * 2);
            this.ctx.stroke();
        });
        
        // Update Node Positions & Draw Lines
        this.nodes.forEach(node => {
            if (!node.isCenter) {
                node.angle += node.speed;
                // Isometric projection
                node.x = this.centerX + Math.cos(node.angle) * node.radius;
                node.y = this.centerY + Math.sin(node.angle) * (node.radius * 0.5);
                
                // Draw connecting line to center
                this.ctx.beginPath();
                this.ctx.strokeStyle = `rgba(0, 240, 255, 0.1)`;
                this.ctx.moveTo(this.centerX, this.centerY);
                this.ctx.lineTo(node.x, node.y);
                this.ctx.stroke();
                
                // Draw animated signal on the line
                const signalProgress = (Date.now() % 3000) / 3000;
                const sx = this.centerX + (node.x - this.centerX) * signalProgress;
                const sy = this.centerY + (node.y - this.centerY) * signalProgress;
                
                this.ctx.beginPath();
                this.ctx.fillStyle = '#00f0ff';
                this.ctx.arc(sx, sy, 1.5, 0, Math.PI * 2);
                this.ctx.fill();
            } else {
                node.x = this.centerX;
                node.y = this.centerY;
            }
            
            // Update DOM element position
            const el = this.domNodes[node.id];
            if (el) {
                el.style.left = `${node.x}px`;
                el.style.top = `${node.y}px`;
                
                // Pseudo-3D Z-index
                el.style.zIndex = Math.floor(node.y);
                
                // Scale based on Y position (depth)
                if (!node.isCenter) {
                    const depthScale = 0.8 + (Math.sin(node.angle) + 1) * 0.2;
                    el.style.transform = `translate(-50%, -50%) scale(${depthScale})`;
                }
            }
        });
    }
}

// Export for main.js
window.OrbitalSystem = OrbitalSystem;
