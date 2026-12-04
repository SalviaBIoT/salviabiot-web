import { Outlet } from "react-router-dom";
import { PlatformDialog } from "../common/PlatformDialog";
import { ScrollToTop } from "../common/ScrollToTop";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";

interface MainLayoutProps {
  motionPaused: boolean;
  platformDialogOpen: boolean;
  onOpenPlatformGateway: () => void;
  onClosePlatformGateway: () => void;
}

export function MainLayout({
  motionPaused,
  platformDialogOpen,
  onOpenPlatformGateway,
  onClosePlatformGateway,
}: MainLayoutProps) {
  return (
    <div
      data-motion={motionPaused ? "paused" : "running"}
      className="flex min-h-dvh flex-col"
    >
      <ScrollToTop />
      <Navbar onOpenPlatformGateway={onOpenPlatformGateway} />

      <main className="flex-1">
        <Outlet />
      </main>

      <Footer onOpenPlatformGateway={onOpenPlatformGateway} />

      <PlatformDialog
        open={platformDialogOpen}
        onClose={onClosePlatformGateway}
      />
    </div>
  );
}
