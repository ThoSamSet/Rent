import FaqList from '@/components/FaqList';
import { FAQ_CATEGORIES } from '@/lib/faq';
import { CONTACT_URL } from '@/lib/site';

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

      <section className="faq__end" aria-labelledby="faq-end-title">
        <picture>
          <source media="(max-width: 700px)" srcSet="/images/faq-end-mobile.webp" width="1080" height="1350" />
          <img
            className="faq__end-img"
            src="/images/faq-end-desktop.webp"
            alt="Mái lều lớn sáng đèn dây giữa đêm, bên dưới là bàn ghế camping"
            width="2400"
            height="1200"
            loading="lazy"
          />
        </picture>
        <div className="faq__end-text-wrap">
          <h2 id="faq-end-title" className="faq__end-title">
            Chưa thấy câu bạn cần?
          </h2>
          <p className="faq__end-text">Liên hệ tụi mình để được tư vấn chi tiết.</p>
          <a href={CONTACT_URL} className="btn" target="_blank" rel="noopener">
            Liên hệ
          </a>
        </div>
      </section>
    </>
  );
}
