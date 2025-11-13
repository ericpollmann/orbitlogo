import Starfield from './Starfield';
import Planet from './Planet';
import Logo from './Logo';

export default function App() {
  return (
    <div style={{ position: 'absolute', left: '75%', top: '50%' }}>
      <Starfield key="starfield" speed="1" density="100"/>
      <Planet key="planet" interval="60s" shape="🪐"/>
      <Logo key="logo" text="Orbit Code"/>
    </div>
  );
}
