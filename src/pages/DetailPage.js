import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

export function DetailPage() {
  const { id } = useParams();
  const [incident, setIncident] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadIncident() {
      try {
        setLoading(true);
        setError("");
        const response = await axios.get(`http://localhost:5000/incidents/${id}`);
        setIncident(response.data);
      } catch {
        setError("Не удалось загрузить карточку инцидента.");
      } finally {
        setLoading(false);
      }
    }

    loadIncident();
  }, [id]);

  if (loading) {
    return <p className="info-card">Загрузка карточки...</p>;
  }

  if (error || !incident) {
    return (
      <section className="stack">
        <p className="error-card">{error || "Инцидент не найден."}</p>
        <Link className="ghost-button" to="/">
          Вернуться к списку
        </Link>
      </section>
    );
  }

  return (
    <section className="stack">
      <div className="section-heading">
        <h2>{incident.title}</h2>
        <Link className="ghost-button" to={`/edit/${incident.id}`}>
          Изменить запись
        </Link>
      </div>

      <article className="detail-card">
        <div className="detail-grid">
          <div>
            <div className="card-header detail-badges">
              <span className={`badge badge-${incident.level.toLowerCase()}`}>
                {incident.level}
              </span>
              <span className="status-pill">{incident.status}</span>
            </div>
            <h3>{incident.complex}</h3>
            <p>{incident.description}</p>
          </div>

          <dl className="detail-meta">
            <div>
              <dt>Адрес</dt>
              <dd>{incident.address}</dd>
            </div>
            <div>
              <dt>Дата фиксации</dt>
              <dd>{incident.reportedAt}</dd>
            </div>
            <div>
              <dt>Сотрудник</dt>
              <dd>{incident.officer}</dd>
            </div>
            <div>
              <dt>Зона камеры</dt>
              <dd>{incident.cameraZone}</dd>
            </div>
          </dl>
        </div>
      </article>
    </section>
  );
}
