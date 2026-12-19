import { CONTACT_URL, SITE_NAME } from '@/lib/site';

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header__bar">
        <a href="/" className="site-header__logo" aria-label={`${SITE_NAME}, về trang chủ`}>
          <img src="/images/logo-ngang-white.png" alt={SITE_NAME} width="800" height="191" />
        </a>
        <a href={CONTACT_URL} className="btn" target="_blank" rel="noopener">
          Liên hệ
        </a>
      </div>
    </header>
  );
}
