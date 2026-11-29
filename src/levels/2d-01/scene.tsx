'use client';

import { useRef, useState } from 'react';
import { TetDialogue } from '@/engine/stage2d/tet-dialogue';
import { CourtyardArt } from '@/engine/stage2d/courtyard-art';
import tet from '@/engine/stage2d/tet.module.css';
import type { SceneProps } from '@/engine/scene';
import { useDrag } from '@/engine/input/use-drag';
import {
  ArtButton,
  Kid,
  PuzzleArt,
  usePuzzleFeedback,
} from '@/engine/stage2d/puzzle-art';
import styles from '@/engine/stage2d/puzzle.module.css';

export default function Scene({ onSolved, onWrong, onProgress }: SceneProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [child, setChild] = useState<number | null>(null);
  const { reaction, wrong } = usePuzzleFeedback(onWrong);
  const envelope = useDrag({
    svgRef,
    initialPosition: { x: 262, y: 260 },
    target: { x: 20, y: 218, width: 120, height: 124 },
    onDrop: onProgress,
    onMiss: () => wrong('miss'),
    onProgress,
  });
  return (
    <div className={styles.scene}>
      <PuzzleArt
        svgRef={svgRef}
        label="Bốn bé và bao lì xì khổng lồ"
        reaction={reaction}
        height={336}
      >
        <CourtyardArt />
        {[46, 120, 194, 268].map((x, index) => (
          <ArtButton
            key={x}
            label={`Bé ${index + 1}`}
            x={x - 30}
            y={100}
            height={100}
            onPress={() => {
              setChild(index);
              wrong('child');
            }}
          >
            <g
              key={child === index ? reaction : 'still'}
              className={child === index ? tet.react : undefined}
            >
              <Kid
                x={x}
                y={110 + index * 4}
                shirt={['#648c7a', '#dfb956', '#b5877b', '#809d5f'][index]}
              />
            </g>
          </ArtButton>
        ))}
        <g
          {...envelope.targetProps}
          aria-label="Chỗ trống bên trái"
          data-touch-target
        >
          <rect
            x={20}
            y={218}
            width={120}
            height={124}
            rx={18}
            fill="#e8d4ab"
            stroke={envelope.selected ? '#53794f' : '#ba956d'}
            strokeDasharray={envelope.selected ? '7 8' : undefined}
          />
        </g>
        {envelope.placed ? (
          <ArtButton
            label="Bé nhỏ nhất"
            x={232}
            y={225}
            width={60}
            height={90}
            onPress={onSolved}
          >
            <Kid x={262} y={241} shirt="#d16a48" small />
          </ArtButton>
        ) : (
          <Kid x={262} y={241} shirt="#d16a48" small />
        )}
        <g
          {...envelope.dragProps}
          aria-label="Bao lì xì"
          data-touch-target
          transform={`translate(${envelope.position.x} ${envelope.position.y})`}
        >
          <rect
            x={-50}
            y={-62}
            width={100}
            height={124}
            rx={12}
            fill="#c85f3d"
            stroke={envelope.selected ? '#266b50' : '#92482f'}
            strokeWidth={envelope.selected ? 4 : 2}
          />
          <rect
            x={-43}
            y={-55}
            width={86}
            height={110}
            rx={7}
            fill="none"
            stroke="#e4a962"
            strokeWidth={1}
          />
          <path
            d="M-48-48L0-12l48-36"
            fill="#dd7950"
            stroke="#a45335"
            strokeWidth={2}
          />
          <circle
            cy={16}
            r={23}
            fill="#e9bd63"
            stroke="#f5dba0"
            strokeWidth={2}
          />
          <path d="M-9 16h18m-9-9v18" stroke="#a44f32" />
        </g>
        {!envelope.placed && (
          <g stroke="#344d3d" fill="#ffd0a1">
            <ellipse cx={251} cy={326} rx={7} ry={4} />
            <ellipse cx={273} cy={326} rx={7} ry={4} />
          </g>
        )}
      </PuzzleArt>
      <TetDialogue
        speaker={
          envelope.placed
            ? 'Bé út:'
            : child !== null
              ? `Bé ${child + 1}:`
              : 'Ông:'
        }
      >
        {envelope.placed
          ? 'Suỵt! Con thấy người cầm sổ ra bờ ao. Chạm con rồi con kể!'
          : envelope.selected
            ? 'Chọn bao rồi, chạm chỗ trống bên trái để dời nhé.'
            : child !== null
              ? 'Con cũng nhỏ… nhưng hình như còn thiếu một đứa!'
              : 'Bốn đứa ở đây mà nghe năm tiếng cười… Đứa thứ năm đang giữ bí mật đấy!'}
      </TetDialogue>
    </div>
  );
}
