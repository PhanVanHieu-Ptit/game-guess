import type { ReactNode } from 'react';
import styles from './tet.module.css';

/** Lời nhân vật thay đổi theo thao tác; không nói trước lời giải. */
export function TetDialogue({
  speaker,
  children,
}: {
  speaker: string;
  children: ReactNode;
}) {
  return (
    <p className={styles.dialogue} role="status" aria-live="polite">
      <span className={styles.portrait} aria-hidden="true">
        {speaker.replace(':', '').slice(0, 1)}
      </span>
      <span>
        <strong>{speaker}</strong> {children}
      </span>
    </p>
  );
}
