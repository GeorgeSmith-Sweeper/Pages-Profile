import React from 'react';
import PropTypes from 'prop-types';

const ProjectCard = ({
  href, image, bgPos, imageLabel, imageFrame, decoration, status, title, sub, body, stats, mirror,
}) => (
  <a className={`now-card reveal${mirror ? ' mirror' : ''}`} href={href}>
    <div
      className="now-card-image"
      style={{ '--bg-img': `url(${image})`, '--bg-pos': bgPos }}
    >
      <span className="now-card-image-label"><span className="dot" />{imageLabel}</span>
      <span className="now-card-image-frame">{imageFrame}</span>
    </div>
    <div className="now-card-content">
      <span className="now-card-decoration" aria-hidden="true">{decoration}</span>
      <div className="now-card-status">
        <span className="dot" />
        <span>In Progress</span>
        <span className="sep">/</span>
        <span className="label">{status}</span>
      </div>
      <div className="now-card-title">{title}</div>
      <div className="now-card-sub">{sub}</div>
      <p className="now-card-body">{body}</p>
      <div className="now-card-stats">
        {stats.map(([label, value]) => (
          <div key={label} className="now-stat">
            <div className="now-stat-label">{label}</div>
            <div className="now-stat-value">{value}</div>
          </div>
        ))}
      </div>
      <span className="cta-outline">Follow the Restoration <span className="arrow">→</span></span>
    </div>
  </a>
);

ProjectCard.propTypes = {
  href: PropTypes.string.isRequired,
  image: PropTypes.string.isRequired,
  bgPos: PropTypes.string.isRequired,
  imageLabel: PropTypes.string.isRequired,
  imageFrame: PropTypes.string.isRequired,
  decoration: PropTypes.string.isRequired,
  status: PropTypes.string.isRequired,
  title: PropTypes.node.isRequired,
  sub: PropTypes.string.isRequired,
  body: PropTypes.string.isRequired,
  stats: PropTypes.arrayOf(PropTypes.arrayOf(PropTypes.string)).isRequired,
  mirror: PropTypes.bool.isRequired,
};

export default ProjectCard;
