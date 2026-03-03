import type React from 'react';

export interface IconProps extends React.SVGProps<SVGSVGElement> {
  fillColor?: string;
  className?: string;
  children?: React.ReactNode;
}

const DEFAULT_STROKE = "#2D3436"; // Charcoal Soft
const DEFAULT_FILL = "rgba(255, 159, 67, 0.15)"; // Honey Amber with low opacity

export const IconBase = ({ children, className, ...props }: IconProps) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke={DEFAULT_STROKE}
    strokeWidth="2.5" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
    {...props}
  >
    {children}
  </svg>
);

export const IconPaw = (props: IconProps) => (
  <IconBase {...props}>
    <path d="M12 14C13.6569 14 15 12.6569 15 11C15 9.34315 13.6569 8 12 8C10.3431 8 9 9.34315 9 11C9 12.6569 10.3431 14 12 14Z" fill={props.fillColor || DEFAULT_FILL} />
    <path d="M16.5 6.5C17.3284 6.5 18 5.82843 18 5C18 4.17157 17.3284 3.5 16.5 3.5C15.6716 3.5 15 4.17157 15 5C15 5.82843 15.6716 6.5 16.5 6.5Z" fill={props.fillColor || DEFAULT_FILL} />
    <path d="M7.5 6.5C8.32843 6.5 9 5.82843 9 5C9 4.17157 8.32843 3.5 7.5 3.5C6.67157 3.5 6 4.17157 6 5C6 5.82843 6.67157 6.5 7.5 6.5Z" fill={props.fillColor || DEFAULT_FILL} />
    <path d="M20 10C20.5523 10 21 9.55228 21 9C21 8.44772 20.5523 8 20 8C19.4477 8 19 8.44772 19 9C19 9.55228 19.4477 10 20 10Z" fill={props.fillColor || DEFAULT_FILL} />
    <path d="M4 10C4.55228 10 5 9.55228 5 9C5 8.44772 4.55228 8 4 8C3.44772 8 3 8.44772 3 9C3 9.55228 3.44772 10 4 10Z" fill={props.fillColor || DEFAULT_FILL} />
    <path d="M12 14C9 14 7 16 7 18.5C7 20.5 9 22 12 22C15 22 17 20.5 17 18.5C17 16 15 14 12 14Z" fill={props.fillColor || DEFAULT_FILL} />
  </IconBase>
);

export const IconEyes = (props: IconProps) => (
  <IconBase {...props}>
    <circle cx="8" cy="12" r="4" fill={props.fillColor || DEFAULT_FILL} />
    <circle cx="16" cy="12" r="4" fill={props.fillColor || DEFAULT_FILL} />
    <path d="M10 10L10.01 10" strokeWidth="3" stroke="white" />
    <path d="M18 10L18.01 10" strokeWidth="3" stroke="white" />
  </IconBase>
);

export const IconHat = (props: IconProps) => (
  <IconBase {...props}>
    <path d="M6 16L18 14" />
    <path d="M7 16L8 8L16 6L17 14" fill={props.fillColor || DEFAULT_FILL} />
    <path d="M7.5 12L16.5 10.5" strokeWidth="1.5" />
  </IconBase>
);

export const IconScarf = (props: IconProps) => (
  <IconBase {...props}>
    <path d="M8 10C8 7.79086 9.79086 6 12 6C14.2091 6 16 7.79086 16 10V12H8V10Z" fill={props.fillColor || DEFAULT_FILL} />
    <path d="M8 12H16V14C16 16.2091 14.2091 18 12 18H8V12Z" fill={props.fillColor || DEFAULT_FILL} />
    <path d="M12 14L14 20L18 19L16 12" fill={props.fillColor || DEFAULT_FILL} />
  </IconBase>
);

export const IconShuffle = (props: IconProps) => (
  <IconBase {...props}>
    <path d="M16 3H21V8" />
    <path d="M4 20L21 3" />
    <path d="M21 16V21H16" />
    <path d="M15 15L21 21" />
    <path d="M4 4L9 9" />
  </IconBase>
);
