import Scene from "../Scene";
import Reveal from "../Reveal";
import Ticker from "../Ticker";

export const metadata = {
  title: "Work | Abdul Hayee",
  description:
    "All of Abdul Hayee's work: Shopify stores, WordPress and WooCommerce sites, React and Next.js builds, AI tools and open source projects.",
};

type Item = { name: string; href?: string; img?: string; text?: string; tags: string[] };
type Group = { id: string; n: string; label: string; blurb: string; items: Item[] };

const site = (name: string, img: string, tags: string[], href = `https://${name}`, text?: string): Item => ({ name, href, img, tags, text });

const GROUPS: Group[] = [
  {
    id: "shopify",
    n: "01",
    label: "Shopify",
    blurb: "Online stores built and customised on Shopify.",
    items: [
      site("shop.myeq.com", "/site-myeq.jpg", ["Shopify"]),
      site("fybellebeauty.com", "/site-fybelle.jpg", ["Shopify"]),
      site("cookiechips.com", "/site-cookiechips.jpg", ["Shopify"]),
      site("active-hop.com", "/site-activehop.jpg", ["Shopify"], "https://www.active-hop.com"),
    ],
  },
  {
    id: "wordpress",
    n: "02",
    label: "WordPress and WooCommerce",
    blurb: "Client sites, a 50,000+ product store and a chatbot plugin.",
    items: [
      site("soapstones.com", "/site-soapstones.jpg", ["WordPress", "PHP"], "https://www.soapstones.com"),
      site("shedsunlimited.net", "/site-sheds.jpg", ["WordPress", "PHP"]),
      site("raumausstatter-dieckmann.de", "/site-dieckmann.jpg", ["WordPress", "PHP"]),
      site("lapptops.net", "/site-lapptops.jpg", ["WordPress", "PHP"]),
      site("fundmydeductible.com", "/site-fundmydeductible.jpg", ["WordPress"]),
      { name: "WooCommerce store", img: "/thumb-woocommerce.jpg", text: "Store with 50,000+ products, including a custom theme and plugins.", tags: ["WooCommerce", "PHP"] },
      { name: "WordPress AI chatbot plugin", img: "/thumb-chatbot.jpg", text: "Chatbot plugin that answers customer questions on the site.", tags: ["WordPress", "PHP", "AI"] },
    ],
  },
  {
    id: "react",
    n: "03",
    label: "React and Next.js",
    blurb: "Front ends and web apps for small businesses.",
    items: [
      site("chipsa.design", "/site-chipsa.jpg", ["Next.js", "React"]),
      site("maderaresidential.com", "/site-madera.jpg", ["React", "Next.js"]),
      site("skillwisedriving.co.uk", "/site-skillwise.jpg", ["React 19", "TanStack Start", "TypeScript", "Tailwind"]),
      { name: "POS systems", img: "/thumb-pos.jpg", text: "Browser-based point-of-sale tools for small businesses.", tags: ["React", "TypeScript"] },
      { name: "Timesheet app", img: "/thumb-timesheet.jpg", text: "Check-in and check-out tracker on Supabase with row-level security.", tags: ["React", "Supabase"] },
      { name: "Client websites", img: "/thumb-clients.jpg", text: "React and TanStack front ends for small business clients.", tags: ["React", "TanStack"] },
    ],
  },
  {
    id: "html",
    n: "04",
    label: "HTML, CSS and JavaScript",
    blurb: "Hand-built sites and browser tools.",
    items: [
      site("vofspace.com", "/site-vofspace.jpg", ["HTML", "CSS", "JavaScript"]),
      { name: "My Humanizer", img: "/site-humanizer.jpg", text: "Browser tool that cleans up AI-sounding text: stock phrases, em dashes and long sentences. Runs fully client-side.", tags: ["HTML", "CSS", "JavaScript"] },
    ],
  },
  {
    id: "ai",
    n: "05",
    label: "Python, AI and open source",
    blurb: "Chatbots, agents and command-line tools on GitHub.",
    items: [
      { name: "price_matcher", img: "/thumb-pricematcher.jpg", href: "https://github.com/abdulhayeedev/price-matcher", text: "Python CLI that scrapes product catalogues and matches prices across websites by SKU, MPN or fuzzy title. Used to compare Arrow Engineering against a competitor, with a searchable HTML report.", tags: ["Python", "Web scraping", "CLI"] },
      { name: "Rag-based-Chatbot", img: "/thumb-rag.jpg", href: "https://github.com/abdulhayeedev/Rag-based-Chatbot", text: "Retrieval-augmented chatbot over your own documents.", tags: ["Python", "RAG"] },
      { name: "Personal MCP server", img: "/thumb-mcp.jpg", href: "https://github.com/abdulhayeedev/abdul-mcp", text: "This site is also an MCP server that AI assistants can query about me.", tags: ["TypeScript", "MCP"] },
      { name: "WordPress AI chatbot plugin", img: "/thumb-chatbot.jpg", text: "Chatbot plugin that answers customer questions on the site.", tags: ["WordPress", "PHP", "AI"] },
    ],
  },
];

