interface PlatformIconsProps {
  androidTitle: string;
  iosTitle: string;
  fdroidTitle: string;
  onSelect: () => void;
}

export function PlatformIcons({
  androidTitle,
  iosTitle,
  fdroidTitle,
  onSelect,
}: PlatformIconsProps) {
  return (
    <div className="mt-8 flex items-center justify-center gap-6">
      <button
        type="button"
        title={androidTitle}
        aria-label={androidTitle}
        onClick={onSelect}
        className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-2"
        style={{color: 'var(--icon-fill)', outlineColor: 'var(--label-focus)'}}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 40 40"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="m29.759 15.63 3.318-5.639a.65.65 0 0 0 .067-.5.66.66 0 0 0-.558-.485.68.68 0 0 0-.496.13.7.7 0 0 0-.172.193l-3.36 5.711c-2.564-1.15-5.451-1.79-8.556-1.79s-5.991.641-8.556 1.79l-3.36-5.71a.684.684 0 0 0-.919-.24.65.65 0 0 0-.244.901l3.311 5.64C4.516 18.668.64 24.35 0 31h40c-.64-6.65-4.516-12.332-10.241-15.37m-18.943 9.86a1.7 1.7 0 0 1-.931-.278 1.65 1.65 0 0 1-.618-.738 1.62 1.62 0 0 1 .364-1.792 1.71 1.71 0 0 1 1.827-.357c.306.125.568.336.752.606a1.62 1.62 0 0 1-.208 2.077 1.7 1.7 0 0 1-1.186.482m18.36 0a1.7 1.7 0 0 1-.93-.281 1.65 1.65 0 0 1-.614-.74A1.615 1.615 0 0 1 28 22.68a1.71 1.71 0 0 1 1.826-.354c.306.126.567.336.751.607a1.62 1.62 0 0 1-.21 2.077 1.68 1.68 0 0 1-1.188.48z" />
        </svg>
      </button>

      <button
        type="button"
        title={iosTitle}
        aria-label={iosTitle}
        onClick={onSelect}
        className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-2"
        style={{color: 'var(--icon-fill)', outlineColor: 'var(--label-focus)'}}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 40 40"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M28.458 9.362c-3.6 0-5.121 1.718-7.628 1.718-2.57 0-4.531-1.706-7.65-1.706-3.054 0-6.31 1.864-8.378 5.04-2.903 4.478-2.41 12.913 2.292 20.098 1.682 2.572 3.929 5.457 6.875 5.488h.053c2.56 0 3.321-1.677 6.845-1.696h.054c3.471 0 4.168 1.686 6.717 1.686h.054c2.946-.031 5.313-3.227 6.995-5.79 1.21-1.842 1.66-2.767 2.589-4.852-6.802-2.582-7.895-12.225-1.168-15.922-2.053-2.571-4.939-4.06-7.659-4.06z" />
          <path d="M27.666 0c-2.143.146-4.643 1.51-6.107 3.29-1.329 1.615-2.421 4.01-1.993 6.332h.172c2.282 0 4.617-1.374 5.981-3.135 1.314-1.676 2.31-4.05 1.947-6.487" />
        </svg>
      </button>

      <button
        type="button"
        title={fdroidTitle}
        aria-label={fdroidTitle}
        onClick={onSelect}
        className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-2"
        style={{color: 'var(--icon-fill)', outlineColor: 'var(--label-focus)'}}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 40 40"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M33.652 17.142c1.413 0 2.56 1.181 2.56 2.637v17.582c0 1.457-1.147 2.638-2.56 2.638H6.344c-1.414 0-2.56-1.18-2.56-2.638V19.78c0-1.457 1.146-2.638 2.56-2.638zM20 18.839c-5.241 0-9.463 4.374-9.463 9.732s4.222 9.73 9.463 9.731c5.242 0 9.463-4.374 9.463-9.732S25.242 18.84 20 18.84Zm0 2.671c3.76 0 6.837 3.145 6.837 7.06 0 3.916-3.077 7.061-6.837 7.061s-6.837-3.145-6.837-7.06c0-3.916 3.077-7.06 6.837-7.061m0 1.565c-2.459 0-4.54 1.745-5.15 4.088h2.743c.473-.866 1.361-1.45 2.406-1.45 1.547 0 2.773 1.263 2.774 2.857 0 1.593-1.227 2.857-2.774 2.857-1.115 0-2.057-.662-2.5-1.626h-2.691c.548 2.431 2.672 4.263 5.191 4.264 2.93 0 5.334-2.476 5.334-5.495s-2.403-5.495-5.334-5.495ZM36.898.692a1.71 1.71 0 0 1 2.42-.332c.759.588.906 1.691.328 2.462l-3.44 4.583c0 .022.004.044.004.066v6.154c0 1.457-1.146 2.637-2.56 2.637H6.345c-1.414 0-2.56-1.18-2.56-2.637V7.471l.002-.073L.354 2.822A1.78 1.78 0 0 1 .68.36a1.71 1.71 0 0 1 2.422.332l3.111 4.147q.065-.005.13-.006h27.309q.068.002.134.007L36.9.692Zm-25.114 7.44c-1.59 0-2.88 1.328-2.88 2.967 0 1.638 1.29 2.967 2.88 2.968s2.88-1.33 2.88-2.968c0-1.639-1.29-2.967-2.88-2.967m16.644 0c-1.59 0-2.88 1.328-2.88 2.967 0 1.638 1.29 2.967 2.88 2.968s2.88-1.33 2.88-2.968-1.29-2.967-2.88-2.967"
          />
        </svg>
      </button>
    </div>
  );
}
