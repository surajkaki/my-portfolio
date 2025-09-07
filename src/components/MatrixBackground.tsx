import { useEffect, useRef } from 'react';

const MatrixBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Matrix characters
    const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
    const charArray = chars.split('');

    // Theme: switch between 'green' and 'blue'
    const theme: 'green' | 'blue' = 'green';
    const colorRGB = theme === 'blue' ? '80, 200, 255' : '0, 255, 140'; // neon blue or neon green

    const fontSize = 16;
    const columns = Math.floor(canvas.width / fontSize);
    const drops: number[] = [];

    // Initialize drops
    for (let i = 0; i < columns; i++) {
      drops[i] = Math.random() * canvas.height;
    }

    const draw = () => {
      // Semi-transparent background for trail effect (slightly darker for better glow)
      ctx.fillStyle = 'rgba(5, 10, 15, 0.08)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const char = charArray[Math.floor(Math.random() * charArray.length)];
        
        // Neon color with glow; opacity based on drop position
        const opacity = Math.max(0.2, 1 - (drops[i] / canvas.height));
        ctx.fillStyle = `rgba(${colorRGB}, ${opacity})`;
        ctx.shadowBlur = 12;
        ctx.shadowColor = `rgba(${colorRGB}, ${opacity})`;
        
        ctx.fillText(char, i * fontSize, drops[i]);

        // Reset drop when it reaches bottom
        if (drops[i] > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }

        drops[i] += fontSize;
      }
    };

    const interval = setInterval(draw, 40);

    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 opacity-60"
      style={{ background: 'transparent' }}
    />
  );
};

export default MatrixBackground;