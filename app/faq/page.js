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
    <div className="faq">
      <header className="faq__intro">
        <p className="faq__eyebrow">Hỏi đáp</p>
        <h1 className="faq__title">Những điều hay được hỏi.</h1>
        <p className="faq__deck">
          Từ chuyện đặt lịch, đi lại, cho tới đêm đầu tiên ngủ ngoài trời. Gõ vài chữ để tìm nhanh, hoặc đọc dần từng
          nhóm.
        </p>
      </header>

      <FaqList categories={FAQ_CATEGORIES} />

      <section className="faq__end" aria-labelledby="faq-end-title">
        <h2 id="faq-end-title" className="faq__end-title">
          Chưa thấy câu bạn cần?
        </h2>
        <p className="faq__end-text">Nhắn cho tụi mình, Thỏ trả lời hết.</p>
        <a href={CONTACT_URL} className="btn" target="_blank" rel="noopener">
          Liên hệ
        </a>
      </section>
    </div>
  );
}
