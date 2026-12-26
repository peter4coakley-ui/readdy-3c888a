import { BrowserRouter } from "react-router-dom";
import { AppRoutes } from "./router";
import { I18nextProvider } from "react-i18next";
import i18n from "./i18n";
import ScrollToTop from "./components/feature/ScrollToTop";
import BackToTop from "./components/feature/BackToTop";
import { useJsonLd } from "@/hooks/useJsonLd";
import { businessNode, graph, siteNode } from "@/lib/schema";

const SITE_SCHEMA = graph([businessNode(), siteNode()]);

function App() {
  useJsonLd("site", SITE_SCHEMA);

  return (
    <I18nextProvider i18n={i18n}>
      <BrowserRouter basename={__BASE_PATH__}>
        <ScrollToTop />
        <AppRoutes />
        <BackToTop />
      </BrowserRouter>
    </I18nextProvider>
  );
}

export default App;