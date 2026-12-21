'use client';

import { useEffect, useState } from 'react';

/** @template T @param {T[]} list @returns {T[]} */
function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Lưới bento như web cũ (v2): 6 ảnh, mỗi lần vào trang chọn ngẫu nhiên từ kho ảnh Film.
 * Server dựng 6 ảnh đầu, sau khi tải xong thì trộn lại.
 * @param {{ photos: { src: string; alt: string; caption: string }[]; count?: number; label: string }} props
 */
export default function FilmMosaic({ photos, count = 6, label }) {
  const [items, setItems] = useState(() => photos.slice(0, count));

  useEffect(() => {
    setItems(shuffle(photos).slice(0, count));
  }, [photos, count]);

  return (
    <ul className="film-mosaic" aria-label={label}>
      {items.map((item) => (
        <li key={item.src} className="film-mosaic__item">
          <figure className="film-photo">
            <img src={item.src} alt={item.alt} width="1600" height="900" loading="lazy" decoding="async" />
            <figcaption>{item.caption}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}
