// Decorative elements reused across sections (theme-aware roses and section sparkles).
import { Sparkle } from 'lucide-react';

interface RoseProps {
  // Optional extra CSS class (e.g. positioning or spin animation)
  className?: string;
  // Width and height of the rose in pixels
  size?: number;
}

// Displays the pink rose in light mode and swaps to the red velvet rose in dark mode.
// Both images stay mounted and CSS (.rose-light / .rose-dark) toggles which one is visible.
export function Rose({ className = '', size = 140 }: RoseProps) {
  return (
    <span aria-hidden="true" style={{ width: size, height: size }} className={`rose-wrap ${className}`}>
      <img src="/images/rose-light.png" alt="" className="rose-light" />
      <img src="/images/rose-dark.png" alt="" className="rose-dark" />
    </span>
  );
}

// Small 4-point sparkle icon placed beside uppercase section labels (e.g. "ABOUT ME")
export function Star({ className = '', size = 14 }: { className?: string; size?: number }) {
  return <Sparkle size={size} fill="currentColor" strokeWidth={0} aria-hidden="true" className={className} />;
}
