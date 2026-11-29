import type { LevelMeta } from '@/domain/levels/types';
import type { LevelResults } from './types';

export const CHAPTER_SIZE = 6;
export const CHAPTERS = [
  {
    name: 'Bao lì xì không tên',
    rank: 'Tân binh',
    difficulty: 'Dễ · 1–2/5',
    brief:
      'Tìm bé út, hỏi nhân chứng và lần ra mảnh thư đầu tiên ngoại để lại.',
    fragment: 'Con cứ đi một vòng xóm nhỏ.',
    stamp: 'Mầm lắt léo',
    icon: '🧧',
    color: '#ffe4d4',
  },
  {
    name: 'Nhân chứng ở chợ',
    rank: 'Người quan sát',
    difficulty: 'Dễ · 2/5',
    brief:
      'Theo dấu gói hàng lạ. Mọi người đều biết chuyện, nhưng chẳng ai chịu kể ngay.',
    fragment: 'Nhìn thật kỹ, rồi nghe người ta kể.',
    stamp: 'Mắt cú vọ',
    icon: '👀',
    color: '#dff4f3',
  },
  {
    name: 'Người đi trước một bước',
    rank: 'Thợ săn bẫy',
    difficulty: 'Vừa · 2–3/5',
    brief:
      'Xe vẫn còn, chìa khóa biến mất. Người cầm cuốn sổ có thật sự rời xóm?',
    fragment: 'Đừng chỉ hỏi họ đã thấy gì.',
    stamp: 'Đầu lạnh tim vui',
    icon: '🧊',
    color: '#dcecff',
  },
  {
    name: 'Cả xóm cùng giữ bí mật',
    rank: 'Cao thủ tương tác',
    difficulty: 'Vừa · 3/5',
    brief:
      'Qua cầu, về bếp, giúp những người đang đợi. Tất cả đều có lời nhắn từ ngoại.',
    fragment: 'Hãy hỏi họ đang cần điều gì.',
    stamp: 'Não biết uốn',
    icon: '🌀',
    color: '#eee2ff',
  },
  {
    name: 'Điều mắt chưa nhìn thấy',
    rank: 'Nhà suy luận',
    difficulty: 'Khá · 3/5',
    brief:
      'Lần theo bóng nắng, tờ lịch và giỏ bánh. Mỗi điều quen đều có một mặt khác.',
    fragment: 'Có những món quà không nằm trong phong bao.',
    stamp: 'Thám tử tí hon',
    icon: '🔎',
    color: '#ffe1b2',
  },
  {
    name: 'Đừng vội tin mình đúng',
    rank: 'Bậc thầy logic',
    difficulty: 'Khó · 4/5',
    brief:
      'Đọc chữ, xem giờ, thử lại giả thuyết. Ngoại muốn bạn tìm được điều gì?',
    fragment: 'Có những kho báu không thể cất vào rương.',
    stamp: 'Bậc thầy bất ngờ',
    icon: '🎭',
    color: '#fce0eb',
  },
  {
    name: 'Cuộc hẹn của cả xóm',
    rank: 'Nhà vô địch',
    difficulty: 'Thử thách · 4–5/5',
    brief:
      'Qua hội chợ và chuyến đò cuối. Cuốn sổ ở rất gần — bí mật cũng vậy.',
    fragment: 'Người thương con chính là điều ngoại muốn con tìm thấy.',
    stamp: 'Trùm lắt léo',
    icon: '🏆',
    color: '#fff0ac',
  },
] as const;

export function chapterIndex(ordinal: number): number {
  return Math.min(
    CHAPTERS.length - 1,
    Math.max(0, Math.floor((ordinal - 1) / CHAPTER_SIZE)),
  );
}

export function chapterProgress(
  levels: readonly LevelMeta[],
  results: LevelResults,
  index: number,
) {
  const members = levels.filter(
    (level) => chapterIndex(level.ordinal) === index,
  );
  const completed = members.filter(
    (level) => results[level.id] !== undefined,
  ).length;
  return {
    completed,
    total: members.length,
    earned: members.length > 0 && completed === members.length,
  };
}

/** Chọn thử thách có ý nghĩa khi đã đi hết hành trình; không làm mất kết quả tốt nhất. */
export function replayChallenge(
  levels: readonly LevelMeta[],
  results: LevelResults,
): LevelMeta | null {
  return (
    levels.find((level) => results[level.id]?.status === 'revealed') ??
    levels.find((level) => (results[level.id]?.bestHints ?? 0) > 0) ??
    levels.find((level) => results[level.id] === undefined) ??
    levels[0] ??
    null
  );
}
