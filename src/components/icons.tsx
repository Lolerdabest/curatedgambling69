import type { SVGProps } from 'react';

export const LogoIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    <path d="M12 2v15.77" />
  </svg>
);

export const DragonTowerIcon = (props: SVGProps<SVGSVGElement>) => (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
        <path d="M22 19.5v-15a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v15" />
        <path d="M14 19.5v-5.5a2 2 0 0 0-2-2h-1" />
        <path d="M10 19.5V14" />
        <path d="M4 11.5h16" />
        <path d="M4 7.5h16" />
        <path d="M14 2.5v1.5" />
        <path d="M10 2.5v1.5" />
    </svg>
);

export const RouletteWheelIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="10" />
    <circle cx="12" cy="12" r="3" />
    <path d="M12 2L12 5" />
    <path d="M12 19L12 22" />
    <path d="M22 12L19 12" />
    <path d="M5 12L2 12" />
    <path d="M19.07 4.93L17 7" />
    <path d="M7 17L4.93 19.07" />
    <path d="M19.07 19.07L17 17" />
    <path d="M7 7L4.93 4.93" />
  </svg>
);
