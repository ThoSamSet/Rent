import PageEnd from '@/components/PageEnd';
import { TERMS, TERMS_INTRO, TERMS_UPDATED } from '@/lib/terms';

/** Trang ẩn: chỉ mở được khi có link. Không có đường dẫn trong web, không có trong sitemap, không cho Google lập chỉ mục. */
export const metadata = {
  title: 'Điều khoản dịch vụ',
  description: 'Điều khoản dịch vụ của Camp Nhà Thỏ.',
  alternates: { canonical: '/terms' },
  robots: { index: false, follow: false },
  openGraph: { url: '/terms', title: 'Điều khoản dịch vụ | Camp Nhà Thỏ' },
};

export default function TermsPage() {
  return (
    <>
      <section className="hero hero--mono" aria-labelledby="terms-title">
        <picture>
          <source media="(max-width: 700px)" srcSet="/images/terms-hero-mobile.webp" width="1080" height="1920" />
          <img
            className="hero__img"
            src="/images/terms-hero-desktop.webp"
            alt="Mái tarp căng trên bãi cỏ lúc tối, bên dưới là ghế xếp, võng và bàn bếp sáng đèn"
            width="2400"
            height="1350"
            fetchPriority="high"
          />
        </picture>
        <div className="hero__text">
          <p className="hero__eyebrow">Điều khoản</p>
          <h1 id="terms-title" className="hero__title">
            Điều khoản dịch vụ
          </h1>
          <p className="hero__sub">Cập nhật ngày {TERMS_UPDATED}</p>
        </div>
      </section>

      <div className="terms">
        <p className="terms__intro">{TERMS_INTRO}</p>

        <nav className="terms__toc" aria-label="Các mục">
          <ol>
            {TERMS.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`}>{section.title}</a>
              </li>
            ))}
          </ol>
        </nav>

        {TERMS.map((section, i) => (
          <section key={section.id} id={section.id} className="terms__section" aria-labelledby={`${section.id}-title`}>
            <h2 id={`${section.id}-title`} className="terms__title">
              <span className="terms__no">{String(i + 1).padStart(2, '0')}</span>
              {section.title}
            </h2>
            {section.items.map((item) => (
              <div key={item.text} className="terms__item">
                <p>{item.text}</p>
                {item.list && (
                  <ul>
                    {item.list.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </section>
        ))}
      </div>

      <PageEnd id="terms-end-title" title="Còn điều gì chưa rõ?" />
    </>
  );
}
