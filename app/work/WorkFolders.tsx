"use client";
import { Fragment, useEffect, useLayoutEffect, useRef, useState } from "react";
import type { Group } from "./WorkGroup";

export default function WorkFolders({ groups }: { groups: Group[] }) {
  const [open, setOpen] = useState<string | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [cols, setCols] = useState(3);

  useEffect(() => {
    const calc = () => setCols(window.innerWidth > 900 ? 3 : window.innerWidth > 520 ? 2 : 1);
    calc();
    window.addEventListener("resize", calc);
    return () => window.removeEventListener("resize", calc);
  }, []);

  useEffect(() => {
    const sync = () => {
      const id = window.location.hash.slice(1);
      if (groups.some((g) => g.id === id)) setOpen(id);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [groups]);

  useLayoutEffect(() => {
    if (!open || !panelRef.current) return;
    const folder = document.querySelector<HTMLElement>(`#${open} .wk-folder`);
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
  }, [open, cols]);

  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => panelRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }), 80);
    return () => window.clearTimeout(t);
  }, [open]);

  const cur = groups.find((g) => g.id === open);
  const curIdx = groups.findIndex((g) => g.id === open);
  const afterIdx = curIdx < 0 ? -1 : Math.min(groups.length - 1, (Math.floor(curIdx / cols) + 1) * cols - 1);

  const panelEl = cur && (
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
        <div className="wk-row reveal">
          {groups.map((g, gi) => {
            const count = `${g.items.length} ${g.items.length === 1 ? "project" : "projects"}`;
            const isOpen = open === g.id;
            return (
              <Fragment key={g.id}>
              <div className={`wk-cell${isOpen ? " is-open" : ""}`} id={g.id}>
                <button
                  type="button"
                  className="wk-stack"
                  aria-expanded={isOpen}
                  aria-controls="wk-panel"
                  aria-label={`${isOpen ? "Close" : "Open"} ${g.label} folder, ${count}`}
                  onClick={() => setOpen(isOpen ? null : g.id)}
                >
                  {g.items.filter((i) => i.img).slice(0, 5).map((i, k) => (
                    <img className={`wk-sc wk-sc${k}`} src={i.img} alt="" loading="lazy" key={i.name} />
                  ))}
                  <span className="wk-folder">
                    <i className="wk-tab" />
                    <span className="wk-fl">{g.label}</span>
                    <span className="wk-fc">{count}</span>
                    <span className="wk-fa">{isOpen ? "Close" : "Open"}<b aria-hidden="true">{isOpen ? "−" : "+"}</b></span>
                  </span>
                </button>
                <p className="wk-blurb">{g.blurb}</p>
              </div>
              {gi === afterIdx && panelEl}
              </Fragment>
            );
          })}
        </div>

      </div>
    </section>
  );
}
