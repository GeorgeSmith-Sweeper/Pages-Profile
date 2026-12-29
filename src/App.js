import React from 'react';
import Cursor from './Cursor';
import Navigation from './Navigation';
import Hero from './Hero';
import Marquee from './Marquee';
import What from './What';
import Career from './Career';
import Software from './Software';
import Garage from './Garage';
import Warehouse from './Warehouse';
import Philosophy from './Philosophy';
import Connect from './Connect';
import Footer from './Footer';
import useScrollReveal from './useScrollReveal';

const App = () => {
  useScrollReveal();
  return (
    <>
      <Cursor />
      <Navigation />
      <Hero />
      <Marquee />
      <What />
      <Career />
      <Software />
      <Garage />
      <Warehouse />
      <Philosophy />
      <Connect />
      <Footer />
    </>
  );
};

export default App;
