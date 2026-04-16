import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import "./App.css";
import { Layout } from "./components/Layout";
import { DetailPage } from "./pages/DetailPage";
import { HomePage } from "./pages/HomePage";
import { IncidentFormPage } from "./pages/IncidentFormPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { OfficerDetailPage } from "./pages/OfficerDetailPage";
import { OfficerFormPage } from "./pages/OfficerFormPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="detail/:id" element={<DetailPage />} />
          <Route path="add" element={<IncidentFormPage mode="create" />} />
          <Route path="edit/:id" element={<IncidentFormPage mode="edit" />} />
          <Route path="officers/detail/:id" element={<OfficerDetailPage />} />
          <Route
            path="officers/add"
            element={<OfficerFormPage mode="create" />}
          />
          <Route
            path="officers/edit/:id"
            element={<OfficerFormPage mode="edit" />}
          />
          <Route path="home" element={<Navigate to="/" replace />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
