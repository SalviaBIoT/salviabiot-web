import { Outlet } from "react-router-dom";
import { IsotipoIntroOverlay } from "../brand/IsotipoIntroOverlay";
import { GridPulseCanvas } from "../common/GridPulseCanvas";
import { MobileFloatingCta } from "../common/MobileFloatingCta";
import { PlatformDialog } from "../common/PlatformDialog";
import { ScrollToTop } from "../common/ScrollToTop";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";

interface MainLayoutProps {
  motionPaused: boolean;
  theme: "dark" | "light";
  onToggleTheme: () => void;
  platformDialogOpen: boolean;
  onOpenPlatformGateway: () => void;
  onClosePlatformGateway: () => void;
}

export function MainLayout({
  motionPaused,
  theme,
  onToggleTheme,
  platformDialogOpen,
  onOpenPlatformGateway,
  onClosePlatformGateway,
}: MainLayoutProps) {
  return (
    <div
      data-motion={motionPaused ? "paused" : "running"}
      className="relative flex min-h-dvh flex-col"
    >
      <GridPulseCanvas theme={theme} motionPaused={motionPaused} />
      <IsotipoIntroOverlay theme={theme} motionPaused={motionPaused} />
      <ScrollToTop />
      <Navbar
        theme={theme}
        onToggleTheme={onToggleTheme}
        onOpenPlatformGateway={onOpenPlatformGateway}
      />

      <main id="contenido-principal" tabIndex={-1} className="relative z-10 flex-1 outline-none">
        <Outlet />
      </main>

      <Footer onOpenPlatformGateway={onOpenPlatformGateway} />
      <MobileFloatingCta />

      <PlatformDialog
        open={platformDialogOpen}
        onClose={onClosePlatformGateway}
      />
    </div>
  );
}
