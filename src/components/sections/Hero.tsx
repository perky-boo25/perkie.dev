import { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, FileText } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { motion } from 'motion/react';
import { profile } from '../../data/profile';
import { Rose, Star } from '../ui/BotanicalDecor';

interface HeroProps {
  onOpenResume: () => void;
}

// Top landing section with animated role typewriter, intro copy, CTAs, and arched portrait frame
export function Hero({ onOpenResume }: HeroProps) {
  // Tracks whether the portrait image failed to load so we can show a fallback card
  const [noPhoto, setNoPhoto] = useState(false);

  // Current text displayed by the typewriter effect
  const roles = profile.hero.roles;
  const [typed, setTyped] = useState<string>(roles[0]);

  // Keeps mutable typewriter progress across timeouts without re-triggering the effect
  const typing = useRef<{ index: number; deleting: boolean; text: string }>({
    index: 0,
    deleting: false,
    text: roles[0],
  });

  // Typewriter loop: types each role one letter at a time, pauses, deletes, then moves to the next
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let timer: ReturnType<typeof setTimeout>;

    const step = () => {
      const state = typing.current;
      const word = roles[state.index];
      let delay = 110;

      if (!state.deleting) {
        // Add the next letter until the full word is displayed
        state.text = word.slice(0, state.text.length + 1);
        if (state.text === word) {
          state.deleting = true;
          delay = 1800;
        }
      } else {
        // Remove one letter at a time, then advance to the next role
        state.text = word.slice(0, Math.max(0, state.text.length - 1));
        delay = 55;
        if (state.text === '') {
          state.deleting = false;
          state.index = (state.index + 1) % roles.length;
          delay = 350;
        }
      }

      setTyped(state.text);
      timer = setTimeout(step, delay);
    };

    timer = setTimeout(step, 1800);
    return () => clearTimeout(timer);
  }, [roles]);

  return (
    <section id="home" className="hero-section">
      <div className="container-main">
        <div className="hero-grid">
          {/* Left column: availability status, animated heading, intro bio, and action buttons */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="hero-content"
          >
            {/* Availability status badge */}
            <div className="hero-status-label">
              <Star size={11} />
              <span>{profile.badge}</span>
            </div>

            {/* Greeting lead + live typewriter role with blinking cursor */}
            <h1 className="hero-heading">
              <span className="hero-greeting">{profile.hero.greeting}</span>
              <span aria-label={`${profile.hero.greeting} ${roles.join(', ')}`} className="hero-role">
                <span aria-hidden="true">{typed}</span>
                <span className="typing-cursor" aria-hidden="true" />
              </span>
            </h1>

            {/* Short personal introduction */}
            <div className="hero-copy">
              <p className="hero-bio">{profile.hero.bio}</p>
              <p className="hero-intro">{profile.hero.intro}</p>
              <p className="hero-status">{profile.hero.status}</p>
            </div>

            {/* Primary CTA buttons */}
            <div className="hero-actions">
              <a href="#projects" className="btn-primary">
                <span>View My Projects</span>
                <ArrowDownRight className="btn-icon" aria-hidden="true" />
              </a>

              <button type="button" onClick={onOpenResume} className="btn-outline">
                <FileText className="btn-icon" aria-hidden="true" />
                <span>Download Resume</span>
              </button>
            </div>

            {/* Quick metadata strip: GitHub profile, degree, and location */}
            <div className="hero-meta">
              <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer" className="github-pill">
                <FaGithub className="github-icon" aria-hidden="true" />
                <span>{profile.githubUser}</span>
              </a>
              <span aria-hidden="true" className="meta-divider">/</span>
              <span>{profile.course}</span>
              <span aria-hidden="true" className="meta-divider">/</span>
              <span>{profile.location}</span>
            </div>
          </motion.div>

          {/* Right column: arched portrait frame decorated with spinning theme-aware roses */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="hero-visual"
          >
            <div className="portrait-wrap">
              {/* Top-left floating & counter-spinning rose */}
              <Rose size={110} className="rose-top" />

              <div className="photo-frame">
                {/* Profile picture with fallback card if the image cannot load */}
                <div className="photo-arch">
                  {!noPhoto ? (
                    <img
                      src={profile.hero.photo}
                      alt={profile.hero.photoAlt}
                      referrerPolicy="no-referrer"
                      onError={() => setNoPhoto(true)}
                      className="portrait-img"
                    />
                  ) : (
                    <div className="portrait-fallback">
                      <Rose size={92} className="fallback-rose" />
                      <span className="fallback-name">{profile.githubUser}</span>
                      <span className="status-caption">
                        {profile.course} · {profile.schoolShort}
                      </span>
                    </div>
                  )}
                </div>

                {/* Clickable GitHub handle inside the bottom of the photo frame */}
                <div className="portrait-caption">
                  <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer" className="github-pill">
                    <FaGithub className="github-icon" aria-hidden="true" />
                    <span>{profile.githubUser}</span>
                  </a>
                </div>
              </div>

              {/* Bottom-right clockwise spinning rose */}
              <Rose size={124} className="rose-bottom" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
