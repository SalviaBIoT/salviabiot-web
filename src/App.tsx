import { lazy, Suspense, useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { MainLayout } from "./components/layout/MainLayout";
import { HomePage } from "./pages/HomePage";

const StationsPage = lazy(() => import("./pages/StationsPage"));
const StationDetailPage = lazy(() => import("./pages/StationDetailPage"));
const AIPage = lazy(() => import("./pages/AIPage"));
const SimulatorPage = lazy(() => import("./pages/SimulatorPage"));
const EvidencePage = lazy(() => import("./pages/EvidencePage"));
const PilotsPage = lazy(() => import("./pages/PilotsPage"));
const DocsPage = lazy(() => import("./pages/DocsPage"));
const TeamPage = lazy(() => import("./pages/TeamPage"));
const StatusPage = lazy(() => import("./pages/StatusPage"));
const PrivacyPage = lazy(() => import("./pages/PrivacyPage"));
const TermsPage = lazy(() => import("./pages/TermsPage"));
const UseCasesPage = lazy(() => import("./pages/UseCasesPage"));
const SummaryPage = lazy(() => import("./pages/SummaryPage"));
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
          <Route path="/ia" element={<Navigate to="/inteligencia/" replace />} />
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
          <Route path="/manifiesto" element={<Navigate to="/equipo/" replace />} />
          <Route
            path="/pilotos"
            element={<PilotsPage onOpenPlatformGateway={openPlatform} />}
          />
          <Route path="/docs" element={<DocsPage />} />
          <Route path="/equipo" element={<TeamPage />} />
          <Route path="/estado" element={<StatusPage />} />
          <Route path="/casos-de-uso" element={<UseCasesPage />} />
          <Route path="/resumen" element={<SummaryPage />} />
          <Route path="/privacidad" element={<PrivacyPage />} />
          <Route path="/terminos" element={<TermsPage />} />
          <Route
            path="/en"
            element={<HomePage onOpenPlatformGateway={openPlatform} />}
          />
          <Route path="/en/stations" element={<StationsPage />} />
          <Route
            path="/en/intelligence"
            element={
              <AIPage
                motionPaused={motionPaused}
                onToggleMotion={toggleMotion}
              />
            }
          />
          <Route path="/en/evidence" element={<EvidencePage />} />
          <Route
            path="/en/pilots"
            element={<PilotsPage onOpenPlatformGateway={openPlatform} />}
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
    </Suspense>
  );
}

export default App;
