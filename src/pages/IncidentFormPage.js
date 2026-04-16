import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

const initialFormState = {
  title: "",
  complex: "",
  level: "Средний",
  status: "Новый",
  description: "",
  address: "",
  reportedAt: "",
  officer: "",
  cameraZone: "",
};

export function IncidentFormPage({ mode }) {
  const navigate = useNavigate();
  const { id } = useParams();
  const [formData, setFormData] = useState(initialFormState);
  const [officers, setOfficers] = useState([]);
  const [loading, setLoading] = useState(mode === "edit");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadOfficers() {
      try {
        const response = await axios.get("http://localhost:5000/officers");
        setOfficers(response.data);
      } catch {
        setError("Не удалось загрузить список охранников.");
      }
    }

    loadOfficers();
  }, []);

  useEffect(() => {
    if (mode === "edit" && id) {
      async function loadIncident() {
        try {
          setLoading(true);
          const response = await axios.get(
            `http://localhost:5000/incidents/${id}`
          );
          setFormData(response.data);
        } catch {
          setError("Не удалось загрузить данные для редактирования.");
        } finally {
          setLoading(false);
        }
      }

      loadIncident();
      return;
    }

    setLoading(false);
  }, [id, mode]);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((currentState) => ({
      ...currentState,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      setSaving(true);
      setError("");

      if (mode === "edit" && id) {
        await axios.put(`http://localhost:5000/incidents/${id}`, formData);
        navigate(`/detail/${id}`);
        return;
      }

      const response = await axios.post(
        "http://localhost:5000/incidents",
        formData
      );
      navigate(`/detail/${response.data.id}`);
    } catch {
      setError("Не удалось сохранить инцидент.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return <p className="info-card">Подготовка формы...</p>;
  }

  return (
    <section className="stack">
      <div className="section-heading">
        <h2>{mode === "edit" ? "Редактирование инцидента" : "Новый инцидент"}</h2>
        <Link className="ghost-button" to="/">
          Назад
        </Link>
      </div>

      <form className="incident-form" onSubmit={handleSubmit}>
        <label>
          Название инцидента
          <input
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          ЖК или квартал
          <input
            name="complex"
            value={formData.complex}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Уровень риска
          <select name="level" value={formData.level} onChange={handleChange}>
            <option>Низкий</option>
            <option>Средний</option>
            <option>Высокий</option>
          </select>
        </label>

        <label>
          Статус
          <select name="status" value={formData.status} onChange={handleChange}>
            <option>Новый</option>
            <option>В работе</option>
            <option>Закрыт</option>
          </select>
        </label>

        <label className="full-width">
          Описание
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="4"
            required
          />
        </label>

        <label>
          Адрес
          <input
            name="address"
            value={formData.address}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Дата фиксации
          <input
            name="reportedAt"
            type="date"
            value={formData.reportedAt}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Ответственный сотрудник
          <select
            name="officer"
            value={formData.officer}
            onChange={handleChange}
            required
          >
            <option value="">Выберите охранника</option>
            {officers.map((officer) => (
              <option key={officer.id} value={officer.name}>
                {officer.name}
              </option>
            ))}
          </select>
        </label>

        <label>
          Зона камеры
          <input
            name="cameraZone"
            value={formData.cameraZone}
            onChange={handleChange}
            required
          />
        </label>

        {error && <p className="error-card full-width">{error}</p>}

        <div className="form-actions full-width">
          <button type="submit" className="primary-button" disabled={saving}>
            {saving ? "Сохранение..." : "Сохранить"}
          </button>
          <Link className="ghost-button" to="/">
            Отмена
          </Link>
        </div>
      </form>
    </section>
  );
}
