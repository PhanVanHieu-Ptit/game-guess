'use client';

import { useState, type ReactNode, type Ref } from 'react';
import { Stage2D } from './stage-2d';
import styles from './puzzle.module.css';

/** Phản hồi của cảnh vẫn đi qua khung chơi; bộ đếm chỉ để chạy lại nét rung. */
export function usePuzzleFeedback(onWrong: (code?: string) => void) {
  const [reaction, setReaction] = useState(0);
  return {
    reaction,
    wrong: (code?: string) => {
      setReaction((value) => value + 1);
      onWrong(code);
    },
  };
}

export function PuzzleArt({
  children,
  label,
  reaction = 0,
  height = 360,
  svgRef,
}: {
  children: ReactNode;
  label: string;
  reaction?: number;
  height?: number;
  svgRef?: Ref<SVGSVGElement>;
}) {
  return (
    <div className={styles.art} style={{ aspectRatio: `360 / ${height}` }}>
      <Stage2D ref={svgRef} label={label} width={360} height={height}>
        <PuzzleDrawing reaction={reaction}>{children}</PuzzleDrawing>
      </Stage2D>
    </div>
  );
}

export function PuzzleDrawing({
  children,
  reaction = 0,
}: {
  children: ReactNode;
  reaction?: number;
}) {
  return (
    <g
      key={reaction}
      data-testid="puzzle-art"
      data-reaction={reaction}
      className={reaction > 0 ? styles.wiggle : undefined}
      stroke="#344d3d"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </g>
  );
}

/** Hộp chạm SVG rộng hơn hình vẽ; không đòi dò đúng nét. */
export function ArtButton({
  label,
  onPress,
  x,
  y,
  width = 60,
  height = 60,
  children,
}: {
  label: string;
  onPress(): void;
  x: number;
  y: number;
  width?: number;
  height?: number;
  children: ReactNode;
}) {
  return (
    <g
      role="button"
      aria-label={label}
      tabIndex={0}
      data-touch-target
      onClick={onPress}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          onPress();
        }
      }}
      style={{ cursor: 'pointer' }}
    >
      <g aria-hidden="true">{children}</g>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        fill="transparent"
        stroke="none"
      />
    </g>
  );
}

/** Nhân vật mặc áo Tết, có khối sáng tối và biểu cảm. Tọa độ gốc ở đỉnh đầu. */
export function Kid({
  x,
  y,
  shirt = '#6c9e96',
  small = false,
}: {
  x: number;
  y: number;
  shirt?: string;
  small?: boolean;
}) {
  return (
    <g
      transform={`translate(${x} ${y}) scale(${small ? 0.72 : 1})`}
      stroke="#344d3d"
      strokeWidth={1.5}
    >
      <ellipse
        cy={77}
        rx={22}
        ry={4}
        fill="#795c3c"
        opacity={0.15}
        stroke="none"
      />
      <path d="M-13 54v17h9l4-17m3 0 2 17h9V54" fill="#f1b98d" />
      <path
        d="M-14 68q10-2 11 8h-17q0-7 6-8m20 0q12-2 14 8H4z"
        fill="#425547"
      />
      <path d="m-17 31-9 15 5 5 13-14m25-6 9 15-5 5L8 37" fill={shirt} />
      <circle cx={-24} cy={49} r={4} fill="#f2c496" />
      <circle cx={24} cy={49} r={4} fill="#f2c496" />
      <path d="M-13 27q13-5 26 0l5 32H-18z" fill={shirt} />
      <path
        d="M7 28q-3 19 6 30H5q-5-18 2-30"
        fill="#243f36"
        opacity={0.12}
        stroke="none"
      />
      <path
        d="m-5 26 5 8 6-8m-6 8v23"
        fill="#f9e9b9"
        stroke="#f9e9b9"
        strokeWidth={1}
      />
      <g fill="#f5d48a" stroke="none">
        <circle cx={6} cy={40} r={1.5} />
        <circle cx={6} cy={48} r={1.5} />
      </g>
      <ellipse cx={-18} cy={14} rx={4} ry={5} fill="#eab38c" />
      <ellipse cx={18} cy={14} rx={4} ry={5} fill="#eab38c" />
      <path d="M-18 8q0-22 18-22T18 8v8q-1 17-18 17t-18-17z" fill="#f4c69a" />
      <path
        d="M-17 3q-3-19 20-17 20 2 16 23L9 2 2-2l-5 9-5-5-9 10z"
        fill="#344d3d"
      />
      {x % 3 === 0 && (
        <path
          d="M-13-8q-19-16-22 1l15 10m31-11q19-16 22 1L20 3"
          fill="#344d3d"
        />
      )}
      <path
        d="M-7 12v3m14-3v3"
        fill="none"
        strokeWidth={2.4}
        strokeLinecap="round"
      />
      <ellipse cx={-11} cy={21} rx={4} ry={2.5} fill="#df9c7f" stroke="none" />
      <ellipse cx={11} cy={21} rx={4} ry={2.5} fill="#df9c7f" stroke="none" />
      <path d="M-4 23q4 5 8 0" fill="none" strokeLinecap="round" />
    </g>
  );
}
