import { strings } from '@/features/strings';
import { HomeActions } from './home-actions';
import { VillageArt } from './village-art';
import styles from './home.module.css';

export function HomeScreen() {
  return (
    <main className={`page ${styles.home}`}>
      <header className={styles.masthead}>
        <span className={styles.wordmark}>
          <span aria-hidden="true">✳</span> Lắt Léo
        </span>
        <span className={styles.edition}>Một cuộc phiêu lưu rất Việt</span>
      </header>
      <section className={styles.hero} aria-labelledby="game-title">
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>CHUYỆN LẠ Ở XÓM NHỎ</p>
          <h1 id="game-title" className={styles.title}>
            {strings.appName}
            <span aria-hidden="true">.</span>
          </h1>
          <p className={styles.hook}>
            Cuốn sổ biến mất.
            <br />
            Cả xóm giấu điều gì?
          </p>
          <p className={styles.tagline}>
            Ngoại để lại một lời nhắn: “Đừng tin điều con thấy đầu tiên.” Lần
            theo 42 câu đố, tìm 7 mảnh thư và khám phá bí mật cuối ngõ.
          </p>
          <div className={styles.tags}>
            <span>42 câu đố tương tác</span>
            <span>7 chương bí mật</span>
          </div>
        </div>
        <figure className={styles.illustration}>
          <VillageArt />
          <figcaption>Mọi chuyện bắt đầu từ một bao lì xì…</figcaption>
        </figure>
      </section>
      <HomeActions />
      <footer className={styles.footer}>
        <span>Đừng vội. Cứ tò mò.</span>
        <span>Không cần tài khoản · Chơi ngay trên trình duyệt</span>
      </footer>
    </main>
  );
}
