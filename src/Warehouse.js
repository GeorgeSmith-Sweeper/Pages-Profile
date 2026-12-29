import React from 'react';
import ProjectCard from './ProjectCard';
import warehouseImg from './assets/warehouse.jpg';

const Warehouse = () => (
  <section id="warehouse">
    <div className="garage-banner reveal">
      <div className="garage-big">LIVE<br /><span className="red">/ MAKE</span></div>
      <div className="garage-banner-right">
        <span className="garage-handle lm-handle">1870s Warehouse · In Progress</span>
        <span className="garage-sub">05 / 06</span>
      </div>
    </div>
    <div className="lm-floors">
      <div className="lm-floor reveal">
        <div className="lm-floor-num">Upper floors / Live</div>
        <div className="lm-floor-title">Loft Apartments</div>
        <p className="lm-floor-body">
          Original beams, brick and timber kept, with modern loft apartments built into the bones of the building.
        </p>
      </div>
      <div className="lm-floor reveal rd1">
        <div className="lm-floor-num">Ground floor / Make</div>
        <div className="lm-floor-title red">The NLA Parts Studio</div>
        <p className="lm-floor-body">
          A creative workshop for bringing vintage car parts back from &ldquo;no longer available&rdquo; — scanned, modeled in CAD and remade for owners who can&rsquo;t buy them anymore.
        </p>
      </div>
    </div>
    <div className="garage-project">
      <div className="garage-project-label">The restoration</div>
      <ProjectCard
        mirror={false}
        href="/warehouse.html"
        image={warehouseImg}
        bgPos="center 35%"
        imageLabel="On Site"
        imageFrame="Facade"
        decoration="1870"
        status="Long-Term Restoration"
        title={<>1870s<br />Warehouse</>}
        sub="Architectural Restoration"
        body="A 19th-century warehouse, brought back to life one beam, brick, and detail at a time. Equal parts research project, construction site, and labor of love — preserving the bones while making it livable for the next century."
        stats={[['Built', 'c. 1870'], ['Scope', 'Full'], ['Status', 'Ongoing']]}
      />
    </div>
  </section>
);

export default Warehouse;
