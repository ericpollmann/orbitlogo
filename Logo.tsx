export default function Logo({ text = "Orbit Code" }) {
  return (
    <>
      <h1
        style={{
          position: 'absolute',
          left: '75%',
          top: '50%',
          transform: 'translate(-50%, -50%)',
          color: 'white',
          textShadow: '0 0 40px white, 0 0 80px white',
          fontFamily: 'Orbitron, monospace',
          whiteSpace: 'nowrap',
          margin: 0,
          letterSpacing: '0.2em',
        }}
      >
        {text}
      </h1>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@700&display=swap');
      `}</style>
    </>
  );
}
