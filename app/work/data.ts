import type { Group } from "./WorkGroup";

type Item = Group["items"][number];

const site = (name: string, img: string, tags: string[], href = `https://${name}`, text?: string): Item => ({ name, href, img, tags, text });

export const GROUPS: Group[] = [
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
      site("hiutdenim.co.uk", "https://s.wordpress.com/mshots/v1/https%3A%2F%2Fhiutdenim.co.uk%2F?w=1200&h=750", ["Shopify"], "https://hiutdenim.co.uk"),
      site("tentree.com", "https://s.wordpress.com/mshots/v1/https%3A%2F%2Fwww.tentree.com%2F?w=1200&h=750", ["Shopify"], "https://www.tentree.com"),
      site("goodfair.com", "https://s.wordpress.com/mshots/v1/https%3A%2F%2Fwww.goodfair.com%2F?w=1200&h=750", ["Shopify"], "https://www.goodfair.com"),
      site("kirrinfinch.com", "https://s.wordpress.com/mshots/v1/https%3A%2F%2Fkirrinfinch.com%2F?w=1200&h=750", ["Shopify"], "https://kirrinfinch.com"),
      site("beefcakeswimwear.com", "https://s.wordpress.com/mshots/v1/https%3A%2F%2Fwww.beefcakeswimwear.com%2F?w=1200&h=750", ["Shopify"], "https://www.beefcakeswimwear.com"),
      site("suta.in", "https://s.wordpress.com/mshots/v1/https%3A%2F%2Fsuta.in%2F?w=1200&h=750", ["Shopify"], "https://suta.in"),
      site("uppercasemagazine.com", "https://s.wordpress.com/mshots/v1/https%3A%2F%2Fuppercasemagazine.com%2F?w=1200&h=750", ["Shopify"], "https://uppercasemagazine.com"),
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
      site("noguchi.org", "/thumb-noguchi.jpg", ["WordPress"], "https://www.noguchi.org"),
      site("rollingstone.com", "https://s.wordpress.com/mshots/v1/https%3A%2F%2Fwww.rollingstone.com%2F?w=1200&h=750", ["WordPress"], "https://www.rollingstone.com"),
      site("knightfoundation.org", "/thumb-knight.jpg", ["WordPress"], "https://knightfoundation.org"),
      site("grist.org", "https://s.wordpress.com/mshots/v1/https%3A%2F%2Fgrist.org%2F?w=1200&h=750", ["WordPress"], "https://grist.org"),
      site("blog.mint.com", "https://s.wordpress.com/mshots/v1/http%3A%2F%2Fblog.mint.com%2Fblog%2F?w=1200&h=750", ["WordPress"], "http://blog.mint.com/blog/"),
      { name: "WooCommerce store", img: "/thumb-woocommerce.jpg", text: "Store with 50,000+ products, including a custom theme and plugins.", tags: ["WooCommerce", "PHP"] },
      { name: "WordPress AI chatbot plugin", img: "/thumb-chatbot.jpg", text: "Chatbot plugin that answers customer questions on the site.", tags: ["WordPress", "PHP", "AI"] },
      { name: "Bore and keyway plugin", img: "/thumb-bore.jpg", href: "https://github.com/abdulhayeedev/Custom-Bore-and-Keyway-Plugin-for-WooCommerce", text: "WooCommerce add-on for Arrow Engineering. Customers pick bore machining, keyway size and inch or mm bore entry on the product page, with per-hub pricing.", tags: ["WordPress", "PHP", "WooCommerce"] },
      { name: "Jobs manager plugin", img: "/thumb-jobs.jpg", href: "https://github.com/abdulhayeedev/Careers-Woocommerce-Plugin", text: "Custom WordPress plugin that adds a Jobs post type and front end for a careers page.", tags: ["WordPress", "PHP"] },
    ],
  },
  {
    id: "react",
    n: "03",
    label: "React, Next.js and web apps",
    blurb: "Front ends and web apps for small businesses.",
    items: [
      site("chipsa.design", "/site-chipsa.jpg", ["Next.js", "React"]),
      site("maderaresidential.com", "/site-madera.jpg", ["React", "Next.js"]),
      site("skillwisedriving.co.uk", "/site-skillwise.jpg", ["React 19", "TanStack Start", "TypeScript", "Tailwind"]),
      site("vcreative.net", "/site-vcreative.jpg", ["Angular", "Web app"]),
      site("thecobuilders.com", "/thumb-cobuilders.jpg", ["Web app"], undefined, "Home cleaning marketplace with online booking."),
      site("waybase.com", "/thumb-waybase.jpg", ["Web app"], undefined, "Task manager for people who lose track of time."),
      { name: "POS systems", img: "/thumb-pos.jpg", text: "Browser-based point-of-sale tools for small businesses.", tags: ["React", "TypeScript"] },
      { name: "Timesheet app", img: "/thumb-timesheet.jpg", text: "Check-in and check-out tracker on Supabase with row-level security.", tags: ["React", "Supabase"] },
      { name: "Client websites", img: "/thumb-clients.jpg", text: "React and TanStack front ends for small business clients.", tags: ["React", "TanStack"] },
      { name: "VideoShare", img: "/thumb-videoshare.jpg", href: "https://github.com/abdulhayeedev/VideoShare", text: "Video sharing app with a React, Vite and Redux front end and a Python backend.", tags: ["React", "Redux", "Python"] },
      { name: "Arrow trade portal", img: "/thumb-tradeportal.jpg", href: "https://github.com/abdulhayeedev/arrow-trade-portal", text: "Next.js starting point for the B2B trade portal at trade.arrowengineering.com.", tags: ["Next.js", "TypeScript", "Tailwind"] },
      { name: "React ecommerce web app", img: "/thumb-reactshop.jpg", href: "https://github.com/abdulhayeedev/React-Ecommerce-Web-App", text: "Ecommerce storefront built in React.", tags: ["React", "JavaScript"] },
    ],
  },
  {
    id: "html",
    n: "04",
    label: "HTML, CSS and JavaScript",
    blurb: "Hand-built sites and browser tools.",
    items: [
      site("vofspace.com", "/site-vofspace.jpg", ["HTML", "CSS", "JavaScript"]),
      site("dotlogics.com", "/site-dotlogics.jpg", ["PHP", "Bootstrap", "jQuery", "GSAP"]),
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
      { name: "Web scraper with dashboard", img: "/thumb-scraperdash.jpg", href: "https://github.com/abdulhayeedev/Web-Scraper-with-dashboard", text: "Python web scraper with a live Streamlit dashboard.", tags: ["Python", "Streamlit", "Web scraping"] },
      { name: "Social opinion dashboard", img: "/thumb-opinion.jpg", href: "https://github.com/abdulhayeedev/Social-opinion", text: "Interactive Streamlit app for analysing public opinion on social media.", tags: ["Python", "Streamlit"] },
      { name: "SQL file splitter", img: "/thumb-sqlsplit.jpg", href: "https://github.com/abdulhayeedev/Sql-Splitter", text: "Python tool that splits a very large .sql file into smaller files.", tags: ["Python", "CLI"] },
      { name: "Product update pipeline", img: "/thumb-pipeline.jpg", href: "https://github.com/abdulhayeedev/product-update-pipeline", text: "Python pipeline that cleans, processes and prepares product data for website updates.", tags: ["Python", "WooCommerce", "Automation"] },
      { name: "Coupling matcher", img: "/thumb-coupling.jpg", href: "https://github.com/abdulhayeedev/coupling-matcher", text: "Compares Arrow Engineering flexible couplings with a competitor's listings and builds an HTML report.", tags: ["Python", "HTML", "Web scraping"] },
      { name: "Audio-visual analysis API", img: "/thumb-avapi.jpg", href: "https://github.com/abdulhayeedev/mobile_visual_be", text: "FastAPI backend that analyses short uploaded videos. Built for a final year project.", tags: ["Python", "FastAPI"] },
      { name: "Q-learning agent", img: "/thumb-qlearn.jpg", href: "https://github.com/abdulhayeedev/Q-learning-Agent", text: "Reinforcement learning agent in Python.", tags: ["Python", "AI"] },
    ],
  },
];

/** Unique projects across every folder. Adding a project to GROUPS updates this, the Work page and the homepage stat. */
export const PROJECT_COUNT = new Set(GROUPS.flatMap((g) => g.items.map((i) => i.name))).size;
