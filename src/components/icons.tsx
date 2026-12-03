/* أيقونات SVG مخصصة لطب الأسنان — Custom dental SVG icons */

interface IconProps {
  className?: string;
}

/** سنّ طبيب الأسنان — Tooth */
export function ToothIcon({ className = "w-6 h-6" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 3.2c-1.5-1.1-3.5-1.6-5.3-1.1C4.3 2.7 3.1 4.7 3.4 7c.2 1.6.9 2.9 1.3 4.4.4 1.4.7 2.9.9 4.3.2 1.1.3 2.4 1.1 3.3.4.5 1.1.6 1.6.2.8-.5.9-1.6 1.1-2.4.1-.7.3-1.5.9-2 .5-.4 1.2-.4 1.7 0 .6.5.8 1.3.9 2 .2.8.3 1.9 1.1 2.4.5.4 1.2.3 1.6-.2.8-.9.9-2.2 1.1-3.3.2-1.4.5-2.9.9-4.3.4-1.5 1.1-2.8 1.3-4.4.3-2.3-.9-4.3-3.3-4.9-1.8-.5-3.8 0-5.3 1.1z" />
    </svg>
  );
}

/** زراعة الأسنان — Implant */
export function ImplantIcon({ className = "w-6 h-6" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {/* crown */}
      <path d="M8.2 3.4c.9-.6 2-.9 3-.9h1.6c1 0 2.1.3 3 .9.7.5.9 1.4.6 2.2l-.7 2c-.2.6-.8 1-1.4 1H9.7c-.6 0-1.2-.4-1.4-1l-.7-2c-.3-.8-.1-1.7.6-2.2z" fill="currentColor" stroke="none" />
      {/* screw body */}
      <path d="M9.5 10.5h5l-.6 2.2H10.1l-.6-2.2z" />
      <path d="M10.1 14.6h3.8l-.5 1.9h-2.8l-.5-1.9z" />
      <path d="M10.6 18.4h2.8l-.4 1.5c-.1.5-.5.8-1 .8s-.9-.3-1-.8l-.4-1.5z" />
      <path d="M9.2 12.7h5.6M9.7 16.5h4.6" />
    </svg>
  );
}

/** تقويم الأسنان — Braces */
export function BracesIcon({ className = "w-6 h-6" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M2.5 12h19" />
      <rect x="4" y="9.2" width="3.4" height="5.6" rx="1" />
      <rect x="10.3" y="9.2" width="3.4" height="5.6" rx="1" />
      <rect x="16.6" y="9.2" width="3.4" height="5.6" rx="1" />
      <path d="M5.7 9.2V6.8M12 9.2V6.8M18.3 9.2V6.8" />
      <path d="M5.7 14.8v2.4M12 14.8v2.4M18.3 14.8v2.4" />
    </svg>
  );
}

/** علاج العصب — Root canal */
export function RootCanalIcon({ className = "w-6 h-6" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path
        d="M12 3.2c-1.5-1.1-3.5-1.6-5.3-1.1C4.3 2.7 3.1 4.7 3.4 7c.2 1.6.9 2.9 1.3 4.4.4 1.4.7 2.9.9 4.3.2 1.1.3 2.4 1.1 3.3.4.5 1.1.6 1.6.2.8-.5.9-1.6 1.1-2.4.1-.7.3-1.5.9-2 .5-.4 1.2-.4 1.7 0 .6.5.8 1.3.9 2 .2.8.3 1.9 1.1 2.4.5.4 1.2.3 1.6-.2.8-.9.9-2.2 1.1-3.3.2-1.4.5-2.9.9-4.3.4-1.5 1.1-2.8 1.3-4.4.3-2.3-.9-4.3-3.3-4.9-1.8-.5-3.8 0-5.3 1.1z"
        fill="currentColor"
        stroke="none"
        opacity="0.35"
      />
      {/* canal lines */}
      <path d="M12 6.5v4" strokeWidth="1.6" />
      <path d="M12 10.5c0 2.5-1.8 3.5-2.4 5.5-.3 1-.2 2.2.4 3" strokeWidth="1.6" />
      <path d="M12 10.5c0 2.5 1.8 3.5 2.4 5.5.3 1 .2 2.2-.4 3" strokeWidth="1.6" />
    </svg>
  );
}

/** شعار العيادة — Clinic logo mark */
export function LogoMark({ className = "w-10 h-10" }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="logo-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6EE7C8" />
          <stop offset="0.55" stopColor="#2DD4BF" />
          <stop offset="1" stopColor="#38BDF8" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="18" fill="rgba(255,255,255,0.06)" />
      <rect width="64" height="64" rx="18" fill="none" stroke="url(#logo-g)" strokeWidth="1.6" opacity="0.7" />
      <path
        fill="url(#logo-g)"
        d="M32 13c-3-2.2-6.9-3.1-10.4-2.2C16.9 12 14.6 15.9 15.1 20.3c.4 3 1.6 5.5 2.5 8.3.8 2.7 1.3 5.4 1.8 8.1.3 2.1.6 4.6 2 6.2.8.9 2 .9 3 .3 1.4-1 1.7-2.9 2-4.5.3-1.3.6-2.8 1.7-3.7 1-.8 2.4-.8 3.4 0 1.1.9 1.4 2.4 1.7 3.7.3 1.6.6 3.5 2 4.5 1 .6 2.2.6 3-.3 1.4-1.6 1.7-4.1 2-6.2.5-2.7 1-5.4 1.8-8.1.9-2.8 2.1-5.3 2.5-8.3.5-4.4-1.8-8.3-6.5-9.5C38.9 9.9 35 10.8 32 13z"
      />
      <path
        d="M32 20v8"
        stroke="#071426"
        strokeWidth="2.6"
        strokeLinecap="round"
        opacity="0.55"
      />
    </svg>
  );
}
