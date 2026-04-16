import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export function HomePage() {
  const [incidents, setIncidents] = useState([]);
  const [officers, setOfficers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        setError("");

        const [incidentsResponse, officersResponse] = await Promise.all([
          axios.get("http://localhost:5000/incidents"),
          axios.get("http://localhost:5000/officers"),
        ]);

        setIncidents(incidentsResponse.data);
        setOfficers(officersResponse.data);
      } catch {
        setError("Не удалось загрузить данные.");
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  async function handleDelete(id) {
    try {
      await axios.delete(`http://localhost:5000/incidents/${id}`);
      setIncidents((currentItems) =>
        currentItems.filter((incident) => incident.id !== id)
      );
    } catch {
      setError("Не удалось удалить инцидент.");
    }
  }

  const complexesCount = new Set(incidents.map((incident) => incident.complex))
    .size;
  const activeIncidents = incidents.filter(
    (incident) => incident.status !== "Закрыт"
  ).length;

  return (
    <section className="stack">
      <section className="home-top">
        <div className="section-heading">
          <h2>Панель безопасности</h2>
        </div>

        <div className="overview-grid">
          <article className="overview-card overview-card-primary">
            <p className="overview-label">Активные инциденты</p>
            <strong>{activeIncidents}</strong>
            <span>Требуют внимания дежурной смены</span>
          </article>
          <article className="overview-card">
            <p className="overview-label">Всего инцидентов</p>
            <strong>{incidents.length}</strong>
            <span>Записи в журнале наблюдения</span>
          </article>
          <article className="overview-card">
            <p className="overview-label">Объекты</p>
            <strong>{complexesCount}</strong>
            <span>Жилые комплексы под контролем</span>
          </article>
          <article className="overview-card">
            <p className="overview-label">Сотрудники</p>
            <strong>{officers.length}</strong>
            <span>Доступны в системе охраны</span>
          </article>
        </div>
      </section>

      {loading && <p className="info-card">Загрузка данных...</p>}
      {error && <p className="error-card">{error}</p>}

      {!loading && !incidents.length && (
        <p className="info-card">Инциденты пока не добавлены.</p>
      )}

      <section className="content-panel stack">
        <div className="section-heading">
          <div>
            <p className="section-label">Журнал</p>
            <h3 className="subheading">Инциденты безопасности</h3>
          </div>
        </div>

        <div className="card-grid">
          {incidents.map((incident) => (
            <article key={incident.id} className="incident-card compact-card">
              <div className="card-header">
                <span className={`badge badge-${incident.level.toLowerCase()}`}>
                  {incident.level}
                </span>
                <span className="status-pill">{incident.status}</span>
              </div>

              <div className="card-body">
                <h3>{incident.title}</h3>
                <p className="muted-text">{incident.complex}</p>
                <p className="compact-text">{incident.description}</p>
              </div>

              <div className="card-actions">
                <Link className="ghost-button" to={`/detail/${incident.id}`}>
                  Подробнее
                </Link>
                <Link className="text-link" to={`/edit/${incident.id}`}>
                  Изменить
                </Link>
                <button
                  type="button"
                  className="text-link button-reset"
                  onClick={() => handleDelete(incident.id)}
                >
                  Удалить
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="content-panel stack">
        <div className="section-heading">
          <div>
            <p className="section-label">Команда</p>
            <h3 className="subheading">Охранники</h3>
          </div>
          <Link className="primary-button" to="/officers/add">
            Добавить охранника
          </Link>
        </div>

        <div className="entity-grid">
          {officers.map((officer) => (
            <article key={officer.id} className="entity-card officer-card">
              <div className="officer-head">
                <div className="officer-avatar">
                  {officer.name
                    .split(" ")
                    .map((part) => part[0])
                    .join("")
                    .slice(0, 2)}
                </div>
                <div>
                  <h4>{officer.name}</h4>
                  <p className="muted-text">{officer.role}</p>
                </div>
              </div>

              <div className="officer-meta">
                <p>{officer.assignedComplex}</p>
                <p>{officer.shift}</p>
              </div>

              <div className="card-actions">
                <Link
                  className="ghost-button"
                  to={`/officers/detail/${officer.id}`}
                >
                  Подробнее
                </Link>
                <Link
                  className="text-link"
                  to={`/officers/edit/${officer.id}`}
                >
                  Изменить
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </section>
  );
}
