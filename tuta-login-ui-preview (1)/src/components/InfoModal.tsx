import {useEffect} from 'react';
import {X} from 'lucide-react';

interface InfoModalProps {
  title: string;
  body: string;
  closeLabel: string;
  onClose: () => void;
}

export function InfoModal({title, body, closeLabel, onClose}: InfoModalProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4 py-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
    >
      <div
        className="absolute inset-0"
        style={{backgroundColor: 'var(--modal-overlay)'}}
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        className="relative z-10 w-full max-w-[380px] rounded-[12px] border p-6"
        style={{
          backgroundColor: 'var(--modal-bg)',
          borderColor: 'var(--modal-border)',
          color: 'var(--text-primary)',
        }}
      >
        <div className="flex items-start justify-between gap-4">
          <h2 id="demo-modal-title" className="text-[17px] font-medium">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="-mr-1.5 -mt-1.5 flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{color: 'var(--text-secondary)', outlineColor: 'var(--label-focus)'}}
          >
            <X className="h-4.5 w-4.5" aria-hidden="true" />
          </button>
        </div>

        <p
          className="mt-3 text-[14px] leading-relaxed"
          style={{color: 'var(--text-secondary)'}}
        >
          {body}
        </p>

        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="h-9 cursor-pointer rounded-[8px] px-4 text-[14px] font-medium transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{
              backgroundColor: 'var(--accent-bg)',
              color: 'var(--accent-text)',
              outlineColor: 'var(--label-focus)',
            }}
          >
            {closeLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
