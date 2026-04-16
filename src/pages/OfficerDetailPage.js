import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

export function OfficerDetailPage() {
  const { id } = useParams();
  const [officer, setOfficer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadOfficer() {
      try {
        setLoading(true);
        setError("");
        const response = await axios.get(`http://localhost:5000/officers/${id}`);
        setOfficer(response.data);
      } catch {
        setError("Не удалось загрузить карточку охранника.");
      } finally {
        setLoading(false);
      }
    }

    loadOfficer();
  }, [id]);

  if (loading) {
    return <p className="info-card">Загрузка карточки...</p>;
  }

  if (error || !officer) {
    return (
      <section className="stack">
        <p className="error-card">{error || "Охранник не найден."}</p>
        <Link className="ghost-button" to="/">
          Вернуться на главную
        </Link>
      </section>
    );
  }

  return (
    <section className="stack">
      <div className="section-heading">
        <h2>{officer.name}</h2>
        <Link className="ghost-button" to={`/officers/edit/${officer.id}`}>
          Изменить данные
        </Link>
      </div>

      <article className="detail-card">
        <div className="detail-grid">
          <div>
            <span className="status-pill">{officer.status}</span>
            <h3>{officer.role}</h3>
            <p>{officer.notes}</p>
          </div>

          <dl className="detail-meta">
            <div>
              <dt>Объект</dt>
              <dd>{officer.assignedComplex}</dd>
            </div>
            <div>
              <dt>Смена</dt>
              <dd>{officer.shift}</dd>
            </div>
            <div>
              <dt>Телефон</dt>
              <dd>{officer.phone}</dd>
            </div>
            <div>
              <dt>Стаж</dt>
              <dd>{officer.experience}</dd>
            </div>
          </dl>
        </div>
      </article>
    </section>
  );
}
