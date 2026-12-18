import { renderToString } from "react-dom/server";
import { Navigate, Route, Routes, StaticRouter } from "react-router-dom";
import { MainLayout } from "./components/layout/MainLayout";
import { AIPage } from "./pages/AIPage";
import { DocsPage } from "./pages/DocsPage";
import { EvidencePage } from "./pages/EvidencePage";
import { HomePage } from "./pages/HomePage";
import { ManifestoPage } from "./pages/ManifestoPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { PilotsPage } from "./pages/PilotsPage";
import { PrivacyPage } from "./pages/PrivacyPage";
import { SimulatorPage } from "./pages/SimulatorPage";
import { StationDetailPage } from "./pages/StationDetailPage";
import { StationsPage } from "./pages/StationsPage";
import { StatusPage } from "./pages/StatusPage";
import { TeamPage } from "./pages/TeamPage";
import { TermsPage } from "./pages/TermsPage";
import { SummaryPage } from "./pages/SummaryPage";
import { UseCasesPage } from "./pages/UseCasesPage";

const noop = () => {};

export function render(url: string): string {
  return renderToString(
    <StaticRouter location={url}>
      <Routes>
        <Route
          element={
            <MainLayout
              motionPaused={false}
              theme="dark"
              onToggleTheme={noop}
              platformDialogOpen={false}
              onOpenPlatformGateway={noop}
              onClosePlatformGateway={noop}
            />
          }
        >
          <Route path="/" element={<HomePage onOpenPlatformGateway={noop} />} />
          <Route path="/estaciones" element={<StationsPage />} />
          <Route
            path="/estaciones/:stationSlug"
            element={<StationDetailPage />}
          />
          <Route
            path="/inteligencia"
            element={<AIPage motionPaused={false} onToggleMotion={noop} />}
          />
          <Route path="/ia" element={<Navigate to="/inteligencia/" replace />} />
          <Route
            path="/simulador"
            element={<SimulatorPage motionPaused={false} onToggleMotion={noop} />}
          />
          <Route path="/evidencia" element={<EvidencePage />} />
          <Route path="/manifiesto" element={<ManifestoPage />} />
          <Route
            path="/pilotos"
            element={<PilotsPage onOpenPlatformGateway={noop} />}
          />
          <Route path="/docs" element={<DocsPage />} />
          <Route path="/equipo" element={<TeamPage />} />
          <Route path="/estado" element={<StatusPage />} />
          <Route path="/casos-de-uso" element={<UseCasesPage />} />
          <Route path="/resumen" element={<SummaryPage />} />
          <Route path="/privacidad" element={<PrivacyPage />} />
          <Route path="/terminos" element={<TermsPage />} />
          <Route path="/en" element={<HomePage onOpenPlatformGateway={noop} />} />
          <Route path="/en/stations" element={<StationsPage />} />
          <Route
            path="/en/intelligence"
            element={<AIPage motionPaused={false} onToggleMotion={noop} />}
          />
          <Route path="/en/evidence" element={<EvidencePage />} />
          <Route
            path="/en/pilots"
            element={<PilotsPage onOpenPlatformGateway={noop} />}
          />
          <Route path="/en/docs" element={<DocsPage />} />
          <Route path="/en/team" element={<TeamPage />} />
          <Route path="/en/use-cases" element={<UseCasesPage />} />
          <Route path="/en/summary" element={<SummaryPage />} />
          <Route path="/en/privacy" element={<PrivacyPage />} />
          <Route path="/en/terms" element={<TermsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </StaticRouter>,
  );
}
