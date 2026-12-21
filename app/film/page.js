import PageEnd from '@/components/PageEnd';
import FilmGrid from '@/components/FilmGrid';
import FilmHero from '@/components/FilmHero';
import { FILM_PHOTOS, FILM_TITLE } from '@/lib/film';

const DESCRIPTION = 'Những khoảnh khắc Camp Nhà Thỏ giữ lại sau mỗi chuyến đi: bình minh, bữa ăn, lều và lửa trại.';

export const metadata = {
  title: FILM_TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/film' },
  openGraph: {
    url: '/film',
    title: `${FILM_TITLE} | Camp Nhà Thỏ`,
    description: DESCRIPTION,
    images: [{ url: '/images/og-film.jpg', width: 1200, height: 630, alt: 'Hoàng hôn trên bãi cỏ cắm trại với lều và ô tô' }],
  },
  twitter: {
    title: `${FILM_TITLE} | Camp Nhà Thỏ`,
    description: DESCRIPTION,
    images: ['/images/og-film.jpg'],
  },
};

export default function FilmPage() {
  return (
    <>
      <FilmHero photos={FILM_PHOTOS} title={FILM_TITLE} />

      <p className="camp-intro reveal">
        Những khoảnh khắc tụi mình giữ lại: sương sớm, bữa ăn giữa rừng, ánh đèn trong lều. Bấm vào một ảnh để xem trọn
        khung hình.
      </p>

      <section className="wrap film-page" aria-label="Ảnh Camp Nhà Thỏ Film">
        <FilmGrid photos={FILM_PHOTOS} />
      </section>

      <PageEnd id="film-end-title" title="Muốn có những tấm ảnh như vậy?" />
    </>
  );
}
