/**
 * Cosmic Waitlist Landing Page Hero Section
 * Micro-particles drifting slowly in random directions against a pitch-black background
 */

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. GENTLE MICRO-PARTICLES BACKGROUND
  // ==========================================
  const canvas = document.getElementById('cosmic-canvas');
  const ctx = canvas.getContext('2d');

  let particlesArray = [];
  
  // Custom Particle blueprint
  class CosmicDust {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      // Ultra-fine crisp micro-dots (size 0.2px to 0.8px)
      this.size = Math.random() * 0.6 + 0.2;
      // Ultra-slow velocity vectors to avoid distracting readability
      this.vx = Math.random() * 0.08 - 0.04;
      this.vy = Math.random() * 0.08 - 0.04;
      // Crisp white translucent alpha range (0.5 to 0.9)
      this.alpha = Math.random() * 0.4 + 0.5;
      // Passive glow cycle offset
      this.glowPhase = Math.random() * Math.PI;
    }

    draw() {
      ctx.beginPath();
      // Apply soft glow intensity cycle
      const currentAlpha = this.alpha + Math.sin(this.glowPhase) * 0.12;
      ctx.fillStyle = `rgba(255, 255, 255, ${Math.max(0.2, currentAlpha)})`;
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.closePath();
      ctx.fill();
    }

    update() {
      // Gentle drift increments
      this.x += this.vx;
      this.y += this.vy;
      
      // Infinite canvas wrap-around bounds
      if (this.x < 0) this.x = canvas.width;
      if (this.x > canvas.width) this.x = 0;
      if (this.y < 0) this.y = canvas.height;
      if (this.y > canvas.height) this.y = 0;

      // Slowly increment glow phasing cycle
      this.glowPhase += 0.005;
    }
  }

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initParticles();
  }

  function initParticles() {
    particlesArray = [];
    // Low-density: Approx 1 particle per 25000 square pixels, capped at 50 particles max
    const densityCount = Math.min(Math.floor((canvas.width * canvas.height) / 25000), 50);
    
    for (let i = 0; i < densityCount; i++) {
      particlesArray.push(new CosmicDust());
    }
  }

  // Animation render loop
  function animate() {
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    for (let i = 0; i < particlesArray.length; i++) {
      particlesArray[i].update();
      particlesArray[i].draw();
    }
    
    requestAnimationFrame(animate);
  }

  // Event Listeners
  window.addEventListener('resize', resizeCanvas);
  
  // Initialize canvas grid specs
  resizeCanvas();
  animate();

});

// ==========================================
// 2. WAITLIST FORM CONFIRMATION LOGIC
// ==========================================
function handleWaitlistSubmit() {
  const form = document.getElementById('waitlist-form');
  const successIndicator = document.getElementById('waitlist-success');
  
  // Transition styles
  form.style.opacity = '0';
  form.style.transform = 'scale(0.95)';
  
  setTimeout(() => {
    form.style.display = 'none';
    successIndicator.style.display = 'inline-flex';
  }, 400);
}
