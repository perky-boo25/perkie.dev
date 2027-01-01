// Helper for combining CSS class names while skipping empty, null, or false values.
// Example: cn('nav-link', isActive && 'nav-link-active') -> 'nav-link nav-link-active'
export function cn(...classes: (string | undefined | null | false)[]) {
  return classes.filter(Boolean).join(' ');
}