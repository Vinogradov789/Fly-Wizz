import {
  Route,
  Routes,
  Navigate,
  BrowserRouter,
} from "react-router-dom";

import { SkyCastPage, SkyLoginPage } from "pages";

export const Router = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/sky-cast" element={<SkyCastPage />} />
      <Route path="/sky-login" element={<SkyLoginPage />} />
      <Route path="/" element={<Navigate to="/sky-cast" replace />} />
      <Route path="*" element={<Navigate to="/sky-cast" replace />} />
    </Routes>
  </BrowserRouter>
);
