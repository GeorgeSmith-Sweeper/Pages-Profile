import React from 'react';
import ProjectCard from './ProjectCard';
import f355Img from './assets/f355.png';

const ON_THE_LIFT = [
  'Ferrari F355 Berlinetta (1995)',
  'Porsche 996 4S',
  'Mercedes 190E',
  'Jaguar E-Type (Series 1.5)',
];

const Garage = () => (
  <section id="garage">
    <div className="garage-banner reveal">
      <div className="garage-big">THE<br />GARAGE</div>
      <div className="garage-banner-right">
        <span className="garage-handle">@bklynautophile</span>
        <span className="garage-sub">04 / 06</span>
      </div>
    </div>
    <div className="speedo-ornament">
      <svg className="speedo-svg spin-cw" width="90" height="90" viewBox="0 0 90 90" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="45" cy="45" r="43" stroke="#0a0a0a" strokeWidth="1" />
        <circle cx="45" cy="45" r="33" stroke="#0a0a0a" strokeWidth="1" strokeDasharray="4 6" />
        <circle cx="45" cy="45" r="5" fill="#0a0a0a" />
        <line x1="45" y1="2" x2="45" y2="12" stroke="#0a0a0a" strokeWidth="1.5" />
        <line x1="45" y1="78" x2="45" y2="88" stroke="#0a0a0a" strokeWidth="1.5" />
        <line x1="2" y1="45" x2="12" y2="45" stroke="#0a0a0a" strokeWidth="1.5" />
        <line x1="78" y1="45" x2="88" y2="45" stroke="#0a0a0a" strokeWidth="1.5" />
      </svg>
      <svg className="speedo-svg spin-ccw" width="90" height="90" viewBox="0 0 90 90" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="45" cy="45" r="43" stroke="#0a0a0a" strokeWidth="1" strokeDasharray="8 6" />
        <circle cx="45" cy="45" r="22" stroke="#0a0a0a" strokeWidth="1" />
      </svg>
      <span className="speedo-text">SELF-TAUGHT · EVERY BOLT · GEARHEAD ·&nbsp;</span>
    </div>
    <div className="garage-intro reveal">
      <p className="garage-intro-lede">
        Completely <span className="red">self-taught.</span> Every repair here is my own work, on all kinds of cars.
      </p>
      <div className="garage-lift">
        <div className="garage-lift-label">On the lift</div>
        <ul className="garage-lift-list">
          {ON_THE_LIFT.map((car) => <li key={car}>{car}</li>)}
        </ul>
      </div>
    </div>
    <div className="garage-cards">
      <div className="garage-card reveal">
        <div className="garage-card-num">01 / SELF-TAUGHT</div>
        <div className="garage-card-title">Learned It All Myself</div>
        <p className="garage-card-body">
          Everything I know about cars I taught myself — service manuals, forums, and a lot of careful disassembly. Diagnosing, sourcing parts and doing the work, from drive belts to full restorations.
        </p>
      </div>
      <div className="garage-card reveal rd1">
        <div className="garage-card-num">02 / MINDSET</div>
        <div className="garage-card-title">I Like Taking Things Apart</div>
        <p className="garage-card-body">
          &ldquo;I like taking stuff apart. The tough part is remembering to put them back together.&rdquo; — The same curiosity that drives wrenching drives deep technical problem-solving.
        </p>
      </div>
      <div className="garage-card reveal rd2">
        <div className="garage-card-num">03 / ALL MAKES</div>
        <div className="garage-card-title">Italian. German. British.</div>
        <p className="garage-card-body">
          A mid-engine Ferrari, a Porsche 996 4S, an 80s Mercedes and a Series 1.5 Jaguar E-Type. Every job gets filmed and documented on Instagram under @bklynautophile — proof you don&rsquo;t need to be afraid to do the work.
        </p>
      </div>
    </div>
    <div className="garage-project">
      <div className="garage-project-label">Featured build</div>
      <ProjectCard
        mirror
        href="/f355.html"
        image={f355Img}
        bgPos="center 55%"
        imageLabel="In the Bay"
        imageFrame="Tail Lights"
        decoration="F355"
        status="Mechanical Restoration"
        title={<>Ferrari<br />F355</>}
        sub="Italian V8 · Mid-90s Icon"
        body="Restoring a 1995 Ferrari F355 Berlinetta — Pininfarina-bodied, naturally-aspirated V8, the last of the analog Ferraris. Methodical, patient work: nut by nut, system by system. The kind of project that rewards careful documentation and a stubborn refusal to cut corners."
        stats={[['Origin', 'Maranello'], ['Year', '1995'], ['Status', 'In Bay']]}
      />
    </div>
  </section>
);

export default Garage;
