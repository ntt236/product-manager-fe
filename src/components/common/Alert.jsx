import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

const alertConfig = {
  success: {
    bg: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-800 dark:text-emerald-200',
    icon: <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />,
  },
  error: {
    bg: 'bg-rose-500/10 border-rose-500/30 text-rose-800 dark:text-rose-200',
    icon: <AlertCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />,
  },
  info: {
    bg: 'bg-blue-500/10 border-blue-500/30 text-blue-800 dark:text-blue-200',
    icon: <Info className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />,
  },
};

export default function Alert({ type = 'info', message, onClose }) {
  if (!message) return null;
  const config = alertConfig[type] || alertConfig.info;

  return (
    <div
      className={`flex items-center justify-between p-4 rounded-xl border text-xs leading-relaxed ${config.bg}`}
    >
      <div className="flex items-center gap-2.5">
        {config.icon}
        <span>{message}</span>
      </div>
      {onClose && (
        <button
          onClick={onClose}
          className="text-muted hover:text-ink p-1 rounded-full transition"
          aria-label="Đóng thông báo"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
}
