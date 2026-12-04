import type * as React from 'react';

/** What every icon accepts. */
export type IconProps = {
  /** Width and height in pixels. Each icon defaults to the size it was drawn at. */
  size?: number;
  className?: string;
};

type IconBaseProps = IconProps & {
  /** The side of the square the icon is drawn on. */
  grid: number;
  strokeWidth: number;
  children: React.ReactNode;
};

/** The <svg> all icons share: a line drawing in the current text colour, hidden from screen readers. */
export function IconBase({ grid, strokeWidth, size = grid, className, children }: IconBaseProps) {
  return (
    <svg
      className={className}
      viewBox={'0 0 ' + grid + ' ' + grid}
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}
