export const metadata = { title: 'Không tìm thấy trang' };

export default function NotFound() {
  return (
    <section className="not-found">
      <h1 className="not-found__title">Không tìm thấy trang</h1>
      <p className="not-found__text">Trang này không còn nữa.</p>
      <a href="/" className="btn">
        Về trang chủ
      </a>
    </section>
  );
}
