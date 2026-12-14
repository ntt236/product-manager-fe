import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';

export default function ThemeToggle({ className = '', showLabel = false }) {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={`inline-flex items-center justify-center gap-2 rounded-full border border-hairline bg-surface/80 px-3 py-2 text-xs font-medium text-ink transition-all duration-300 hover:border-accent/60 hover:bg-elevated active:scale-95 ${className}`}
      title={isDark ? 'Chuyển sang nền sáng' : 'Chuyển sang nền tối'}
      aria-label={isDark ? 'Chuyển sang nền sáng' : 'Chuyển sang nền tối'}
    >
      <span className="relative flex h-4 w-4 items-center justify-center">
        {isDark ? (
          <Sun className="h-4 w-4 text-accent transition-transform duration-300" />
        ) : (
          <Moon className="h-4 w-4 text-ink transition-transform duration-300" />
        )}
      </span>
      {showLabel && (
        <span className="text-[11px] uppercase tracking-wider font-medium">
          {isDark ? 'Nền sáng' : 'Nền tối'}
        </span>
      )}
    </button>
  );
}
