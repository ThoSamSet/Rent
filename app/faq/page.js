import FaqList from '@/components/FaqList';
import { FAQ_CATEGORIES } from '@/lib/faq';
import PageEnd from '@/components/PageEnd';

/** Hidden page: reachable only by a shared link. Not linked from the site, not in the sitemap, not indexed. */
export const metadata = {
  title: 'Hỏi đáp',
  description: 'Những câu hay được hỏi về chuyến camping cùng Camp Nhà Thỏ.',
  alternates: { canonical: '/faq' },
  robots: { index: false, follow: false },
  openGraph: { url: '/faq', title: 'Hỏi đáp | Camp Nhà Thỏ' },
};

export default function FaqPage() {
  return (
    <>
      <section className="hero hero--mono" aria-labelledby="faq-title">
        <picture>
          <source media="(max-width: 700px)" srcSet="/images/faq-hero-mobile.webp" width="1080" height="1920" />
          <img
            className="hero__img"
            src="/images/faq-hero-desktop.webp"
            alt="Hai người ngồi ghế xếp dưới mái tarp, nhìn ra thung lũng và dãy núi xa"
            width="2400"
            height="1350"
            fetchPriority="high"
          />
        </picture>
        <div className="hero__text">
          <p className="hero__eyebrow">Hỏi đáp</p>
          <h1 id="faq-title" className="hero__title">
            Về Camp Nhà Thỏ
          </h1>
          <p className="hero__sub">Gõ vài chữ để tìm nhanh.</p>
        </div>
      </section>

      <div className="faq">
        <FaqList categories={FAQ_CATEGORIES} />
      </div>

      <PageEnd id="faq-end-title" title="Chưa thấy câu bạn cần?" />
    </>
  );
}
