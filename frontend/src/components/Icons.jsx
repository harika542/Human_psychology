export function BrainLogoIcon({ size = 22 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M9.5 4.5a3 3 0 0 0-3 3c0 .4.08.78.22 1.13A3.25 3.25 0 0 0 4.5 11.7c0 1.2.65 2.24 1.62 2.8A3 3 0 0 0 9 18.5h1.5V4.5H9.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14.5 4.5a3 3 0 0 1 3 3c0 .4-.08.78-.22 1.13a3.25 3.25 0 0 1 2.22 3.07c0 1.2-.65 2.24-1.62 2.8A3 3 0 0 1 15 18.5h-1.5V4.5h1Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12 4.5v15"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M8.5 9.5c1 0 1.75.75 1.75 1.75M15.5 9.5c-1 0-1.75.75-1.75 1.75M8.75 14c.85 0 1.5-.6 1.5-1.4M15.25 14c-.85 0-1.5-.6-1.5-1.4"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function NeuralNetworkArt() {
  return (
    <svg
      className="neural-art-svg"
      viewBox="0 0 180 64"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M18 42C40 18 68 18 90 34C112 50 140 46 162 22"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeOpacity="0.35"
      />
      <path
        d="M18 22C46 44 74 44 90 34C106 24 134 16 162 42"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeOpacity="0.22"
      />
      <path
        d="M52 20L90 34L128 24M52 44L90 34L128 44"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="2 3"
        strokeOpacity="0.3"
      />
      <circle cx="18" cy="22" r="2.5" fill="currentColor" fillOpacity="0.45" />
      <circle cx="18" cy="42" r="2.5" fill="currentColor" fillOpacity="0.45" />
      <circle cx="52" cy="20" r="3" fill="currentColor" fillOpacity="0.6" />
      <circle cx="52" cy="44" r="2.5" fill="currentColor" fillOpacity="0.45" />
      <circle cx="90" cy="34" r="4" fill="currentColor" fillOpacity="0.85" />
      <circle cx="128" cy="24" r="3" fill="currentColor" fillOpacity="0.6" />
      <circle cx="128" cy="44" r="2.5" fill="currentColor" fillOpacity="0.45" />
      <circle cx="162" cy="22" r="2.5" fill="currentColor" fillOpacity="0.45" />
      <circle cx="162" cy="42" r="2.5" fill="currentColor" fillOpacity="0.45" />
    </svg>
  );
}

export function ChatIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M3.5 5.5A2.5 2.5 0 0 1 6 3h8a2.5 2.5 0 0 1 2.5 2.5v6A2.5 2.5 0 0 1 14 14H8l-3.5 3v-3.2A2.5 2.5 0 0 1 3.5 11.5v-6Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function InfoIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <circle cx="10" cy="10" r="7.25" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M10 9.25V14M10 6.5h.01"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function LayersIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M10 3L17 6.75L10 10.5L3 6.75L10 3Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M3 10.25L10 14L17 10.25M3 13.75L10 17.5L17 13.75"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function BookOpenIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M10 5.5C8.6 4.4 6.6 4 3.5 4.25v11c3-.25 5 .15 6.5 1.25 1.5-1.1 3.5-1.5 6.5-1.25v-11C13.4 4 11.4 4.4 10 5.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M10 5.5v11" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function MemoryIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <circle cx="6" cy="6" r="2.2" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="14" cy="6" r="2.2" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="10" cy="14" r="2.2" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M7.8 7.2L12.2 7.2M7 7.9L9.1 12M13 7.9L10.9 12"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CognitionIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M10 2.75a5.25 5.25 0 0 0-3.3 9.34c.55.44.8 1.04.8 1.66V15h5v-1.25c0-.62.25-1.22.8-1.66A5.25 5.25 0 0 0 10 2.75Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M8 17.25h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function WellbeingIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M10 16.5s-6-3.7-6-8.2A3.55 3.55 0 0 1 10 5.9a3.55 3.55 0 0 1 6 2.4c0 4.5-6 8.2-6 8.2Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function NeuronIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <circle cx="10" cy="10" r="2.75" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M10 3v4.25M10 12.75V17M3 10h4.25M12.75 10H17M5.1 5.1l2.95 2.95M11.95 11.95l2.95 2.95M14.9 5.1l-2.95 2.95M8.05 11.95L5.1 14.9"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ArrowUpIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M8 13V3M8 3L3.5 7.5M8 3L12.5 7.5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ArrowUpRightIcon({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ChevronDownIcon({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M4 6L8 10L12 6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CopyIcon({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <rect x="5.5" y="5.5" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="M10.5 3.5V3C10.5 2.17 9.83 1.5 9 1.5H3C2.17 1.5 1.5 2.17 1.5 3V9C1.5 9.83 2.17 10.5 3 10.5H3.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CheckIcon({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M3.5 8.5L6.5 11.5L12.5 4.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PlusIcon({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M8 3V13M3 8H13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
