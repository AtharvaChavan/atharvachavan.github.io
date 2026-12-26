"use client";

import { useEffect, useState } from "react";
import { site } from "./site";

const labels = { idle: "Copy email", copied: "Copied", failed: "Could not copy" };
const statuses = { idle: "", copied: "Email address copied", failed: "Could not copy the email address" };

export function useCopyEmail() {
  const [copyState, setCopyState] = useState<keyof typeof labels>("idle");

  useEffect(() => {
    if (copyState === "idle") return;
    const timer = setTimeout(() => setCopyState("idle"), 2000);
    return () => clearTimeout(timer);
  }, [copyState]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
  }

  return { copyState, copyLabel: labels[copyState], copyStatus: statuses[copyState], copyEmail };
}