const total = new Set(GROUPS.flatMap((g) => g.items.map((i) => i.name))).size;

export default function WorkPage() {
  return (
    <>
      <Scene />
      <div className="veil" />
      <Reveal />
      <div className="wrap">
        <Ticker />
        <header className="header">
          <div className="inner">
            <a className="logo" href="/">abdulhayeebuilds</a>
            <nav className="nav">
              <a href="/work" aria-current="page">Work</a>
              <a href="/about">About</a>
              <a href="/#skills">Skills</a>
              <a href="/contact">Contact</a>
              <a className="mcp" href="/mcp">MCP</a>
            </nav>
            <div className="hsoc">
              <a href="https://github.com/abdulhayeedev" target="_blank" rel="noreferrer" aria-label="GitHub"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg></a>
              <a href="https://www.linkedin.com/in/abdul-hayee1" target="_blank" rel="noreferrer" aria-label="LinkedIn"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg></a>
              <a href="https://wa.me/447310679346" target="_blank" rel="noreferrer" aria-label="WhatsApp"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg></a>
              <a href="mailto:inputabdul@gmail.com" target="_blank" rel="noreferrer" aria-label="Email"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z"/></svg></a>
              <a href="/Abdul_Hayee_CV.pdf" target="_blank" rel="noreferrer" aria-label="Download CV" title="Download CV"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm-1 7V3.5L18.5 9H13zM8 13h8v1.5H8V13zm0 3h8v1.5H8V16z" /></svg></a>
            </div>
          </div>
        </header>

        <main>
          <section className="s wk">
            <div className="inner">
              <div className="eyebrow reveal">Work</div>
              <h1 className="wk-title reveal">Everything I&apos;ve built, in one place.</h1>
              <p className="wk-lead reveal">
                {total} projects across Shopify, WordPress and WooCommerce, React and Next.js, plain HTML, Python and AI tools.
                Live sites open in a new tab.
              </p>
              <nav className="wk-jump reveal" aria-label="Jump to a stack">
                {GROUPS.map((g) => (
                  <a href={`#${g.id}`} key={g.id}>{g.label} <i>{g.items.length}</i></a>
                ))}
              </nav>
            </div>
          </section>

          {GROUPS.map((g) => (
            <section className="s wk-sec" id={g.id} key={g.id}>
              <div className="inner">
                <div className="wk-head reveal">
                  <div className="wk-stack" aria-hidden="true">
                    {g.items.filter((i) => i.img).slice(0, 5).map((i, k) => (
                      <img className={`wk-sc wk-sc${k}`} src={i.img} alt="" loading="lazy" key={i.name} />
                    ))}
                    <div className="wk-folder">
                      <i className="wk-tab" />
                      <span className="wk-fl">{g.label}</span>
                      <span className="wk-fc">{g.items.length} {g.items.length === 1 ? "project" : "projects"}</span>
                    </div>
                  </div>
                  <div className="wk-info">
                    <div className="eyebrow">{g.n} / Stack</div>
                    <h2>{g.label}</h2>
                    <p className="wk-blurb">{g.blurb}</p>
                    <div className="wk-meta">
                      {Array.from(new Set(g.items.flatMap((i) => i.tags))).slice(0, 6).map((t) => <span key={t}>{t}</span>)}
                    </div>
                  </div>
                </div>
                <div className="wk-grid">
                  {g.items.map((it) => {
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
                    return it.href ? (
                      <a className="wk-card reveal" href={it.href} target="_blank" rel="noopener noreferrer" key={it.name}>{body}</a>
                    ) : (
                      <div className="wk-card reveal" key={it.name}>{body}</div>
                    );
                  })}
                </div>
              </div>
            </section>
          ))}

          <section className="s wk-sec">
            <div className="inner">
              <p className="wk-lead reveal">
                Want something like this for your business? <a href="/contact">Get in touch</a>.
              </p>
            </div>
          </section>
        </main>

        <footer>
          <div className="inner">
            <span>© 2026 Abdul Hayee / Manchester, UK / Remote worldwide</span>
            <span>Next.js / TypeScript / Three.js / Vercel</span>
          </div>
        </footer>
      </div>
    </>
  );
}
