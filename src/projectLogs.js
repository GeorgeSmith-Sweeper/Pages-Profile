import warehouseImg from './assets/warehouse.jpg';
import f355Img from './assets/f355.png';

// Entries run newest first. `status` is 'active' (Underway) or 'done' (Complete).
// A photo only appears on the page once it has a `src`: import the image above
// and add it, e.g. { src: slabImg, alt: 'Slab before demo' }. Until then the
// entry just lists the shot that is still to come, and nothing is rendered.

export const warehouseLog = {
  name: '1870s Warehouse',
  title: ['1870s', 'Warehouse'],
  eyebrow: 'Active · Long-Term Restoration',
  number: '01 / 02',
  image: warehouseImg,
  imagePos: 'center 35%',
  imageTag: 'On Site',
  imageCaption: '01 — Facade',
  facts: [['Built', 'c. 1870'], ['Scope', 'Full'], ['Status', 'Ongoing']],
  blurb: 'A 19th-century warehouse, brought back to life one beam, brick, and detail at a time. Equal parts research project, construction site, and labor of love — preserving the bones while making it livable for the next century.',
  entries: [
    {
      id: 'entry-w-03',
      date: 'In Progress',
      status: 'active',
      title: 'Concrete Slab & Ramp Demolition',
      notes: ["Breaking out a 40' × 30' concrete slab and removing the 15' concrete ramp at the back of the building."],
      photos: [
        { alt: 'Slab before demo' },
        { alt: 'Breaking out the slab' },
        { alt: 'Rear ramp removal' },
      ],
    },
    {
      id: 'entry-w-02',
      date: 'Summer 2026',
      status: 'done',
      title: 'Selective Demolition',
      notes: ['Removed a century of non-original partitions, dropped ceilings, and added-on wiring to get back to the original volume. Salvaged what was worth keeping — heart pine flooring, two sets of iron sliding door hardware, and the freight hoist.'],
      photos: [
        { alt: 'Partitions coming out' },
        { alt: 'Original volume revealed' },
        { alt: 'Salvaged hardware' },
      ],
      lesson: 'Demo slowly. The thing you rip out on day one is the thing you spend six months trying to source a match for.',
    },
    {
      id: 'entry-w-01',
      date: 'Spring 2026',
      status: 'done',
      title: 'Archive Research & Existing Conditions',
      notes: ['Before touching anything: pulled historic maps, insurance atlases, and permit records to establish what the building originally was and what had been done to it since. Measured and drew the existing conditions in full.'],
      photos: [
        { alt: 'Historic map / atlas plate' },
        { alt: 'Existing conditions drawing' },
      ],
      lesson: 'The archive answers questions the building can’t. An afternoon with the records saved weeks of guessing.',
    },
  ],
  upcoming: [
    ['04', 'Facade Repointing · Spring 2027'],
    ['05', 'Mechanical, Electrical & Plumbing Rough-In'],
  ],
  navLink: { href: '/f355.html', label: 'Ferrari F355 →' },
  footLinks: [
    { href: '/', label: '← Back to', title: 'Index' },
    { href: '/f355.html', label: 'Next Project →', title: 'Ferrari F355' },
  ],
};

export const f355Log = {
  name: 'Ferrari F355',
  title: ['Ferrari', 'F355'],
  eyebrow: 'Active · Mechanical Restoration',
  number: '02 / 02',
  image: f355Img,
  imagePos: 'center 55%',
  imageTag: 'In the Bay',
  imageCaption: 'Tail Lights',
  facts: [['Origin', 'Maranello'], ['Year', '1995'], ['Status', 'In Bay']],
  blurb: 'A 1995 F355 Berlinetta. Pininfarina-bodied, naturally-aspirated V8 — the last of the analog Ferraris. Methodical, patient work: nut by nut, system by system. The kind of project that rewards careful documentation and a stubborn refusal to cut corners.',
  entries: [
    {
      id: 'entry-f-01',
      date: 'In Progress',
      status: 'active',
      title: 'Engine-Out Service — Belts & Seals',
      notes: [
        'The big one. Engine and transaxle out as a unit on the subframe, which is the only sane way to get at the timing belts on this car. Belts, tensioner bearings, water pump, and every seal that is easier to reach now than later.',
        'Cam covers off for inspection while everything is accessible. Documenting torque values and bolt locations obsessively — there are a lot of fasteners and almost none of them are interchangeable.',
      ],
      photos: [
        { alt: 'Engine + subframe out' },
        { alt: 'Timing belt / tensioner access' },
        { alt: 'Cam covers off' },
      ],
      lesson: 'Bag and label every fastener by assembly as it comes off. Future you does not remember where the odd-length bolt went.',
    },
  ],
  upcoming: [
    ['02', 'Clutch & Transaxle Inspection'],
    ['03', 'Brake System Overhaul'],
    ['04', 'Interior Trim & Leather Recommission'],
  ],
  navLink: { href: '/warehouse.html', label: '← 1870s Warehouse' },
  footLinks: [
    { href: '/warehouse.html', label: '← Previous Project', title: '1870s Warehouse' },
    { href: '/', label: 'Back to →', title: 'Index' },
  ],
};
