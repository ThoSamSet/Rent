import { CONTACT_URL } from '@/lib/site';

const IMAGE = {
  src: '/images/page-end.webp',
  alt: 'Chiếc xe bánh xích cũ đỗ trên bãi cỏ trong sương mù, hàng cây thông và dãy nhà gỗ phía sau',
  width: 1920,
  height: 1080,
};

/** Phần cuối trang (Hỏi đáp, Bãi cắm trại): ảnh trắng đen nằm ngang kín bề ngang, câu hỏi, nút Liên hệ và link về trang chủ. */
export default function PageEnd({ id, title }) {
  return (
    <section className="page-end-band" aria-labelledby={id}>
      <div className="page-end page-end--band">
        <img className="page-end__img" {...IMAGE} loading="lazy" />
        <div className="page-end__text-wrap">
          <h2 id={id} className="page-end__title">
            {title}
          </h2>
          <p className="page-end__text">Liên hệ tụi mình để được tư vấn chi tiết.</p>
          <div className="page-end__actions">
            <a href={CONTACT_URL} className="btn" target="_blank" rel="noopener">
              Liên hệ
            </a>
            <a href="/" className="text-link">
              <svg className="text-link__icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path d="M3.5 11 12 4l8.5 7M6 9.5V20h4.5v-5.5h3V20H18V9.5" />
              </svg>
              Về trang chủ
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
