"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { Command } from "cmdk";
import { ArrowRight, ArrowUpRight, Check, Contrast, Copy, Waves } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  setMotionOff,
  setTheme,
  useMotionOff,
  useSystemReducedMotion,
  useTheme,
} from "@/lib/preferences";
import { goToSection, pauseScroll } from "@/lib/scroll";
import { sections, site } from "@/lib/site";

type Props = { open: boolean; onOpenChange: (open: boolean) => void };

export function CommandPalette({ open, onOpenChange }: Props) {
  const theme = useTheme();
  const motionOff = useMotionOff();
  const systemReduced = useSystemReducedMotion();
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");
  const destination = useRef<string | null>(null);
  const opener = useRef<Element | null>(null);

  useEffect(() => {
    pauseScroll(open);
  }, [open]);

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

  function openLink(url: string) {
    window.open(url, "_blank", "noopener,noreferrer");
    onOpenChange(false);
  }

  const copyLabel = { idle: "Copy email", copied: "Copied", failed: "Could not copy" }[copyState];

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="overlay-motion fixed inset-0 z-40 bg-black/60" />
        <Dialog.Content
          aria-describedby={undefined}
          onOpenAutoFocus={() => {
            opener.current = document.activeElement;
          }}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            if (!destination.current) {
              if (opener.current instanceof HTMLElement) opener.current.focus({ preventScroll: true });
              return;
            }
            pauseScroll(false);
            goToSection(destination.current);
            destination.current = null;
          }}
          className="panel-motion fixed inset-x-4 top-[12vh] z-50 mx-auto max-w-xl overflow-hidden rounded-[6px] border border-line-strong bg-surface shadow-[0_24px_64px_rgb(0_0_0/0.4)]"
        >
          <Dialog.Title className="sr-only">Command menu</Dialog.Title>
          <Command label="Command menu" loop>
            <Command.Input
              placeholder="Type a command"
              className="h-14 w-full border-b border-line bg-transparent px-5 text-base text-ink outline-none placeholder:text-ink-2"
            />
            <Command.List data-lenis-prevent className="max-h-[min(60vh,36rem)] overflow-y-auto p-2">
              <Command.Empty className="px-3 py-6 text-sm text-ink-2">No matching command.</Command.Empty>

              <Group heading="Go to">
                {sections.map((section) => (
                  <Item
                    key={section.id}
                    icon={<ArrowRight />}
                    onSelect={() => {
                      destination.current = section.id;
                      onOpenChange(false);
                    }}
                  >
                    {section.label}
                  </Item>
                ))}
              </Group>

              <Group heading="Connect">
                <Item
                  value="Copy email"
                  icon={copyState === "copied" ? <Check className="text-accent" /> : <Copy />}
                  hint={site.email}
                  onSelect={copyEmail}
                >
                  {copyLabel}
                </Item>
                <Item icon={<ArrowUpRight />} onSelect={() => openLink(site.linkedin)}>
                  LinkedIn
                </Item>
                <Item icon={<ArrowUpRight />} onSelect={() => openLink(site.github)}>
                  GitHub
                </Item>
              </Group>

              <Group heading="Preferences">
                <Item
                  value="Theme light dark"
                  icon={<Contrast />}
                  onSelect={() => setTheme(theme === "dark" ? "light" : "dark")}
                >
                  {theme === "dark" ? "Use light theme" : "Use dark theme"}
                </Item>
                <Item
                  value="Motion animation"
                  icon={<Waves />}
                  disabled={systemReduced}
                  hint={systemReduced ? "Off in system settings" : undefined}
                  onSelect={() => setMotionOff(!motionOff)}
                >
                  {motionOff && !systemReduced ? "Turn motion on" : "Turn motion off"}
                </Item>
              </Group>
            </Command.List>
          </Command>
          <p role="status" className="sr-only">
            {copyState === "idle" ? "" : copyState === "copied" ? "Email address copied" : copyLabel}
          </p>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function Group({ heading, children }: { heading: string; children: React.ReactNode }) {
  return (
    <Command.Group
      heading={heading}
      className="[&_[cmdk-group-heading]]:label pb-2 [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:text-ink-2"
    >
      {children}
    </Command.Group>
  );
}

type ItemProps = {
  icon: React.ReactNode;
  hint?: string;
  value?: string;
  disabled?: boolean;
  onSelect: () => void;
  children: React.ReactNode;
};

function Item({ icon, hint, children, ...props }: ItemProps) {
  return (
    <Command.Item
      {...props}
      className="flex min-h-11 cursor-pointer items-center gap-3 rounded-[2px] px-3 text-sm text-ink data-[disabled=true]:cursor-default data-[selected=true]:bg-raised data-[disabled=true]:text-ink-2 [&_svg]:size-4 [&_svg]:stroke-[1.5]"
    >
      <span aria-hidden className="text-ink-2">
        {icon}
      </span>
      <span className="whitespace-nowrap">{children}</span>
      {hint ? <span className="ml-auto truncate font-mono text-xs text-ink-2">{hint}</span> : null}
    </Command.Item>
  );
}
