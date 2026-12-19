import { Be_Vietnam_Pro, Josefin_Sans } from 'next/font/google';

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
