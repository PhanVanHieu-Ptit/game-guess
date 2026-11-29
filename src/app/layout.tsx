import type { Metadata, Viewport } from 'next';
import { Suspense, type ReactNode } from 'react';
import { PageAnalytics } from '@/features/analytics/page-analytics';
import '@/styles/tokens.css';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: { default: 'Lắt Léo', template: '%s · Lắt Léo' },
  description:
    'Đi tìm bí mật của ngoại qua 42 câu đố tương tác, 7 chương và những câu chuyện trong xóm nhỏ.',
  // Chưa có biểu tượng thương hiệu (phong cách hình ảnh do LL-023 chốt). Icon rỗng khiến trình duyệt
  // không gọi /favicon.ico (404 ghi lỗi vào console); thay bằng src/app/icon.* khi có thiết kế.
  icons: { icon: 'data:,' },
};

export const viewport: Viewport = {
  themeColor: '#f6f3e9',
  // Cho phép nội dung tràn xuống vùng an toàn của iPhone; mã CSS tự chừa chỗ bằng env(safe-area-inset-*).
  viewportFit: 'cover',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="vi">
      <body>
        <Suspense fallback={null}>
          <PageAnalytics />
        </Suspense>
        {children}
      </body>
    </html>
  );
}
