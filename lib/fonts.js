import { Be_Vietnam_Pro, Josefin_Sans, Noto_Sans_JP } from 'next/font/google';

/** Headings: Josefin Sans Light. */
export const josefinSans = Josefin_Sans({
  subsets: ['latin', 'vietnamese'],
  weight: ['300'],
  display: 'swap',
  variable: '--font-heading',
});

/** Body text. */
export const beVietnamPro = Be_Vietnam_Pro({
  subsets: ['latin', 'vietnamese'],
  weight: ['300', '400', '500', '600'],
  display: 'swap',
  variable: '--font-body',
});

/** Chữ Nhật ở trang Bãi cắm trại. Không preload: font CJK tải theo từng phần chữ cần dùng. */
export const notoSansJp = Noto_Sans_JP({
  weight: ['400'],
  display: 'swap',
  preload: false,
  variable: '--font-jp',
});
