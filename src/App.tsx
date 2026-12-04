import { lazy, Suspense, useState } from "react";
import { Route, Routes } from "react-router-dom";
import { MainLayout } from "./components/layout/MainLayout";
import { HomePage } from "./pages/HomePage";

const StationsPage = lazy(() => import("./pages/StationsPage"));
const AIPage = lazy(() => import("./pages/AIPage"));
const SimulatorPage = lazy(() => import("./pages/SimulatorPage"));
const ManifestoPage = lazy(() => import("./pages/ManifestoPage"));
const PilotsPage = lazy(() => import("./pages/PilotsPage"));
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

  const openPlatform = () => setPlatformDialogOpen(true);
  const closePlatform = () => setPlatformDialogOpen(false);
  const toggleMotion = () => setMotionPaused((prev) => !prev);

  return (
    <Suspense fallback={<ModuleFallback />}>
      <Routes>
        <Route
          element={
            <MainLayout
              motionPaused={motionPaused}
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
            path="/ia"
            element={
              <AIPage
                motionPaused={motionPaused}
                onToggleMotion={toggleMotion}
              />
            }
          />
          <Route
            path="/simulador"
            element={
              <SimulatorPage
                motionPaused={motionPaused}
                onToggleMotion={toggleMotion}
              />
            }
          />
          <Route path="/manifiesto" element={<ManifestoPage />} />
          <Route
            path="/pilotos"
            element={<PilotsPage onOpenPlatformGateway={openPlatform} />}
          />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Suspense>
  );
}

export default App;
