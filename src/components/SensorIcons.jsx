function SensorIcon({ children, ...props }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}

function Helix() {
  return (
    <g>
      <path d="M1 0c0 5 6 5 6 10M7 0c0 5-6 5-6 10M1.5 2h5M1.5 8h5" />
    </g>
  );
}

export function WeightIcon(props) {
  return (
    <SensorIcon {...props}>
      <path d="M10 7a7 7 0 0 1 12 0h3a3 3 0 0 1 3 3.5l-2.2 15a3 3 0 0 1-3 2.5H9.2a3 3 0 0 1-3-2.5L4 10.5A3 3 0 0 1 7 7Z" />
      <path d="M9 12a7 7 0 0 1 14 0ZM16 12l2-3" />
      <g transform="translate(12 15)">
        <Helix />
      </g>
    </SensorIcon>
  );
}

export function NutritionIcon(props) {
  return (
    <SensorIcon {...props}>
      <path d="M16 11c-2-2-5-3-8-1-5 3-5 9-2 14 2 4 5 6 8 4 1-.7 3-.7 4 0 3 2 6 0 8-4 3-5 3-11-2-14-3-2-6-1-8 1ZM16 11c0-3-1-5-3-7M17 8c0-4 3-6 8-6-.4 4-3 6-8 6Z" />
      <g transform="translate(12 14)">
        <Helix />
      </g>
    </SensorIcon>
  );
}

export function PerformanceIcon(props) {
  return (
    <SensorIcon {...props}>
      <rect x="5" y="9" width="6" height="14" rx="2" />
      <rect x="21" y="9" width="6" height="14" rx="2" />
      <path d="M5 12H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2m22-8h2a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1h-2M11 16h10" />
      <path d="M13 5c0 8 6 14 6 22M19 5c0 8-6 14-6 22M13.5 8h5m-5 16h5" />
    </SensorIcon>
  );
}

export function BurnoutIcon(props) {
  return (
    <SensorIcon {...props}>
      <path d="M16 7a4 4 0 0 0-8-1 5 5 0 0 0-4 6 5 5 0 0 0 0 8 5 5 0 0 0 4 6 4 4 0 0 0 8-1V7a4 4 0 0 1 8-1 5 5 0 0 1 4 6 4 4 0 0 1 1 4M8 6c0 2 1 3 3 3m-7 3c2-.5 4 .5 5 2m-5 6c2 .5 4-.5 5-2m-1 8c0-2 1-3 3-3m5-9c-1-2-3-3-5-2m5 9c-1-2-3-3-5-2M24 6c0 2-1 3-3 3m7 3c-2-.5-4 .5-5 2" />
      <g transform="translate(21 17)">
        <Helix />
      </g>
    </SensorIcon>
  );
}

export function BiologicalAgeIcon(props) {
  return (
    <SensorIcon {...props}>
      <path d="M7 3h18M7 29h18M9 3v3c0 4 2 7 7 10-5 3-7 6-7 10v3m14-26v3c0 4-2 7-7 10 5 3 7 6 7 10v3M11 8c3-1 6 2 10 0" />
      <g transform="translate(13 19) scale(.75)">
        <Helix />
      </g>
    </SensorIcon>
  );
}

export function BeautyIcon(props) {
  return (
    <SensorIcon {...props}>
      <path d="M12 5c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10ZM25 2c.5 3 2 4.5 5 5-3 .5-4.5 2-5 5-.5-3-2-4.5-5-5 3-.5 4.5-2 5-5Z" />
      <g transform="translate(22 18)">
        <Helix />
      </g>
    </SensorIcon>
  );
}

export const sensorIcons = {
  weight: WeightIcon,
  nutrition: NutritionIcon,
  performance: PerformanceIcon,
  burnout: BurnoutIcon,
  biologicalAge: BiologicalAgeIcon,
  beauty: BeautyIcon,
};
