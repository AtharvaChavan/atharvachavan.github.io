"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { setCommandMenuOpen, toggleCommandMenu, useCommandMenuOpen } from "@/lib/command-menu-store";

// The palette's code loads the first time someone opens it.
const CommandPalette = dynamic(() => import("./command-palette").then((mod) => mod.CommandPalette), {
  ssr: false,
});

export function CommandMenu() {
  const open = useCommandMenuOpen();
  const [requested, setRequested] = useState(false);
  if (open && !requested) setRequested(true);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key.toLowerCase() !== "k" || !(event.metaKey || event.ctrlKey)) return;
      event.preventDefault();
      toggleCommandMenu();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return requested ? <CommandPalette open={open} onOpenChange={setCommandMenuOpen} /> : null;
}
