import { useEffect } from "react";
import { HashRouter, Route, Routes } from "react-router-dom";
import { person } from "./content/profile";
import { Shell } from "./Shell";
import { Overview } from "./pages/Overview";
import { SectionPage } from "./pages/SectionPage";
import { ItemPage } from "./pages/ItemPage";

export function App() {
  useEffect(() => {
    document.title = person.name;
  }, []);

  return (
    <HashRouter>
      <Routes>
        <Route element={<Shell />}>
          <Route index element={<Overview />} />
          <Route path=":sectionId" element={<SectionPage />} />
          <Route path=":sectionId/:itemId" element={<ItemPage />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
