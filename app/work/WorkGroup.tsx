"use client";
import { useEffect, useState } from "react";

export type Item = { name: string; href?: string; img?: string; text?: string; tags: string[] };
export type Group = { id: string; n: string; label: string; blurb: string; items: Item[] };

export default function WorkGroup({ g }: { g: Group }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const sync = () => {
      if (window.location.hash === `#${g.id}`) setOpen(true);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [g.id]);

  const count = `${g.items.length} ${g.items.length === 1 ? "project" : "projects"}`;
  const panel = `wk-panel-${g.id}`;

  return (
    <section className={`s wk-sec${open ? " is-open" : ""}`} id={g.id}>
      <div className="inner">
        <div className="wk-head reveal">
          <button
            type="button"
            className="wk-stack"
            aria-expanded={open}
            aria-controls={panel}
            aria-label={`${open ? "Close" : "Open"} ${g.label} folder, ${count}`}
            onClick={() => setOpen((o) => !o)}
          >
            {g.items.filter((i) => i.img).slice(0, 5).map((i, k) => (
              <img className={`wk-sc wk-sc${k}`} src={i.img} alt="" loading="lazy" key={i.name} />
            ))}
            <span className="wk-folder">
              <i className="wk-tab" />
              <span className="wk-fl">{g.label}</span>
              <span className="wk-fc">{count}</span>
              <span className="wk-fa">{open ? "Click to close" : "Click to open"}<b aria-hidden="true">{open ? "−" : "+"}</b></span>
            </span>
          </button>
          <div className="wk-info">
            <div className="eyebrow">{g.n} / Stack</div>
            <h2>{g.label}</h2>
            <p className="wk-blurb">{g.blurb}</p>
            <div className="wk-meta">
              {Array.from(new Set(g.items.flatMap((i) => i.tags))).slice(0, 6).map((t) => <span key={t}>{t}</span>)}
            </div>
          </div>
        </div>

        <div className="wk-panel" id={panel} aria-hidden={!open}>
          <div className="wk-panel-in">
            <div className="wk-grid">
              {g.items.map((it, k) => {
                const body = (
                  <>
                    {it.img ? <img src={it.img} alt={`Homepage of ${it.name}`} loading="lazy" /> : <span className="wk-noimg" aria-hidden="true">{"</>"}</span>}
                    <span className="wk-body">
                      <span className="wk-name"><b>{it.name}</b>{it.href && <i>↗</i>}</span>
                      {it.text && <span className="wk-txt">{it.text}</span>}
                      <span className="wk-tags">{it.tags.map((t) => <span key={t}>{t}</span>)}</span>
                    </span>
                  </>
                );
                const style = { ["--d" as string]: `${k * 70}ms` } as React.CSSProperties;
                return it.href ? (
                  <a className="wk-card" style={style} href={it.href} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1} key={it.name}>{body}</a>
                ) : (
                  <div className="wk-card" style={style} key={it.name}>{body}</div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
