'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';

/**
 * Kích thước từng ô để lưới bento luôn kín, không có ô trống ở hàng cuối.
 * Máy tính (12 cột), nhóm 5 ảnh = 3 hàng: một ảnh lớn 8×2 + một ảnh đứng 4×2 (đổi bên mỗi nhóm), rồi ba ảnh nhỏ 4×1.
 *   Nhóm cuối thiếu: 1 ảnh → kín bề ngang 12×3; 2 ảnh → lớn + đứng; 3 ảnh → ba ảnh nhỏ; 4 ảnh → ba nhỏ + một kín bề ngang.
 * Điện thoại (2 cột), nhóm 4 ảnh = 4 hàng: một ảnh lớn 2×2, rồi một ảnh đứng 1×2 và hai ảnh nhỏ (ảnh đứng đổi bên).
 *   Nhóm cuối thiếu: 1 ảnh → lớn; 2 ảnh → hai nhỏ; 3 ảnh → lớn + hai nhỏ.
 * @param {number} index @param {number} total
 */
function sizeClass(index, total) {
  const dGroup = Math.floor(index / 5);
  const dLeft = Math.min(5, total - dGroup * 5);
  const dk = index % 5;
  const pair = dGroup % 2 === 0 ? ['big', 'tall'] : ['tall', 'big'];
  let d;
  if (dLeft === 1) d = 'full';
  else if (dLeft === 3) d = 'small';
  else if (dLeft === 4) d = dk === 3 ? 'full' : 'small';
  else d = dk < 2 ? pair[dk] : 'small';

  const mGroup = Math.floor(index / 4);
  const mLeft = Math.min(4, total - mGroup * 4);
  const mk = index % 4;
  let m;
  if (mLeft === 2) m = 'small';
  else if (mLeft === 1 || mLeft === 3) m = mk === 0 ? 'big' : 'small';
  else if (mk === 0) m = 'big';
  else m = mk === (mGroup % 2 === 0 ? 1 : 2) ? 'tall' : 'small';

  return `film-grid__item--d-${d} film-grid__item--m-${m}`;
}

/**
 * Lưới bento trang /film (như web cũ). Bấm một ảnh để phóng to (không cắt) vào khung xem lớn,
 * bên dưới là dải ảnh nhỏ đủ mọi ảnh theo thứ tự cố định; bấm lại hoặc nhấn Esc để trở về.
 * Khi đang phóng to: nút trái/phải, phím mũi tên, vuốt ngang hoặc bấm ảnh nhỏ để sang ảnh khác.
 * Không dùng hiệu ứng chuyển cảnh: các bản trước dùng view transition, trên điện thoại (nhất là
 * Safari iPhone) làm màn hình đen từng mảng, nên mọi thay đổi giờ hiện ngay lập tức.
 * @param {{ photos: { src: string; alt: string; caption: string }[] }} props
 */
