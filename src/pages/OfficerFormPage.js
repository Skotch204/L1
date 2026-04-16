import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

const initialFormState = {
  name: "",
  role: "",
  assignedComplex: "",
  shift: "",
  phone: "",
  experience: "",
  status: "На смене",
  notes: "",
};

export function OfficerFormPage({ mode }) {
  const navigate = useNavigate();
  const { id } = useParams();
  const [formData, setFormData] = useState(initialFormState);
  const [loading, setLoading] = useState(mode === "edit");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (mode === "edit" && id) {
      async function loadOfficer() {
        try {
          setLoading(true);
          const response = await axios.get(`http://localhost:5000/officers/${id}`);
          setFormData(response.data);
        } catch {
          setError("Не удалось загрузить данные охранника.");
        } finally {
          setLoading(false);
        }
      }

      loadOfficer();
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
        await axios.put(`http://localhost:5000/officers/${id}`, formData);
        navigate(`/officers/detail/${id}`);
        return;
      }

      const response = await axios.post(
        "http://localhost:5000/officers",
        formData
      );
      navigate(`/officers/detail/${response.data.id}`);
    } catch {
      setError("Не удалось сохранить карточку охранника.");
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
        <h2>{mode === "edit" ? "Редактирование охранника" : "Новый охранник"}</h2>
        <Link className="ghost-button" to="/">
          Назад
        </Link>
      </div>

      <form className="incident-form" onSubmit={handleSubmit}>
        <label>
          ФИО
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Должность
          <input
            name="role"
            value={formData.role}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Объект
          <input
            name="assignedComplex"
            value={formData.assignedComplex}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Смена
          <input
            name="shift"
            value={formData.shift}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Телефон
          <input
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Стаж
          <input
            name="experience"
            value={formData.experience}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Статус
          <select name="status" value={formData.status} onChange={handleChange}>
            <option>На смене</option>
            <option>Выходной</option>
            <option>В отпуске</option>
          </select>
        </label>

        <label className="full-width">
          Примечание
          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            rows="4"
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
