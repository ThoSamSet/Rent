import LocalBusinessJsonLd from '@/components/seo/LocalBusinessJsonLd';
import FilmLogo from '@/components/FilmLogo';
import FilmMosaic from '@/components/FilmMosaic';
import { FILM_PHOTOS, FILM_TITLE } from '@/lib/film';

const TOP_TILES = [
  {
    src: '/images/xuan-he.webp',
    alt: 'Bãi cỏ xanh bên hồ nước tĩnh, hàng cây phản chiếu trên mặt nước, vài chiếc lều nhỏ phía xa',
    title: 'Bãi cắm trại',
    strong: 'Yên tĩnh, thoáng đãng, gần thiên nhiên',
    light: 'Thức giấc cùng tiếng chim và sương sớm.',
    href: '/campsites',
  },
  {
    src: '/images/thu-dong.webp',
    alt: 'Chiếc lều mái vòm lớn màu nâu dựng trên bãi cỏ dưới trời xanh',
    title: 'Lều – The Shelter',
    strong: 'Rộng rãi, ấm áp, riêng tư',
    light: 'Đầy đủ dụng cụ chuẩn pro camping.',
    href: '/the-shelter',
  },
];

const FLIP_LAYERS = [
  {
    src: '/images/mai-che.webp',
    alt: 'Mái che bạt căng trên bãi cỏ, bên dưới là ghế xếp, bàn và bếp lửa nhỏ thắp đèn lúc chập tối',
    title: 'Không gian sinh hoạt',
    strong: 'Ghế xếp, bếp lửa nhỏ',
    light: 'Nơi cả nhóm ngồi lại khi trời chập tối.',
  },
  {
    src: '/images/lua-trai.webp',
    alt: 'Ngọn lửa cháy trong lò củi giữa đêm, phía trên là dây đèn nhiều màu',
    title: 'Lửa trại',
    strong: 'Ngọn lửa giữa đêm',
    light: 'Tiếng củi nổ lách tách, nói chuyện khuya.',
  },
];

const KITCHEN = {
  src: '/images/ban-bep.webp',
  alt: 'Bàn bếp dã ngoại trên bãi cỏ với cốc thép, thớt gỗ, đèn bàn và đồ pha cà phê',
  title: 'Bàn bếp',
  strong: 'Gọn gàng, đủ đồ nấu nướng',
  light: 'Pha cà phê, nấu bữa tối ngay trong lều.',
};

function TileText({ item, Heading }) {
  return (
    <div className="tile__text">
      <Heading className="tile__title">{item.title}</Heading>
      <p className="tile__strong">{item.strong}</p>
      <p className="tile__light">{item.light}</p>
      {item.href && <span className="tile__more">Khám phá</span>}
    </div>
  );
}

function TileImage({ item }) {
  return <img className="tile__img" src={item.src} alt={item.alt} width="1200" height="1800" loading="lazy" />;
}

export default function HomePage() {
  return (
    <>
      <LocalBusinessJsonLd />
      <section className="hero" aria-labelledby="hero-title">
        <picture>
          <source media="(max-width: 700px)" srcSet="/images/hero-phu-si-mobile.webp" width="1080" height="1920" />
          <img
            className="hero__img"
            src="/images/hero-phu-si-desktop.webp"
            alt="Đỉnh núi phủ tuyết ửng hồng lúc chạng vạng, chân núi chìm trong mây và rừng cây"
            width="2400"
            height="1350"
            fetchPriority="high"
          />
        </picture>
        <div className="hero__text">
          <p className="hero__eyebrow">Camping share</p>
          <h1 id="hero-title" className="hero__title">
            Cùng đi. Cùng chill.
          </h1>
          <p className="hero__sub">Trải nghiệm cắm trại cao cấp</p>
        </div>
      </section>

      <section className="wrap tiles tiles--top" aria-label="Bãi cắm trại và lều">
        {TOP_TILES.map((item) => {
          const content = (
            <>
              <TileImage item={item} />
              <TileText item={item} Heading="h2" />
            </>
          );
          return item.href ? (
            <a key={item.title} href={item.href} className="tile tile--bottom tile--link">
              {content}
            </a>
          ) : (
            <article key={item.title} className="tile tile--bottom">
              {content}
            </article>
          );
        })}
      </section>

      <section className="manifesto" aria-labelledby="manifesto-title">
        <img
          className="manifesto__mark reveal"
          src="/images/logo-mark-white.png"
          alt=""
          width="513"
          height="416"
          loading="lazy"
        />
        <h2 id="manifesto-title" className="manifesto__title reveal">
          Chậm lại một đêm.
        </h2>
        <p className="manifesto__text reveal">Ngồi bên lửa trại, bỏ lại bao muộn phiền phía sau.</p>
      </section>

      <section className="wrap tiles tiles--bottom" aria-label="Không gian sinh hoạt, lửa trại và bàn bếp">
        <article className="tile tile--top flip">
          {FLIP_LAYERS.map((item, i) => (
            <div key={item.title} className={`flip__layer flip__layer--${i === 0 ? 'a' : 'b'}`}>
              <TileImage item={item} />
              <TileText item={item} Heading="h3" />
            </div>
          ))}
          <div className="flip__dots" aria-hidden="true">
            <span className="flip__dot flip__dot--a" />
            <span className="flip__dot flip__dot--b" />
          </div>
        </article>
        <article className="tile tile--top">
          <TileImage item={KITCHEN} />
          <TileText item={KITCHEN} Heading="h3" />
        </article>
      </section>

      <section className="film-home" aria-labelledby="film-home-title">
        <div className="wrap">
          <header className="film-head">
            <p className="film-head__kicker">Ảnh chụp ở trại</p>
            <h2 id="film-home-title" className="film-head__logo">
              <FilmLogo title={FILM_TITLE} />
            </h2>
          </header>
          <FilmMosaic photos={FILM_PHOTOS} label="Ảnh camping của Camp Nhà Thỏ" />
          <p className="film-home__more">
            <a href="/film" className="text-link">
              Xem tất cả ảnh
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
