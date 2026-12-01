import { CheckCircle2 } from 'lucide-react';

const ToastNotification = ({ message }) => {
  if (!message) return null;
  return (
    <div className="fixed bottom-5 right-5 z-50 flex items-center gap-3 px-4 py-3 rounded-xl bg-[var(--t-s2)]/95 border border-amber-500/50 text-[#faf6f0] text-sm shadow-[0_0_28px_color-mix(in_srgb,var(--t-accent)_45%,transparent)] animate-fade-in">
      <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
      <span>{message}</span>
    </div>
  );
};

export default ToastNotification;
