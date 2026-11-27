"use client";

import { useEffect, useRef, useState } from "react";

type ProductId = 35 | 36;
type Request = { productId: ProductId };

type DemoState = {
  selection: Request;
  latestResponse: ProductId | null;
  unguarded: ProductId | null;
  guarded: ProductId | null;
  running: boolean;
};

export function RequestRaceDemo() {
  const [run, setRun] = useState<DemoState | null>(null);
  const timers = useRef<number[]>([]);

  useEffect(() => () => {
    timers.current.forEach(timer => window.clearTimeout(timer));
  }, []);

  function start() {
    const first = { productId: 35 } as const;
    const second = { productId: 36 } as const;
    setRun({ selection: first, latestResponse: null, unguarded: null, guarded: null, running: true });

    function deliver(request: Request, running: boolean) {
      setRun(current => current && ({
        ...current,
        latestResponse: request.productId,
        unguarded: request.productId,
        guarded: current.selection === request ? request.productId : current.guarded,
        running,
      }));
    }

    timers.current = [
      window.setTimeout(() => {
        setRun(current => current && { ...current, selection: second });
      }, 300),
      window.setTimeout(() => deliver(second, true), 750),
      window.setTimeout(() => deliver(first, false), 1600),
    ];
  }

  return (
    <div className="rounded-[24px] border border-ink/10 bg-white/70 p-4 shadow-sm sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="m-0 font-mono text-xs font-semibold uppercase tracking-wider text-accent">
          Same request sequence, two results
        </p>
        <button
          type="button"
          disabled={run?.running}
          onClick={start}
          className="rounded-full bg-ink px-4 py-2 font-mono text-xs font-semibold text-paper transition enabled:hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60"
        >
          {run?.running ? "Running…" : run ? "Replay sequence" : "Run the sequence"}
        </button>
      </div>

      <div className="mt-4" role="status" aria-atomic="true">
        <p className="text-sm text-ink/80">
          {run ? `Selected Product ${run.selection.productId}. ${run.latestResponse ? `Product ${run.latestResponse} returned last.` : "Waiting for a response."}` : "The demo selects Product 35, then switches to Product 36."}
        </p>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {[
            { label: "Unconditional update", value: run?.unguarded, outdated: Boolean(run?.unguarded && run.unguarded !== run.selection.productId) },
            { label: "Guarded update", value: run?.guarded, outdated: false },
          ].map(({ label, value, outdated }) => (
            <div key={label} className="rounded-xl border border-ink/10 bg-paper-dim p-3">
              <p className="font-mono text-xs font-semibold text-muted-foreground">{label}</p>
              <p className={`mt-1 font-display text-xl ${outdated ? "text-accent" : "text-ink"}`}>
                {value ? `Product ${value}` : run ? "Loading…" : "Ready"}
              </p>
              {outdated && <p className="text-sm font-semibold text-accent">Stale result</p>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
