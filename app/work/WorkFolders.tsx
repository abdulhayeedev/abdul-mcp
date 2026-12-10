"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { Group } from "./WorkGroup";

export default function WorkFolders({ groups }: { groups: Group[] }) {
  const [open, setOpen] = useState<string | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sync = () => {
      const id = window.location.hash.slice(1);
      if (groups.some((g) => g.id === id)) setOpen(id);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [groups]);

  // cards start inside the folder that was clicked, then fly out to their places
  useLayoutEffect(() => {
    if (!open || !panelRef.current) return;
    const folder = document.querySelector<HTMLElement>(`.wk-side [data-id="${open}"]`);
    if (!folder) return;
    const f = folder.getBoundingClientRect();
    const cards = Array.from(panelRef.current.querySelectorAll<HTMLElement>(".wk-card"));
    cards.forEach((c) => (c.style.animation = "none"));
    const rects = cards.map((c) => c.getBoundingClientRect());
    cards.forEach((c, i) => {
      const r = rects[i];
      c.style.setProperty("--fx", `${f.left + f.width / 2 - (r.left + r.width / 2)}px`);
      c.style.setProperty("--fy", `${f.top + f.height / 2 - (r.top + r.height / 2)}px`);
      c.style.animation = "";
    });
  }, [open]);

  // when folders close, the page gets shorter: bring the folders back into view
  const wasOpen = useRef(false);
  useEffect(() => {
    if (!open && wasOpen.current) {
      const el = document.getElementById("stacks");
      if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ block: "start" });
    }
    wasOpen.current = !!open;
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => {
      const el = document.getElementById("stacks");
      if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
    return () => window.clearTimeout(t);
  }, [open]);

  const cur = groups.find((g) => g.id === open);
  const countOf = (g: Group) => `${g.items.length} ${g.items.length === 1 ? "project" : "projects"}`;

  const cards = cur && (
    <div className="wk-open is-open" id="wk-panel" ref={panelRef} key={cur.id}>
      <div className="wk-open-head">
        <span>~/{cur.id}/</span>
        <span>{cur.items.length} {cur.items.length === 1 ? "item" : "items"}</span>
        <button type="button" className="fclose" onClick={() => setOpen(null)} aria-label="Close folder">×</button>
      </div>
      <div className="wk-grid">
        {cur.items.map((it, k) => {
          const body = (
            <>
              {it.img ? <img src={it.img} alt={`Homepage of ${it.name}`} decoding="async" /> : <span className="wk-noimg" aria-hidden="true">{"</>"}</span>}
              <span className="wk-body">
                <span className="wk-name"><b>{it.name}</b>{it.href && <i>↗</i>}</span>
                {it.text && <span className="wk-txt">{it.text}</span>}
                <span className="wk-tags">{it.tags.map((t) => <span key={t}>{t}</span>)}</span>
              </span>
            </>
          );
          const style = { ["--d" as string]: `${Math.min(k, 6) * 50}ms` } as React.CSSProperties;
          return it.href ? (
            <a className="wk-card" style={style} href={it.href} target="_blank" rel="noopener noreferrer" key={it.name}>{body}</a>
          ) : (
            <div className="wk-card" style={style} key={it.name}>{body}</div>
          );
        })}
      </div>
    </div>
  );

  return (
    <section className="s wk-sec" id="stacks">
      <div className="inner">
        {!cur ? (
          <div className="wk-row">
            {groups.map((g) => (
              <div className="wk-cell" id={g.id} key={g.id}>
                <button
                  type="button"
                  className="wk-stack"
                  aria-expanded={false}
                  aria-controls="wk-panel"
                  aria-label={`Open ${g.label} folder, ${countOf(g)}`}
                  onClick={() => setOpen(g.id)}
                >
                  {g.items.filter((i) => i.img).slice(0, 5).map((i, k) => (
                    <img className={`wk-sc wk-sc${k}`} src={i.img} alt="" loading="lazy" key={i.name} />
                  ))}
                  <span className="wk-folder">
                    <i className="wk-tab" />
                    <span className="wk-fl">{g.label}</span>
                    <span className="wk-fc">{countOf(g)}</span>
                    <span className="wk-fa">Open<b aria-hidden="true">+</b></span>
                  </span>
                </button>
                <p className="wk-blurb">{g.blurb}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="wk-split">
            <nav className="wk-side" aria-label="Stacks">
              {groups.map((g) => {
                const active = g.id === cur.id;
                return (
                  <button
                    type="button"
                    className={`wk-mini${active ? " is-active" : ""}`}
                    data-id={g.id}
                    id={g.id}
                    key={g.id}
                    aria-expanded={active}
                    aria-controls="wk-panel"
                    aria-label={`${active ? "Close" : "Open"} ${g.label} folder, ${countOf(g)}`}
                    onClick={() => setOpen(active ? null : g.id)}
                  >
                    {g.items.filter((i) => i.img).slice(0, 3).map((i, k) => (
                      <img className={`wk-mp wk-mp${k}`} src={i.img} alt="" loading="lazy" key={i.name} />
                    ))}
                    <span className="wk-mini-glass" aria-hidden="true" />
                    <span className="wk-mini-ico" aria-hidden="true"><i /></span>
                    <span className="wk-mini-t"><b>{g.label}</b><em>{countOf(g)}</em></span>
                  </button>
                );
              })}
            </nav>
            {cards}
          </div>
        )}
      </div>
    </section>
  );
}
