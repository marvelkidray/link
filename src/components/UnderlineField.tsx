import {useId, useState, type ReactNode} from 'react';

interface UnderlineFieldProps {
  label: string;
  type: string;
  value: string;
  onChange: (value: string) => void;
  autoComplete?: string;
  autoFocus?: boolean;
  trailing?: ReactNode;
  error?: string;
}

export function UnderlineField({
  label,
  type,
  value,
  onChange,
  autoComplete,
  autoFocus,
  trailing,
  error,
}: UnderlineFieldProps) {
  const id = useId();
  const [focused, setFocused] = useState(false);
  const isFloated = focused || value.length > 0;

  return (
    <div className="w-full">
      <div className="relative pt-4">
        <label
          htmlFor={id}
          className={`pointer-events-none absolute left-0 italic transition-all duration-150 ease-out origin-left ${
            isFloated
              ? 'top-0 text-[12px] leading-tight'
              : 'top-[22px] text-[15px] leading-snug'
          }`}
          style={{
            color: error
              ? 'var(--error-text)'
              : isFloated
                ? 'var(--label-focus)'
                : 'var(--text-primary)',
          }}
        >
          {label}
        </label>

        <input
          id={id}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          autoComplete={autoComplete}
          autoFocus={autoFocus}
          aria-invalid={Boolean(error)}
          className={`login-input w-full py-2 text-[15px] leading-snug ${
            trailing ? 'pr-9' : 'pr-0'
          }`}
          style={error ? {borderBottomColor: 'var(--error-text)'} : undefined}
        />

        {trailing && (
          <div className="absolute right-0 bottom-1.5 flex items-center">
            {trailing}
          </div>
        )}
      </div>

      {error && (
        <p
          role="alert"
          className="mt-1.5 text-[12px] leading-snug"
          style={{color: 'var(--error-text)'}}
        >
          {error}
        </p>
      )}
    </div>
  );
}
