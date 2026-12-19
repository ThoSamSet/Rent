import { SITE_NAME, SOCIAL_LINKS } from '@/lib/site';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="site-footer__top">
          <div>
            <img
              className="site-footer__logo"
              src="/images/logo-ngang-white.png"
              alt={SITE_NAME}
              width="800"
              height="191"
              loading="lazy"
            />
            <p className="site-footer__note">Hẹn gặp bạn bên bếp lửa.</p>
          </div>
          <ul className="site-footer__social">
            {SOCIAL_LINKS.map((item) => (
              <li key={item.label}>
                <a href={item.href} target="_blank" rel="noopener">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="site-footer__bottom">
          <span>© 2026 {SITE_NAME}</span>
          <span>campnhatho.com</span>
        </div>
      </div>
    </footer>
  );
}
