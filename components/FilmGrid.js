'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';

/**
 * Lưới bento trang /film (như web cũ). Bấm một ảnh để phóng to (không cắt), các ảnh khác
 * thu thành dải ảnh nhỏ; bấm lại hoặc nhấn Esc để trở về. Khi đang phóng to: nút trái/phải,
 * phím mũi tên hoặc vuốt ngang để sang ảnh khác.
 * @param {{ photos: { src: string; alt: string; caption: string }[] }} props
 */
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

/** Số cột dải ảnh nhỏ: ưu tiên số chia hết số ảnh nhỏ để hàng cuối không hở. */
function thumbCols(count, options) {
  return options.find((cols) => count % cols === 0) ?? options[0];
}

/** Ô nhỏ cuối cùng giãn ra lấp phần còn lại của hàng cuối (khi số ảnh không chia hết). */
function lastSpan(count, cols) {
  const left = count % cols;
  return left === 0 ? 1 : cols - left + 1;
}

export default function FilmGrid({ photos }) {
  const [active, setActive] = useState(null);
  const gridRef = useRef(null);
  const navRef = useRef(null); // nút vừa bấm ('prev' | 'next'), để giữ focus sau khi đổi ảnh
  const touchRef = useRef(null); // điểm bắt đầu vuốt
  const swipedRef = useRef(false); // vừa vuốt xong thì bỏ qua cú bấm đi kèm

  const change = useCallback((next) => {
    const apply = () => setActive(next);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (typeof document.startViewTransition === 'function' && !reduce) {
      document.startViewTransition(() => flushSync(apply));
    } else {
      apply();
    }
  }, []);

  // Sang ảnh bên trái (-1) hoặc bên phải (+1), đi vòng ở hai đầu.
  const step = useCallback(
    (dir) => {
      if (active === null) {
        return;
      }
      change((active + dir + photos.length) % photos.length);
    },
    [active, change, photos.length],
  );

  useEffect(() => {
    if (active === null) {
      return undefined;
    }
    const onKey = (event) => {
      if (event.key === 'Escape') {
        change(null);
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
  }, [active, change, step]);

  // Đưa ảnh đang phóng to lên ngay dưới header khi lưới đã xếp xong.
  useEffect(() => {
    if (active === null) {
      return undefined;
    }
    if (navRef.current) {
      gridRef.current?.querySelector(`.is-active .film-nav--${navRef.current}`)?.focus({ preventScroll: true });
      navRef.current = null;
    }
    const timer = window.setTimeout(() => {
      const item = gridRef.current?.children[active];
      if (item) {
        const top = item.getBoundingClientRect().top + window.scrollY - 76;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    }, 450);
    return () => window.clearTimeout(timer);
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

  const thumbs = photos.length - 1;
  const colsM = thumbCols(thumbs, [4, 3, 5]);
  const colsD = thumbCols(thumbs, [8, 6, 7, 9]);
  const lastThumb = active === photos.length - 1 ? photos.length - 2 : photos.length - 1;
  const focusStyle = active === null ? undefined : { '--cols-m': colsM, '--cols-d': colsD };
  const lastStyle = { '--span-m': lastSpan(thumbs, colsM), '--span-d': lastSpan(thumbs, colsD) };

  return (
    <>
      <ul ref={gridRef} className={`film-grid${active === null ? '' : ' is-focus'}`} style={focusStyle}>
        {photos.map((photo, index) => {
          const isActive = active === index;
          return (
            <li
              key={photo.src}
              className={`film-grid__item ${sizeClass(index, photos.length)}${isActive ? ' is-active' : ''}${active !== null && index === lastThumb ? ' is-last' : ''}`}
              style={{
                viewTransitionName: `film-${index}`,
                ...(active !== null && index === lastThumb ? lastStyle : {}),
              }}
            >
              <div className="film-grid__frame">
                <figure
                  className="film-photo"
                  role="button"
                  tabIndex={0}
                  aria-pressed={isActive}
                  aria-label={isActive ? `${photo.caption} — bấm để thu nhỏ` : `${photo.caption} — bấm để phóng to`}
                  onClick={() => {
                    if (!swipedRef.current) {
                      change(isActive ? null : index);
                    }
                  }}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      change(isActive ? null : index);
                    }
                  }}
                  onTouchStart={isActive ? onTouchStart : undefined}
                  onTouchEnd={isActive ? onTouchEnd : undefined}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading={index < 2 ? 'eager' : 'lazy'}
                    decoding="async"
                    width="1600"
                    height="900"
                    draggable="false"
                  />
                  <figcaption>
                    {photo.caption}
                    {isActive && (
                      <span className="film-photo__count">
                        {index + 1} / {photos.length}
                      </span>
                    )}
                  </figcaption>
                </figure>
                {isActive && (
                  <>
                    <button
                      type="button"
                      className="film-nav film-nav--prev"
                      aria-label="Ảnh trước"
                      onClick={() => {
                        navRef.current = 'prev';
                        step(-1);
                      }}
                    >
                      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                        <path d="M15 5l-7 7 7 7" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      className="film-nav film-nav--next"
                      aria-label="Ảnh sau"
                      onClick={() => {
                        navRef.current = 'next';
                        step(1);
                      }}
                    >
                      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                        <path d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </>
                )}
              </div>
            </li>
          );
        })}
      </ul>
      <p className="visually-hidden" aria-live="polite">
        {active === null ? '' : `Ảnh ${active + 1} trên ${photos.length}: ${photos[active].caption}`}
      </p>
    </>
  );
}
