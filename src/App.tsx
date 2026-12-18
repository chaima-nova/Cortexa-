import { useCallback, useEffect, useState } from "react";
import { MODULES, type ModuleId } from "@/data/modules";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Shift } from "@/components/Shift";
import { SystemSwitcher } from "@/components/SystemSwitcher";
import { Workflow } from "@/components/Workflow";
import { Audience } from "@/components/Audience";
import { Access } from "@/components/Access";
import { Scenarios } from "@/components/Scenarios";
import { HonestyStrip } from "@/components/HonestyStrip";
import { Footer } from "@/components/Footer";
import { RequestModal } from "@/components/RequestModal";

const CYCLE_MS = 5200;

export default function App() {
  useScrollReveal();

  const [active, setActive] = useState<ModuleId>("city-watch");
  /** Once a visitor picks a module, stop auto-cycling and keep laptop + spotlight in sync. */
  const [pinned, setPinned] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    if (pinned || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (document.hidden) return;
      setActive((cur) => {
        const i = MODULES.findIndex((m) => m.id === cur);
        return MODULES[(i + 1) % MODULES.length].id;
      });
    }, CYCLE_MS);
    return () => window.clearInterval(id);
  }, [pinned]);

  const select = useCallback((id: ModuleId) => {
    setPinned(true);
    setActive(id);
  }, []);

  const openModal = useCallback(() => setModalOpen(true), []);
  const closeModal = useCallback(() => setModalOpen(false), []);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-lime focus:px-4 focus:py-2 focus:text-obsidian"
      >
        Skip to content
      </a>
      <Navbar onRequest={openModal} />
      <main id="main">
        <Hero active={active} onSelect={select} onRequest={openModal} />
        <Shift />
        <SystemSwitcher active={active} onSelect={select} />
        <Workflow />
        <Audience />
        <Access onRequest={openModal} />
        <Scenarios />
        <HonestyStrip onRequest={openModal} />
      </main>
      <Footer onRequest={openModal} />
      <RequestModal open={modalOpen} onClose={closeModal} />
    </>
  );
}
