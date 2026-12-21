import {useState, type FormEvent} from 'react';
import {ArrowLeft} from 'lucide-react';
import {UnderlineField} from './UnderlineField';
import type {Translations} from '../i18n/translations';

interface RecoveryViewProps {
  t: Translations;
  onBack: () => void;
}

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export function RecoveryView({t, onBack}: RecoveryViewProps) {
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [errors, setErrors] = useState<{email?: string; code?: string}>({});
  const [statusMessage, setStatusMessage] = useState('');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const nextErrors: {email?: string; code?: string} = {};

    if (!email.trim()) {
      nextErrors.email = t.errEmailRequired;
    } else if (!isValidEmail(email)) {
      nextErrors.email = t.errEmailInvalid;
    }

    if (!code.trim()) {
      nextErrors.code = t.errRecoveryCodeRequired;
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatusMessage('');
      return;
    }

    // Local preview only: clear input immediately and never send or store.
    setCode('');
    setStatusMessage(t.recoveryStatus);
  };

  return (
    <section
      aria-label={t.recoveryTitle}
      className="w-full rounded-[10px] px-8 pt-6 pb-9 transition-colors duration-200 sm:px-11"
      style={{
        backgroundColor: 'var(--card-bg)',
        boxShadow: 'var(--card-shadow)',
      }}
    >
      <button
        type="button"
        onClick={onBack}
        className="-ml-1.5 mb-3 inline-flex cursor-pointer items-center gap-1.5 rounded px-1.5 py-1 text-[14px] transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2"
        style={{
          color: 'var(--link-color)',
          outlineColor: 'var(--label-focus)',
        }}
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>{t.recoveryBack}</span>
      </button>

      <h1
        className="mb-4 text-[18px] font-medium"
        style={{color: 'var(--text-primary)'}}
      >
        {t.recoveryTitle}
      </h1>

      <form onSubmit={handleSubmit} noValidate autoComplete="off">
        <UnderlineField
          label={t.emailLabel}
          type="email"
          value={email}
          onChange={(val) => {
            setEmail(val);
            if (errors.email) setErrors((prev) => ({...prev, email: undefined}));
            if (statusMessage) setStatusMessage('');
          }}
          autoComplete="off"
          autoFocus
          error={errors.email}
        />

        <div className="mt-5">
          <UnderlineField
            label={t.recoveryCodeLabel}
            type="text"
            value={code}
            onChange={(val) => {
              setCode(val);
              if (errors.code) setErrors((prev) => ({...prev, code: undefined}));
              if (statusMessage) setStatusMessage('');
            }}
            autoComplete="off"
            error={errors.code}
          />
        </div>

        <button
          type="submit"
          className="mt-6 flex h-[48px] w-full cursor-pointer items-center justify-center rounded-[10px] text-[15px] font-medium transition-all duration-150 hover:brightness-105 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 whitespace-nowrap"
          style={{
            backgroundColor: 'var(--accent-bg)',
            color: 'var(--accent-text)',
            outlineColor: 'var(--label-focus)',
          }}
        >
          {t.recoverySubmit}
        </button>

        {statusMessage && (
          <p
            role="status"
            aria-live="polite"
            className="mt-3 text-center text-[12.5px]"
            style={{color: 'var(--link-color)'}}
          >
            {statusMessage}
          </p>
        )}
      </form>
    </section>
  );
}
