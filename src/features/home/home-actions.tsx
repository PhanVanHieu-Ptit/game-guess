'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { countCompleted, nextPlayable } from '@/domain/progress/unlock';
import { UNLOCK_ALL } from '@/features/config';
import { StorageNotice } from '@/features/game-shell/storage-notice';
import { strings } from '@/features/strings';
import { ButtonLink } from '@/features/ui/button';
import { LEVEL_METAS } from '@/levels';
import { JourneyCard, StampCollection } from '@/features/journey/journey-card';
import { PrizeLadder } from '@/features/journey/prize-ladder';
import { ensureProgressHydrated, useProgress } from '@/stores/progress';
import styles from './home.module.css';

/**
 * Các lối vào của trang chủ: Chơi / Chơi tiếp, Đố mẹo mỗi ngày, Chọn màn. Nút chính phụ thuộc tiến trình nên chờ
 * nạp xong mới hiện (giữ chỗ trong lúc chờ), để không lệch với HTML máy chủ (docs/TECH.md mục 6).
 */
export function HomeActions() {
  useEffect(() => {
    ensureProgressHydrated();
  }, []);
  const hydrated = useProgress((state) => state.hydrated);
  const results = useProgress((state) => state.levels);

  const completed = countCompleted(LEVEL_METAS, results);
  const target = nextPlayable(LEVEL_METAS, results, UNLOCK_ALL);
  const first = LEVEL_METAS[0];

  let primary;
  if (!hydrated) {
    primary = <div className={styles.skeleton} aria-hidden="true" />;
  } else if (target && completed > 0) {
    primary = (
      <ButtonLink block variant="primary" href={`/play/${target.id}`}>
        <span className={styles.stack}>
          {strings.home.playContinue}
          <span className={styles.sub}>
            {strings.home.continueTo(target.ordinal, LEVEL_METAS.length)}
          </span>
        </span>
      </ButtonLink>
    );
  } else if (target) {
    primary = (
      <ButtonLink block variant="primary" href={`/play/${target.id}`}>
        {strings.home.play}
      </ButtonLink>
    );
  } else {
    // Đã có kết quả cho mọi màn hiện có.
    primary = (
      <>
        <p className={styles.allDone}>{strings.home.allDone}</p>
        <ButtonLink block variant="primary" href={`/play/${first.id}`}>
          {strings.home.playAgain}
        </ButtonLink>
      </>
    );
  }

  return (
    <nav className={styles.menu} aria-label={strings.home.menuLabel}>
      <section className={styles.adventure} aria-label="Cuộc truy tìm cuốn sổ">
        <div className={styles.adventureHeader}>
          <span className={styles.modeIcon} aria-hidden="true">
            ✳
          </span>
          <div>
            <p className={styles.modeLabel}>CHẾ ĐỘ CỐT TRUYỆN</p>
            <h2>Đi tìm bí mật của ngoại</h2>
          </div>
        </div>
        <p className={styles.adventureCopy}>
          Không chỉ trả lời. Chạm, kéo, đổi góc nhìn và tìm những điều đang bị
          giấu.
        </p>
        {primary}
        {hydrated && (
          <JourneyCard ordinal={target?.ordinal ?? LEVEL_METAS.length} />
        )}
      </section>
      <Link className={styles.rush} data-touch-target href="/rush">
        <span className={styles.rushEyebrow}>
          <span aria-hidden="true">ϟ</span> ĐẤU TRÍ 60 GIÂY
        </span>
        <span className={styles.rushTitle}>
          60 giây.
          <br />
          Nhanh hơn cái bẫy.
        </span>
        <span className={styles.rushHint}>
          3 mạng · 6 kiểu bẫy · Combo tăng điểm
        </span>
        <span className={styles.rushCta}>Vào đấu trí ngay</span>
      </Link>
      <Link className={styles.daily} data-touch-target href="/daily">
        <span className={styles.dailyTitle}>{strings.home.daily}</span>
        <span className={styles.dailyHint}>{strings.home.dailyHint}</span>
      </Link>
      <div className={styles.extras}>
        <ButtonLink block href="/levels">
          {strings.home.levels}
        </ButtonLink>
        <details className={styles.journal}>
          <summary data-touch-target>Hồ sơ hành trình & thang điểm</summary>
          <PrizeLadder />
        </details>
      </div>
      <div className={styles.passport}>
        <StampCollection />
      </div>
      <StorageNotice />
    </nav>
  );
}
