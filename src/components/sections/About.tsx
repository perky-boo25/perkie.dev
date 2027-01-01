import { useState } from 'react';
import { motion } from 'motion/react';
import { profile } from '../../data/profile';
import { Rose, Star } from '../ui/BotanicalDecor';

// About section featuring personal story, quote, academic summary, and workspace photo card
export function About() {
  // Tracks whether the workspace photo failed to load so we can show a fallback card
  const [noImg, setNoImg] = useState(false);

  return (
    <section id="about" className="about-section">
      <div className="container-main">
        {/* Section label and heading */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="about-header"
        >
          <div className="section-label">
            <Star size={11} />
            <span>{profile.about.label}</span>
          </div>
          <h2 className="section-title">{profile.about.title}</h2>
        </motion.div>

        <div className="about-grid">
          {/* Left column: bio paragraphs, italic pull-quote, and academic details table */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="about-content"
          >
            {/* Narrative paragraphs pulled from src/data/profile.ts */}
            <div className="about-paragraphs">
              {profile.about.paragraphs.map((text, i) => (
                <p key={i} className={i === 0 ? 'about-lead' : 'about-text'}>
                  {text}
                </p>
              ))}
            </div>

            {/* Highlighted personal quote */}
            <blockquote className="about-quote">
              &ldquo;{profile.about.quote}&rdquo;
            </blockquote>

            {/* Academic background details */}
            <dl className="details-list">
              {profile.about.details.map((item) => (
                <div key={item.label} className="detail-row">
                  <dt className="detail-label">{item.label}</dt>
                  <dd className="detail-value">{item.value}</dd>
                </div>
              ))}
            </dl>
          </motion.div>

          {/* Right column: workspace status photo card with caption and rose accent */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="about-visual"
          >
            <div className="status-card">
              {/* Photo container with a fallback rose card if the image fails to load */}
              <div className="status-photo-frame">
                {!noImg ? (
                  <img
                    src={profile.about.deskPhoto}
                    alt={profile.about.deskAlt}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    onError={() => setNoImg(true)}
                    className="status-photo"
                  />
                ) : (
                  <div className="status-fallback">
                    <Rose size={84} className="fallback-rose" />
                    <span className="fallback-title">Sketching ideas &amp; shipping code</span>
                  </div>
                )}
              </div>

              {/* Card footer caption */}
              <div className="status-footer">
                <div>
                  <p className="status-title">Between curiosity &amp; code</p>
                  <p className="status-caption">Wireframes, late-night debugging, and practical builds.</p>
                </div>
                <Rose size={44} className="status-rose" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
