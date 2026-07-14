'use client';

import { useMemo } from 'react';

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  opacity: number;
  duration: number;
  delay: number;
  shape: 'circle' | 'sparkle';
}

const COLORS = [
  '#E91E63', // primary pink
  '#D4AF37', // gold
  '#F8E7EC', // rose
  '#F06292', // light pink
  '#E6C95A', // light gold
];

const FloatingParticles = () => {
  const particles = useMemo<Particle[]>(() => {
    return Array.from({ length: 25 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 2 + Math.random() * 4, // 2-6px
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      opacity: 0.2 + Math.random() * 0.2, // 0.2-0.4
      duration: 4 + Math.random() * 6, // 4-10s
      delay: Math.random() * 5, // 0-5s delay
      shape: Math.random() > 0.6 ? 'sparkle' : 'circle',
    }));
  }, []);

  return (
    <div
      className="fixed inset-0 pointer-events-none z-10 overflow-hidden"
      aria-hidden="true"
    >
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute animate-float"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            animationDuration: `${particle.duration}s`,
            animationDelay: `${particle.delay}s`,
          }}
        >
          {particle.shape === 'circle' ? (
            <div
              className="rounded-full"
              style={{
                width: particle.size,
                height: particle.size,
                backgroundColor: particle.color,
                opacity: particle.opacity,
              }}
            />
          ) : (
            <svg
              width={particle.size * 2}
              height={particle.size * 2}
              viewBox="0 0 24 24"
              fill="none"
              style={{ opacity: particle.opacity }}
            >
              <path
                d="M12 2L13.5 9.5L21 8L14.5 12L21 16L13.5 14.5L12 22L10.5 14.5L3 16L9.5 12L3 8L10.5 9.5L12 2Z"
                fill={particle.color}
              />
            </svg>
          )}
        </div>
      ))}
    </div>
  );
};

export default FloatingParticles;
