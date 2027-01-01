import { MotionConfig } from 'motion/react';
import { useTheme } from './hooks/useTheme';
import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';

// Root React component that ties together the theme state, navigation bar, and page sections.
export default function App() {
  // Keeps track of the active light/dark theme across the entire page
  const { theme, setTheme } = useTheme();

  return (
    // Respects the visitor's OS reduced-motion setting for all Motion animations
    <MotionConfig reducedMotion="user">
      <div className="page-shell">
        {/* Sticky top navigation bar with section links and the Light/Dark switcher */}
        <Navbar theme={theme} onSelectTheme={setTheme} />

        {/* Main scrollable page content */}
        <main className="page-main">
          {/* Top intro banner with animated roles, bio, buttons, and portrait */}
          <Hero
            onOpenResume={() => {
              // Temporary placeholder until the resume preview modal is built
              window.alert('Resume has yet to be linked.');
            }}
          />
          {/* Personal story, quote, academic details, and workspace status photo */}
          <About />
        </main>
      </div>
    </MotionConfig>
  );
}
