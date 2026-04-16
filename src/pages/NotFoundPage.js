import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <section className="stack">
      <h2>Страница не найдена</h2>
      <p>Проверьте адрес или вернитесь на главную.</p>
      <Link className="primary-button" to="/">
        На главную
      </Link>
    </section>
  );
}
