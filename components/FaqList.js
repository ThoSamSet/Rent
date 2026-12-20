'use client';

import { useMemo, useState } from 'react';

/** Lower-case, drop Vietnamese tone marks and đ, so "dat coc" finds "đặt cọc". */
function fold(text) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd');
}

function stripTags(html) {
  return html.replace(/<[^>]+>/g, ' ');
}

export default function FaqList({ categories }) {
  const [query, setQuery] = useState('');

  const indexed = useMemo(
    () =>
      categories.map((category) => ({
        ...category,
        items: category.items.map((item) => ({
          ...item,
          haystack: fold(`${item.question} ${stripTags(item.answerHtml)}`),
        })),
      })),
    [categories],
  );

  const words = fold(query).split(/\s+/).filter(Boolean);
  const searching = words.length > 0;
  const shown = indexed
    .map((category) => ({
      ...category,
      items: searching ? category.items.filter((item) => words.every((w) => item.haystack.includes(w))) : category.items,
    }))
    .filter((category) => category.items.length > 0);
  const count = shown.reduce((sum, category) => sum + category.items.length, 0);

  return (
    <>
      <div className="faq__tools">
        <label className="faq__search">
          <span className="visually-hidden">Tìm câu hỏi</span>
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Tìm: đặt cọc, mưa, thú cưng…"
            autoComplete="off"
          />
        </label>
        <nav className="faq__nav" aria-label="Nhóm câu hỏi">
          {indexed.map((category) => (
            <a key={category.id} href={`#${category.id}`}>
              {category.label}
            </a>
          ))}
        </nav>
        <p className="faq__count" role="status">
          {searching ? (count ? `${count} câu khớp` : 'Chưa có câu nào khớp. Thử từ khác, hoặc nhắn tụi mình bên dưới.') : ''}
        </p>
      </div>

      {shown.map((category) => (
        <section key={category.id} id={category.id} className="faq__group" aria-labelledby={`${category.id}-title`}>
          <h2 id={`${category.id}-title`} className="faq__group-title">
            {category.label}
          </h2>
          {category.items.map((item) => (
            <details key={`${item.id}-${searching}`} id={item.id} className="faq__item" open={searching}>
              <summary>
                <span>{item.question}</span>
              </summary>
              <div className="faq__answer" dangerouslySetInnerHTML={{ __html: item.answerHtml }} />
            </details>
          ))}
        </section>
      ))}
    </>
  );
}
