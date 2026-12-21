'use client';

import { useEffect, useState } from 'react';
import FilmLogo from '@/components/FilmLogo';

/**
 * Hero trang /film: mỗi lần vào trang chọn ngẫu nhiên một ảnh trong trang.
 * Ảnh chỉ hiện sau khi đã chọn, để không bị nháy từ ảnh này sang ảnh khác.
 * @param {{ photos: { src: string; alt: string }[]; title: string }} props
 */
export default function FilmHero({ photos, title }) {
  const [photo, setPhoto] = useState(null);

  useEffect(() => {
    setPhoto(photos[Math.floor(Math.random() * photos.length)]);
  }, [photos]);

  return (
    <section className="hero hero--left hero--film" aria-labelledby="film-title">
      {photo && (
        <img
          key={photo.src}
          className="hero__img"
          src={photo.src}
          alt={photo.alt}
          width="1600"
          height="900"
          fetchPriority="high"
        />
      )}
      <noscript>
        <img className="hero__img" src={photos[0].src} alt={photos[0].alt} width="1600" height="900" />
      </noscript>
      <div className="hero__text">
        <h1 id="film-title" className="hero__title film-head__logo">
          <FilmLogo title={title} />
        </h1>
        <p className="hero__sub">Ảnh chụp ở trại, sau mỗi chuyến đi</p>
      </div>
    </section>
  );
}
