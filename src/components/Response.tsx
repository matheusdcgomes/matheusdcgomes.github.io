"use client";
import { useState, type KeyboardEvent } from "react";
import type { Route } from "@/data/content";


const Text = ({ children }: { children: string }) => <span className="str">&quot;{children}&quot;</span>;

// The profile as an API answers it. The data comes from content.ts, like the rest of the site.
export function Response({ routes, label }: { routes: Route[]; label: string }) {
  const [current, setCurrent] = useState(0);
  const move = (e: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    const next = (current + step + routes.length) % routes.length;
    setCurrent(next);
    document.getElementById(`route-${next}`)?.focus();
  };
  return (
    <div className="response">
      <div className="routes" role="tablist" aria-label={label} onKeyDown={move}>
        {routes.map((r, i) => (
          <button key={r.path} id={`route-${i}`} type="button" role="tab" aria-selected={i === current} aria-controls="route-body" tabIndex={i === current ? 0 : -1} onClick={() => setCurrent(i)}>
            <span>GET</span> {r.path}
          </button>
        ))}
      </div>
      <div className="body" id="route-body" role="tabpanel" aria-labelledby={`route-${current}`}>
        <p className="status">200 OK</p>
        {/* All routes share one grid cell, so the panel keeps its height when the tab changes. */}
        <div className="answers">
          {routes.map((r, n) => {
            const entries = Object.entries(r.body);
            return (
              <pre key={r.path} aria-hidden={n !== current} className={n === current ? "on" : undefined}><code>{"{"}
                {entries.map(([key, value], i) => (
                  <span className="line" key={key}>
                    <span className="key-name">&quot;{key}&quot;</span>: {Array.isArray(value)
                      ? <>[{value.map((v, j) => <span key={v}><Text>{v}</Text>{j < value.length - 1 && ", "}</span>)}]</>
                      : <Text>{value}</Text>}{i < entries.length - 1 && ","}
                  </span>
                ))}
                {"}"}</code></pre>
            );
          })}
        </div>
      </div>
    </div>
  );
}
