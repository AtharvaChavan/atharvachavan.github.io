"use client";

import { useSyncExternalStore } from "react";

const cities = [
  { name: "Bengaluru", timeZone: "Asia/Kolkata", locale: "en-IN" },
  { name: "Sydney", timeZone: "Australia/Sydney", locale: "en-AU" },
].map((city) => ({
  ...city,
  // Each locale names its own zone, which gives IST, and AEST or AEDT by season.
  format: new Intl.DateTimeFormat(city.locale, {
    timeZone: city.timeZone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
    timeZoneName: "short",
  }),
}));

function subscribe(onTick: () => void) {
  const timer = setInterval(onTick, 1000);
  return () => clearInterval(timer);
}

/** Null until the page is running in a browser, so server and client agree. */
function useSecond() {
  return useSyncExternalStore(
    subscribe,
    () => Math.floor(Date.now() / 1000),
    () => null,
  );
}

function readClock(format: Intl.DateTimeFormat, second: number) {
  const parts = format.formatToParts(second * 1000);
  const get = (type: Intl.DateTimeFormatPartTypes) => parts.find((part) => part.type === type)?.value ?? "";
  return { time: `${get("hour")}:${get("minute")}:${get("second")}`, zone: get("timeZoneName") };
}

export function StatusStrip() {
  const second = useSecond();

  return (
    <div className="label flex flex-col gap-x-8 gap-y-2 text-ink-2 md:flex-row md:flex-wrap md:items-center md:whitespace-nowrap">
      <p className="flex items-center gap-3">
        <span aria-hidden className="size-1.5 rounded-full bg-accent" />
        Bengaluru / ANZ &amp; Global
      </p>
      <dl className="flex flex-col gap-x-8 gap-y-2 md:flex-row">
        {cities.map((city) => {
          const clock = second === null ? null : readClock(city.format, second);
          return (
            <div key={city.name} className="flex gap-3">
              <dt className="w-20 md:w-auto">{city.name}</dt>
              <dd className="min-w-[14ch] tabular-nums text-ink">
                {clock ? `${clock.time} ${clock.zone}` : "--:--:--"}
              </dd>
            </div>
          );
        })}
      </dl>
      <p>Desk in Bengaluru, alarm set to Sydney</p>
    </div>
  );
}
