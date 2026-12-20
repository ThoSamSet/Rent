// Các khối dùng chung cho trang giới thiệu (Bãi cắm trại, Lều – The Shelter).
// Giữ tên class camp-* để giao diện trang /campsites không đổi.

/** Ảnh nội dung có logo nhỏ đè ở góc dưới bên phải. */
export function Photo({ src, alt, width, height, className = '' }) {
  return (
    <div className={`photo ${className}`}>
      <img className="photo__img" src={src} alt={alt} width={width} height={height} loading="lazy" />
      <img className="photo__mark" src="/images/logo-ngang-white.png" alt="" width="800" height="191" loading="lazy" />
    </div>
  );
}

/** Hero tràn màn hình, chữ ở góc dưới bên trái. */
export function ExploreHero({ id, img, alt, title, sub }) {
  return (
    <section className="hero hero--left" aria-labelledby={id}>
      <picture>
        <source media="(max-width: 700px)" srcSet={`${img}/hero-mobile.webp`} width="1080" height="1920" />
        <img
          className="hero__img"
          src={`${img}/hero-desktop.webp`}
          alt={alt}
          width="2400"
          height="1350"
          fetchPriority="high"
        />
      </picture>
      <div className="hero__text">
        <h1 id={id} className="hero__title">
          {title}
        </h1>
        <p className="hero__sub">{sub}</p>
      </div>
    </section>
  );
}

/** Các hàng ảnh 3:2 và chữ, đổi bên xen kẽ. */
export function ExploreRows({ label, rows }) {
  return (
    <section className="wrap camp-kinds" aria-label={label}>
      {rows.map((row) => (
        <article key={row.no} className="camp-kind">
          <Photo
            className="camp-kind__photo"
            src={row.src}
            alt={row.alt}
            width={row.width || '1800'}
            height={row.height || '1200'}
          />
          <div className="camp-kind__text">
            <p className="camp-kind__no">{row.no}</p>
            <h2 className="camp-heading">{row.title}</h2>
            <p className="camp-kind__lead">{row.lead}</p>
            <p className="camp-kind__note">{row.note}</p>
          </div>
        </article>
      ))}
    </section>
  );
}

/** Phần VÀI TỪ NÊN BIẾT: chữ Nhật, cách đọc, nghĩa và giải thích. */
export function ExploreWords({ sub, words }) {
  return (
    <section className="camp-words" aria-labelledby="words-title">
      <div className="wrap">
        <h2 id="words-title" className="camp-heading">
          Vài từ nên biết
        </h2>
        <p className="camp-sub">{sub}</p>
        <dl className="camp-words__grid">
          {words.map((word) => (
            <div key={word.jp} className="camp-word">
              <dt>
                <span className="camp-word__jp" lang="ja">
                  {word.jp}
                </span>
                <span className="camp-word__read">{word.read}</span>
                <span className="camp-word__vi">{word.vi}</span>
              </dt>
              <dd className="camp-word__text">{word.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/** Lưới ảnh 4 cột (điện thoại 2 cột), kín ô. size: big (2×3), square (2×2), wide (2 cột). */
export function ExploreGallery({ img, items }) {
  return (
    <section className="wrap camp-gallery" aria-label="Ảnh từ các chuyến đi">
      <div className="camp-gallery__grid">
        {items.map((item) => (
          <Photo
            key={item.file}
            className={item.size ? `camp-gallery__item--${item.size}` : ''}
            src={`${img}/${item.file}.webp`}
            alt={item.alt}
            width={item.w}
            height={item.h}
          />
        ))}
      </div>
      <p className="camp-note camp-gallery__foot">Ảnh chụp từ các chuyến đi.</p>
    </section>
  );
}
