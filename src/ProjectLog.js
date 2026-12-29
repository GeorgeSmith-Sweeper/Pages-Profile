import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import Cursor from './Cursor';
import useScrollReveal from './useScrollReveal';

const FILTERS = [['all', 'All'], ['done', 'Complete'], ['active', 'Underway']];
const STATUS_LABELS = { done: 'Complete', active: 'Underway' };

const ProjectLog = ({ log }) => {
  useScrollReveal();
  const [filter, setFilter] = useState('all');
  // The newest entry starts open, plus any entry named in the URL (#entry-w-02).
  const [open, setOpen] = useState(() => [log.entries[0].id, window.location.hash.slice(1)]);

  // The browser looks for the hash target before React has rendered it.
  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1));
    if (target) target.scrollIntoView();
  }, []);

  const toggle = (id) => setOpen((ids) => (
    ids.includes(id) ? ids.filter((other) => other !== id) : [...ids, id]
  ));
  const isShown = (entry) => filter === 'all' || entry.status === filter;

  return (
    <>
      <Cursor />
      <nav className="log-nav">
        <a className="nav-back" href="/">← Index</a>
        <div className="nav-here">Log /&nbsp;<b>{log.name}</b></div>
        <a className="nav-other" href={log.navLink.href}>{log.navLink.label}</a>
      </nav>

      <header className="log-head">
        <div>
          <div className="log-eyebrow">{log.eyebrow}</div>
          <h1 className="log-title">{log.title[0]}<br /><span className="red">{log.title[1]}</span></h1>
        </div>
        <div className="log-headmeta">Project<strong>{log.number}</strong></div>
      </header>

      <div className="log-body">
        <aside className="log-feature">
          <div className="log-feature-inner">
            <div
              className="log-feature-img"
              style={{ '--bg-img': `url(${log.image})`, '--bg-pos': log.imagePos }}
            >
              <span className="now-card-image-label"><span className="dot" />{log.imageTag}</span>
              <span className="now-card-image-frame">{log.imageCaption}</span>
            </div>
            <div className="log-feature-meta">
              {log.facts.map(([label, value]) => (
                <div key={label} className="log-fm">
                  <div className="log-fm-label">{label}</div>
                  <div className="log-fm-value">{value}</div>
                </div>
              ))}
            </div>
            <p className="log-feature-blurb">{log.blurb}</p>
          </div>
        </aside>

        <main className="log-catalog">
          <div className="log-bar">
            <span className="log-bar-label">
              Work Log · {log.entries.length} {log.entries.length === 1 ? 'Entry' : 'Entries'}
            </span>
            <div className="log-filters">
              {FILTERS.map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  className="log-filter"
                  aria-pressed={filter === value}
                  onClick={() => setFilter(value)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {log.entries.map((entry) => {
            const photos = entry.photos.filter((p) => p.src);
            // className must stay constant: useScrollReveal adds `visible` to the
            // DOM node directly, and React would wipe it on a className change.
            return (
              <article
                key={entry.id}
                id={entry.id}
                className="entry reveal"
                data-open={open.includes(entry.id)}
                hidden={!isShown(entry)}
              >
                <h2>
                  <button
                    type="button"
                    className="entry-head"
                    aria-expanded={open.includes(entry.id)}
                    aria-controls={`${entry.id}-panel`}
                    onClick={() => toggle(entry.id)}
                  >
                    <span className="entry-date">{entry.date}</span>
                    <span className="entry-title">{entry.title}</span>
                    <span className="entry-right">
                      <span className={`entry-status ${entry.status}`}>{STATUS_LABELS[entry.status]}</span>
                      <span className="entry-chevron" aria-hidden="true">+</span>
                    </span>
                  </button>
                </h2>
                <div className="entry-panel" id={`${entry.id}-panel`}>
                  <div className="entry-panel-inner">
                    <div className="entry-content">
                      <div className="entry-notes">
                        {entry.notes.map((note) => <p key={note}>{note}</p>)}
                      </div>
                      {photos.length > 0 && (
                        <div className="entry-gallery">
                          {photos.map((p) => <img key={p.src} src={p.src} alt={p.alt} loading="lazy" />)}
                        </div>
                      )}
                      {entry.lesson && (
                        <div className="entry-lesson">
                          <div className="entry-lesson-label">Lesson Learned</div>
                          <p className="entry-lesson-body">{entry.lesson}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
          {!log.entries.some(isShown) && <p className="log-empty">No entries yet</p>}

          <section className="log-upcoming reveal">
            <div className="log-upcoming-label">Coming Up</div>
            {log.upcoming.map(([num, title]) => (
              <div key={num} className="log-next-item">
                <span className="log-next-num">{num}</span>
                <span className="log-next-title">{title}</span>
              </div>
            ))}
            <div className="log-next-foot">Logged as they happen · Follow along @bklynautophile</div>
          </section>

          <div className="log-foot">
            {log.footLinks.map((link) => (
              <a key={link.href} href={link.href}>
                <span className="log-foot-label">{link.label}</span>
                <span className="log-foot-title">{link.title}</span>
              </a>
            ))}
          </div>
        </main>
      </div>
    </>
  );
};

const pairs = PropTypes.arrayOf(PropTypes.arrayOf(PropTypes.string));

ProjectLog.propTypes = {
  log: PropTypes.shape({
    name: PropTypes.string,
    title: PropTypes.arrayOf(PropTypes.string),
    eyebrow: PropTypes.string,
    number: PropTypes.string,
    image: PropTypes.string,
    imagePos: PropTypes.string,
    imageTag: PropTypes.string,
    imageCaption: PropTypes.string,
    facts: pairs,
    blurb: PropTypes.string,
    entries: PropTypes.arrayOf(PropTypes.shape({
      id: PropTypes.string,
      date: PropTypes.string,
      status: PropTypes.oneOf(['active', 'done']),
      title: PropTypes.string,
      notes: PropTypes.arrayOf(PropTypes.string),
      photos: PropTypes.arrayOf(PropTypes.shape({
        src: PropTypes.string,
        alt: PropTypes.string,
      })),
      lesson: PropTypes.string,
    })),
    upcoming: pairs,
    navLink: PropTypes.shape({ href: PropTypes.string, label: PropTypes.string }),
    footLinks: PropTypes.arrayOf(PropTypes.shape({
      href: PropTypes.string,
      label: PropTypes.string,
      title: PropTypes.string,
    })),
  }).isRequired,
};

export default ProjectLog;
