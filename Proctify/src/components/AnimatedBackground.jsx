import React, { useEffect, useRef } from 'react';
import './AnimatedBackground.css';

const AnimatedBackground = () => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        let animationFrameId;
        let particles = [];
        let time = 0;

        // Set canvas size
        const resizeCanvas = () => {
            canvas.width = canvas.offsetWidth;
            canvas.height = canvas.offsetHeight;
        };

        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        // Create particles
        const createParticles = () => {
            particles = [];
            const particleCount = Math.floor((canvas.width * canvas.height) / 15000);

            for (let i = 0; i < particleCount; i++) {
                particles.push({
                    x: Math.random() * canvas.width,
                    y: Math.random() * canvas.height,
                    radius: Math.random() * 2 + 1,
                    speedX: (Math.random() - 0.5) * 0.3,
                    speedY: (Math.random() - 0.5) * 0.3,
                });
            }
        };

        createParticles();

        // Get theme-aware color
        const getParticleColor = () => {
            const theme = document.documentElement.getAttribute('data-theme');
            return theme === 'light'
                ? 'rgba(37, 99, 235, 0.4)'
                : 'rgba(37, 99, 235, 0.6)';
        };

        const getWaveColor = () => {
            const theme = document.documentElement.getAttribute('data-theme');
            return theme === 'light'
                ? 'rgba(37, 99, 235, 0.15)'
                : 'rgba(37, 99, 235, 0.25)';
        };

        // Animation loop
        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            time += 0.005;

            // Draw wave grid
            const gridSize = 40;
            const amplitude = 20;

            ctx.strokeStyle = getWaveColor();
            ctx.lineWidth = 1;

            // Horizontal lines with wave effect
            for (let y = 0; y < canvas.height + gridSize; y += gridSize) {
                ctx.beginPath();
                for (let x = 0; x <= canvas.width; x += 5) {
                    const wave = Math.sin((x * 0.01) + (y * 0.01) + time) * amplitude;
                    const wave2 = Math.cos((x * 0.008) + (y * 0.008) + time * 1.2) * (amplitude * 0.5);
                    const finalY = y + wave + wave2;

                    if (x === 0) {
                        ctx.moveTo(x, finalY);
                    } else {
                        ctx.lineTo(x, finalY);
                    }
                }
                ctx.stroke();
            }

            // Vertical lines with wave effect
            for (let x = 0; x < canvas.width + gridSize; x += gridSize) {
                ctx.beginPath();
                for (let y = 0; y <= canvas.height; y += 5) {
                    const wave = Math.sin((x * 0.01) + (y * 0.01) + time) * amplitude;
                    const wave2 = Math.cos((x * 0.008) + (y * 0.008) + time * 1.2) * (amplitude * 0.5);
                    const finalX = x + wave + wave2;

                    if (y === 0) {
                        ctx.moveTo(finalX, y);
                    } else {
                        ctx.lineTo(finalX, y);
                    }
                }
                ctx.stroke();
            }

            // Draw and update particles
            const particleColor = getParticleColor();
            particles.forEach((particle, index) => {
                // Update position
                particle.x += particle.speedX;
                particle.y += particle.speedY;

                // Wrap around edges
                if (particle.x < 0) particle.x = canvas.width;
                if (particle.x > canvas.width) particle.x = 0;
                if (particle.y < 0) particle.y = canvas.height;
                if (particle.y > canvas.height) particle.y = 0;

                // Draw particle
                ctx.beginPath();
                ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
                ctx.fillStyle = particleColor;
                ctx.fill();

                // Draw connections to nearby particles
                particles.slice(index + 1).forEach((otherParticle) => {
                    const dx = particle.x - otherParticle.x;
                    const dy = particle.y - otherParticle.y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < 150) {
                        ctx.beginPath();
                        ctx.strokeStyle = `rgba(37, 99, 235, ${0.15 * (1 - distance / 150)})`;
                        ctx.lineWidth = 0.5;
                        ctx.moveTo(particle.x, particle.y);
                        ctx.lineTo(otherParticle.x, otherParticle.y);
                        ctx.stroke();
                    }
                });
            });

            animationFrameId = requestAnimationFrame(animate);
        };

        animate();

        return () => {
            window.removeEventListener('resize', resizeCanvas);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return <canvas ref={canvasRef} className="animated-background" />;
};

export default AnimatedBackground;
