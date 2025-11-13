import { useMemo } from 'react';

export default function Starfield({ speed = 10, density = 100 }) {
  console.log('⭐ Starfield render:', { speed, density });
  const maxSpeed = Math.max(1, Number(speed) || 10);      // avoid /0
  const starCount = Math.min(1000, Math.max(0, Number(density) || 100));

  const stars = useMemo(() => {
    return Array.from({ length: starCount }, () => {
      const x = (Math.random() - 0.5) * 200;
      const y = (Math.random() - 0.5) * 200;
      const duration = 2 + Math.random() * (100 / maxSpeed);
      const delay = Math.random();
      return { x, y, duration, delay };
    });
  }, [starCount, maxSpeed]);

  return (
    <div style={{ position: 'absolute', left: '75%', top: '50%' }}>
      {stars.map((s, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            width: '2px',
            height: '2px',
            background: 'white',
            borderRadius: '50%',
            animation: `warp ${s.duration}s linear infinite`,
            animationDelay: `-${s.delay * s.duration}s`,
            // custom CSS vars are fine as strings
            ['--x']: String(s.x),
            ['--y']: String(s.y),
            willChange: 'transform, opacity',
          }}
        />
      ))}
      <style>{`
        @keyframes warp {
          0%   { transform: translate(0,0) scale(1); opacity: 0; }
          10%  { opacity: 1; }
          90%  { opacity: 1; }
          100% { transform: translate(calc(var(--x)*1vw), calc(var(--y)*1vh)) scale(3); opacity: 0; }
        }
      `}</style>
    </div>
  );
}