export default function FilmGrid({ photos }) {
  const [active, setActive] = useState(null);
  const gridRef = useRef(null);
  const stageRef = useRef(null);
  const stripRef = useRef(null);
  const touchRef = useRef(null); // điểm bắt đầu vuốt
  const swipedRef = useRef(false); // vừa vuốt xong thì bỏ qua cú bấm đi kèm
  const scrollRef = useRef(null); // cuộn trang sau khi mở / đóng: { to: 'stage' } | { to: 'grid', index }
  const count = photos.length;

  // Mở / đóng khung xem lớn.
  const zoom = useCallback(
    (next) => {
      scrollRef.current = next === null ? { to: 'grid', index: active } : { to: 'stage' };
      setActive(next);
    },
    [active],
  );

  // Sang ảnh bên trái (-1) hoặc bên phải (+1), đi vòng ở hai đầu.
  const step = useCallback(
    (dir) => {
      if (active !== null) {
        setActive((active + dir + count) % count);
      }
    },
    [active, count],
  );

  useEffect(() => {
    if (active === null) {
      return undefined;
    }
    const onKey = (event) => {
      if (event.key === 'Escape') {
        zoom(null);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        step(-1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        step(1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active, step, zoom]);

  // Sau khi mở: khung lớn nằm ngay dưới header. Sau khi đóng: ảnh vừa xem nằm giữa màn hình.
  // Chạy trước khi vẽ để không lộ một khung hình ở sai chỗ.
  useLayoutEffect(() => {
    const target = scrollRef.current;
    scrollRef.current = null;
    if (!target) {
      return;
    }
    const el = target.to === 'stage' ? stageRef.current : gridRef.current?.children[target.index];
    if (!el) {
      return;
    }
    const rect = el.getBoundingClientRect();
    const top =
      target.to === 'stage'
        ? rect.top + window.scrollY - 76
        : rect.top + window.scrollY - (window.innerHeight - rect.height) / 2;
    window.scrollTo({ top, behavior: 'instant' });
  }, [active]);

  // Giữ ảnh nhỏ đang xem ở giữa dải (chỉ cuộn ngang trong dải, không cuộn trang).
  useEffect(() => {
    const strip = stripRef.current;
    const thumb = active === null ? null : strip?.children[active];
    if (strip && thumb) {
      strip.scrollLeft = thumb.offsetLeft - (strip.clientWidth - thumb.offsetWidth) / 2;
    }
  }, [active]);

  const onTouchStart = (event) => {
    const touch = event.touches[0];
    touchRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const onTouchEnd = (event) => {
    const start = touchRef.current;
    touchRef.current = null;
    if (!start) {
      return;
    }
    const touch = event.changedTouches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    // Vuốt ngang đủ dài (và nhiều hơn vuốt dọc) mới đổi ảnh, để vẫn cuộn trang được.
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      swipedRef.current = true;
      window.setTimeout(() => {
        swipedRef.current = false;
      }, 400);
      step(dx < 0 ? 1 : -1);
    }
  };

  if (active === null) {
    return (
      <ul ref={gridRef} className="film-grid">
        {photos.map((photo, index) => (
          <li
            key={photo.src}
            className={`film-grid__item ${sizeClass(index, count)}`}
          >
            <figure
              className="film-photo"
              role="button"
              tabIndex={0}
              aria-label={`${photo.caption} — bấm để phóng to`}
              onClick={() => zoom(index)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  zoom(index);
                }
              }}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading={index < 2 ? 'eager' : 'lazy'}
                decoding="async"
                width="1600"
                height="900"
              />
              <figcaption>{photo.caption}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    );
  }

  const photo = photos[active];

  return (
    <div className="film-viewer">
      <div ref={stageRef} className="film-viewer__stage">
        <figure
          className="film-photo"
          role="button"
          tabIndex={0}
          aria-label={`${photo.caption} — bấm để thu nhỏ`}
          onClick={() => {
            if (!swipedRef.current) {
              zoom(null);
            }
          }}
          onKeyDown={(event) => {
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault();
              zoom(null);
            }
          }}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <img key={photo.src} src={photo.src} alt={photo.alt} width="1600" height="900" draggable="false" />
          <figcaption>
            {photo.caption}
            <span className="film-photo__count">
              {active + 1} / {count}
            </span>
          </figcaption>
        </figure>
        <button type="button" className="film-nav film-nav--prev" aria-label="Ảnh trước" onClick={() => step(-1)}>
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </button>
        <button type="button" className="film-nav film-nav--next" aria-label="Ảnh sau" onClick={() => step(1)}>
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      <ul ref={stripRef} className="film-strip" aria-label="Chọn ảnh">
        {photos.map((item, index) => (
          <li key={item.src}>
            <button
              type="button"
              className={`film-strip__thumb${index === active ? ' is-current' : ''}`}
              aria-label={item.caption}
              aria-current={index === active ? 'true' : undefined}
              onClick={() => (index === active ? zoom(null) : setActive(index))}
            >
              <img src={item.src} alt="" width="1600" height="900" loading="lazy" decoding="async" />
            </button>
          </li>
        ))}
      </ul>

      <p className="visually-hidden" aria-live="polite">
        {`Ảnh ${active + 1} trên ${count}: ${photo.caption}`}
      </p>
    </div>
  );
}
