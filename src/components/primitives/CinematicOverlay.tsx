import { useEffect, useRef } from 'react';

export function CinematicOverlay() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Dust particles animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: { x: number; y: number; size: number; speedX: number; speedY: number; opacity: number }[] = [];
    
    const initParticles = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      particles = [];
      const particleCount = Math.floor((window.innerWidth * window.innerHeight) / 15000); // Density
      
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 2 + 0.5,
          speedX: (Math.random() - 0.5) * 0.3,
          speedY: (Math.random() - 0.5) * 0.3 - 0.2, // Float slowly upwards
          opacity: Math.random() * 0.5 + 0.1
        });
      }
    };

    const drawParticles = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach((p) => {
        p.x += p.speedX;
        p.y += p.speedY;

        // Wrap around
        if (p.y < 0) p.y = canvas.height;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 245, 230, ${p.opacity * 0.6})`; // Warm dust color
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(drawParticles);
    };

    initParticles();
    drawParticles();

    window.addEventListener('resize', initParticles);
    return () => {
      window.removeEventListener('resize', initParticles);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[60] overflow-hidden mix-blend-screen opacity-70 transition-opacity duration-1000">
      
      {/* Light Leaks */}
      <div className="absolute -top-[20%] -left-[10%] w-[60%] h-[60%] bg-[#ff9a00] rounded-full blur-[120px] opacity-20 mix-blend-screen animate-pulse-slow"></div>
      <div className="absolute top-[40%] -right-[20%] w-[70%] h-[70%] bg-[#ff3300] rounded-full blur-[150px] opacity-10 mix-blend-screen animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
      <div className="absolute -bottom-[20%] left-[20%] w-[50%] h-[50%] bg-[#ffcc00] rounded-full blur-[100px] opacity-15 mix-blend-screen animate-pulse-slow" style={{ animationDelay: '4s' }}></div>
      
      {/* Film Grain (SVG Noise) */}
      <div 
        className="absolute inset-0 opacity-[0.15] mix-blend-overlay pointer-events-none"
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}
      ></div>

      {/* Dust Particles Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none"></canvas>
    </div>
  );
}
