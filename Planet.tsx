export default function Planet({ interval = "15s", shape = "🪐" }) {
  return (
    <>
      <div
        style={{
          position: 'absolute', left: '75%', top: '50%',
          animation: `orbit ${interval} linear infinite`,
          zIndex: 2
        }}
      >
        <div style={{ fontSize: '3em' }}>{shape}</div>
      </div>
      <style>{`
        @keyframes orbit {
          from { transform: rotate(0deg) translateX(15em) rotate(0deg); }
          to { transform: rotate(360deg) translateX(15em) rotate(-360deg); }
        }
      `}</style>
    </>
  );
};
