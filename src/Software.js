import React from 'react';
import homeImg from './assets/sr-home.jpg';
import plannerImg from './assets/sr-planner.jpg';
import libraryImg from './assets/sr-library.jpg';

const SITE = 'https://spiritedroads.com';

const STATS = [
  ['1.18M', 'Road segments scored'],
  ['50', 'States covered'],
  ['1,094', 'Legendary sections'],
];

const SHOTS = [
  {
    src: homeImg,
    width: 1389,
    height: 868,
    url: 'spiritedroads.com',
    alt: 'Spirited Roads home page: a map around Asheville, North Carolina, with roads colored by rating from Spirited to Legendary.',
    caption: '01 — Every road, rated by every bend',
    className: 'sw-shot sw-shot-main reveal',
  },
  {
    src: plannerImg,
    width: 1040,
    height: 730,
    url: 'spiritedroads.com/#explore',
    alt: 'Route planner example: A day in Shenandoah, four roads totaling 107.8 miles, drawn on the map.',
    caption: '02 — Route planner: tap roads in order, get the drive',
    className: 'sw-shot reveal rd1',
  },
  {
    src: libraryImg,
    width: 1389,
    height: 868,
    url: 'spiritedroads.com/library',
    alt: 'Route library: shared drives with route maps, ratings, and GPX and KML downloads.',
    caption: '03 — Route library with GPX / KML export',
    className: 'sw-shot reveal rd2',
  },
];

const STEPS = [
  ['01', 'The Data', 'Loaded the OpenStreetMap road network into PostGIS, filtered out dirt, gravel, driveways and parking lots, and split every road wherever it runs straight for more than a mile and a half.'],
  ['02', 'The Score', 'Each section’s curvature score adds up every bend, weighted by how tight it is. Those scores sort 1.18M segments into five tiers, from Spirited to Legendary.'],
  ['03', 'The API', 'A FastAPI backend serves rated roads, routes between the roads you pick, and exports drives as GPX or KML — kept separate from the client along a deliberate GPL-3 boundary.'],
  ['04', 'The Map', 'A Next.js front end with Mapbox GL JS renders every rated road, color-coded, in the browser. Tap a road and the whole road joins your route, with miles, time and an overall rating.'],
];

const STACK = ['PostGIS', 'FastAPI', 'Next.js', 'Mapbox GL JS', 'OpenStreetMap'];

const Software = () => (
  <section id="software">
    <div className="sw-banner reveal">
      <div className="sw-big">SPIRITED<br /><span className="red">ROADS</span></div>
      <div className="garage-banner-right">
        <a className="sw-site" href={SITE} target="_blank" rel="noreferrer">spiritedroads.com ↗</a>
        <span className="garage-sub">03 / 06</span>
      </div>
    </div>
    <div className="sw-intro reveal">
      <p className="sw-lede">
        A route planner for drivers who take the long way. It scores over a million miles of American road by their actual shape, so you can find the twistiest drives near you and plan a route along them.
      </p>
      <div className="sw-stats">
        {STATS.map(([value, label]) => (
          <div key={label} className="sw-stat">
            <div className="sw-stat-value">{value}</div>
            <div className="sw-stat-label">{label}</div>
          </div>
        ))}
      </div>
    </div>
    <div className="sw-shots">
      {SHOTS.map((s) => (
        <figure key={s.url} className={s.className}>
          <div className="sw-shot-bar" aria-hidden="true"><span /><span /><span /><em>{s.url}</em></div>
          <img src={s.src} width={s.width} height={s.height} alt={s.alt} loading="lazy" />
          <figcaption>{s.caption}</figcaption>
        </figure>
      ))}
    </div>
    <div className="sw-build">
      <div className="sw-build-head reveal">
        <div>
          <div className="sw-build-eyebrow">The build</div>
          <div className="sw-build-title">How I<br />Built It</div>
        </div>
        <p className="sw-build-intro">
          I grew up as the navigator in the passenger seat of my dad&rsquo;s 1968 E-Type. Spirited Roads is the tool I always wanted — and a full-stack project I designed, built and shipped end to end.
        </p>
      </div>
      <ol className="sw-steps">
        {STEPS.map(([num, title, body], i) => (
          <li key={num} className={`sw-step reveal${i > 0 ? ` rd${i}` : ''}`}>
            <div className="sw-step-num">{num}</div>
            <div className="sw-step-title">{title}</div>
            <p className="sw-step-body">{body}</p>
          </li>
        ))}
      </ol>
      <div className="sw-stack reveal">
        <span className="sw-stack-label">Stack</span>
        <ul className="sw-stack-list">
          {STACK.map((s) => <li key={s}>{s}</li>)}
        </ul>
        <a className="cta-outline" href={SITE} target="_blank" rel="noreferrer">
          Visit Spirited Roads <span className="arrow">→</span>
        </a>
      </div>
    </div>
  </section>
);

export default Software;
