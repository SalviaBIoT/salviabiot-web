import { lazy, Suspense, useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { MainLayout } from "./components/layout/MainLayout";
import { HomePage } from "./pages/HomePage";

const StationsPage = lazy(() => import("./pages/StationsPage"));
const StationDetailPage = lazy(() => import("./pages/StationDetailPage"));
const AIPage = lazy(() => import("./pages/AIPage"));
const SimulatorPage = lazy(() => import("./pages/SimulatorPage"));
const EvidencePage = lazy(() => import("./pages/EvidencePage"));
const ManifestoPage = lazy(() => import("./pages/ManifestoPage"));
const PilotsPage = lazy(() => import("./pages/PilotsPage"));
const DocsPage = lazy(() => import("./pages/DocsPage"));
const TeamPage = lazy(() => import("./pages/TeamPage"));
const StatusPage = lazy(() => import("./pages/StatusPage"));
const PrivacyPage = lazy(() => import("./pages/PrivacyPage"));
const TermsPage = lazy(() => import("./pages/TermsPage"));
const EnHomePage = lazy(() =>
  import("./pages/en/EnglishPages").then((m) => ({ default: m.EnHomePage })),
);
const EnStationsPage = lazy(() =>
  import("./pages/en/EnglishPages").then((m) => ({
    default: m.EnStationsPage,
  })),
);
const EnEvidencePage = lazy(() =>
  import("./pages/en/EnglishPages").then((m) => ({
    default: m.EnEvidencePage,
  })),
);
const EnPilotsPage = lazy(() =>
  import("./pages/en/EnglishPages").then((m) => ({ default: m.EnPilotsPage })),
);
const EnIntelligencePage = lazy(() =>
  import("./pages/en/EnglishPages").then((m) => ({
    default: m.EnIntelligencePage,
  })),
);
const EnDocsPage = lazy(() =>
  import("./pages/en/EnglishPages").then((m) => ({ default: m.EnDocsPage })),
);
const EnTeamPage = lazy(() =>
  import("./pages/en/EnglishPages").then((m) => ({ default: m.EnTeamPage })),
);
const EnPrivacyPage = lazy(() =>
  import("./pages/en/EnglishPages").then((m) => ({ default: m.EnPrivacyPage })),
);
const EnTermsPage = lazy(() =>
  import("./pages/en/EnglishPages").then((m) => ({ default: m.EnTermsPage })),
);
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));

function ModuleFallback() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="mx-auto flex min-h-[50vh] max-w-6xl items-center justify-center px-4 py-20"
    >
      <div className="inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-[#111922]/90 px-5 py-3 font-mono text-xs text-[#CBD5E1]">
        <span className="pulse-dot-live inline-block h-2.5 w-2.5 rounded-full" />
        <span>Cargando módulo SalviaBIoT...</span>
      </div>
    </div>
  );
}

export function App() {
  const [motionPaused, setMotionPaused] = useState(false);
  const [platformDialogOpen, setPlatformDialogOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    if (typeof window !== "undefined") {
      return window.localStorage.getItem("salviabiot_theme") === "light"
        ? "light"
        : "dark";
    }
    return "dark";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    window.localStorage.setItem("salviabiot_theme", theme);
    const themeColorMeta = document.querySelector<HTMLMetaElement>(
      'meta[name="theme-color"]',
    );
    if (themeColorMeta) {
      themeColorMeta.content = theme === "light" ? "#E4E9F0" : "#0B1117";
    }
  }, [theme]);

  const openPlatform = () => setPlatformDialogOpen(true);
  const closePlatform = () => setPlatformDialogOpen(false);
  const toggleMotion = () => setMotionPaused((prev) => !prev);
  const toggleTheme = () =>
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));

  return (
    <Suspense fallback={<ModuleFallback />}>
      <Routes>
        <Route
          element={
            <MainLayout
              motionPaused={motionPaused}
              theme={theme}
              onToggleTheme={toggleTheme}
              platformDialogOpen={platformDialogOpen}
              onOpenPlatformGateway={openPlatform}
              onClosePlatformGateway={closePlatform}
            />
          }
        >
          <Route
            path="/"
            element={<HomePage onOpenPlatformGateway={openPlatform} />}
          />
          <Route path="/estaciones" element={<StationsPage />} />
          <Route
            path="/estaciones/:stationSlug"
            element={<StationDetailPage />}
          />
          <Route
            path="/inteligencia"
            element={
              <AIPage
                motionPaused={motionPaused}
                onToggleMotion={toggleMotion}
              />
            }
          />
          <Route path="/ia" element={<Navigate to="/inteligencia" replace />} />
          <Route
            path="/simulador"
            element={
              <SimulatorPage
                motionPaused={motionPaused}
                onToggleMotion={toggleMotion}
              />
            }
          />
          <Route path="/evidencia" element={<EvidencePage />} />
          <Route path="/manifiesto" element={<ManifestoPage />} />
          <Route
            path="/pilotos"
            element={<PilotsPage onOpenPlatformGateway={openPlatform} />}
          />
          <Route path="/docs" element={<DocsPage />} />
          <Route path="/equipo" element={<TeamPage />} />
          <Route path="/estado" element={<StatusPage />} />
          <Route path="/privacidad" element={<PrivacyPage />} />
          <Route path="/terminos" element={<TermsPage />} />
          <Route path="/en" element={<EnHomePage />} />
          <Route path="/en/stations" element={<EnStationsPage />} />
          <Route path="/en/intelligence" element={<EnIntelligencePage />} />
          <Route path="/en/evidence" element={<EnEvidencePage />} />
          <Route path="/en/pilots" element={<EnPilotsPage />} />
          <Route path="/en/docs" element={<EnDocsPage />} />
          <Route path="/en/team" element={<EnTeamPage />} />
          <Route path="/en/privacy" element={<EnPrivacyPage />} />
          <Route path="/en/terms" element={<EnTermsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Suspense>
  );
}

export default App;
