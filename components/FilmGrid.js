'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';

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

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Chạy cập nhật trong view transition nếu trình duyệt có, không thì cập nhật ngay. */
function withTransition(update) {
  if (typeof document.startViewTransition === 'function' && !reduceMotion()) {
    document.startViewTransition(() => flushSync(update));
  } else {
    update();
  }
}

/**
 * Lưới bento trang /film (như web cũ). Bấm một ảnh để phóng to (không cắt) vào khung xem lớn,
 * bên dưới là dải ảnh nhỏ đủ mọi ảnh theo thứ tự cố định; bấm lại hoặc nhấn Esc để trở về.
 * Khi đang phóng to: nút trái/phải, phím mũi tên, vuốt ngang hoặc bấm ảnh nhỏ để sang ảnh khác.
 *
 * Hiệu ứng: lúc phóng to / thu nhỏ, ảnh bay giữa ô của nó trong lưới và khung lớn (tên film-N).
 * Lúc chuyển ảnh, khung lớn mang tên chung film-stage nên chỉ mờ chéo tại chỗ. Dải ảnh nhỏ không
 * có tên hiệu ứng và không đổi thứ tự, nên đứng yên. (Trước đây ảnh đang xem bị rút khỏi dải:
 * đi vòng ảnh 1 ↔ ảnh cuối làm cả dải dịch một ô và mọi ảnh nhỏ bay loạn.)
 * @param {{ photos: { src: string; alt: string; caption: string }[] }} props
 */
export default function FilmGrid({ photos }) {
  const [active, setActive] = useState(null);
  const [navMode, setNavMode] = useState(false); // đang chuyển ảnh trong khung lớn
  const stageRef = useRef(null);
  const stripRef = useRef(null);
  const touchRef = useRef(null); // điểm bắt đầu vuốt
  const swipedRef = useRef(false); // vừa vuốt xong thì bỏ qua cú bấm đi kèm
  const count = photos.length;

  // Phóng to / thu nhỏ: ảnh bay giữa lưới và khung lớn.
  const zoom = useCallback((next) => {
    flushSync(() => setNavMode(false));
    withTransition(() => setActive(next));
  }, []);

  // Sang ảnh khác trong khung lớn: chỉ mờ chéo, dải ảnh nhỏ đứng yên.
  const goTo = useCallback((next) => {
    flushSync(() => setNavMode(true));
    withTransition(() => setActive(next));
  }, []);

  // Sang ảnh bên trái (-1) hoặc bên phải (+1), đi vòng ở hai đầu.
  const step = useCallback(
    (dir) => {
      if (active !== null) {
        goTo((active + dir + count) % count);
      }
    },
    [active, count, goTo],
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

  // Mới phóng to: đưa khung lớn lên ngay dưới header khi lưới đã xếp xong.
  const isOpen = active !== null;
  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }
    const timer = window.setTimeout(() => {
      const stage = stageRef.current;
      if (stage) {
        const top = stage.getBoundingClientRect().top + window.scrollY - 76;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    }, 450);
    return () => window.clearTimeout(timer);
  }, [isOpen]);

  // Giữ ảnh nhỏ đang xem ở giữa dải (chỉ cuộn ngang trong dải, không cuộn trang).
  useEffect(() => {
    const strip = stripRef.current;
    const thumb = active === null ? null : strip?.children[active];
    if (strip && thumb) {
      const left = thumb.offsetLeft - (strip.clientWidth - thumb.offsetWidth) / 2;
      strip.scrollTo({ left, behavior: reduceMotion() ? 'auto' : 'smooth' });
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
      <ul className="film-grid">
        {photos.map((photo, index) => (
          <li
            key={photo.src}
            className={`film-grid__item ${sizeClass(index, count)}`}
            style={{ viewTransitionName: `film-${index}` }}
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
      <div
        ref={stageRef}
        className="film-viewer__stage"
        style={{ viewTransitionName: navMode ? 'film-stage' : `film-${active}` }}
      >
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
              onClick={() => (index === active ? zoom(null) : goTo(index))}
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
